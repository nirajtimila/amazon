/**
 * Amazon Warehouse Hunter - Ultimate Photo Recovery Engine v2
 * 
 * Recovers 100% authentic, high-resolution Amazon product photos
 * for every deal currently showing an SVG placeholder or missing photo.
 */

const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const cheerio = require('cheerio');

const DB_PATH = path.join(__dirname, '..', 'data', 'database.json');
const BACKUP_PATH = path.join(__dirname, '..', 'data', 'database.json.bak_photos');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

function cleanHighResUrl(url) {
  if (!url) return null;
  return url.replace(/\._AC_[a-zA-Z0-9_\-]+_\./, '._AC_SX500_.');
}

function extractImageFromHtml(html) {
  if (!html) return null;
  const $ = cheerio.load(html);

  // 1. landingImage dynamic image JSON
  const dyn = $('#landingImage').attr('data-a-dynamic-image');
  if (dyn) {
    try {
      const parsed = JSON.parse(dyn);
      const keys = Object.keys(parsed);
      if (keys.length > 0) return cleanHighResUrl(keys[keys.length - 1]);
    } catch (e) {}
  }

  // 2. data-old-hires
  const hires = $('#landingImage').attr('data-old-hires');
  if (hires) return cleanHighResUrl(hires);

  // 3. landingImage src
  const src = $('#landingImage').attr('src');
  if (src && !src.includes('placeholder') && !src.startsWith('data:image/gif')) {
    return cleanHighResUrl(src);
  }

  // 4. Books/media block
  const bDyn = $('#imgBlkFront').attr('data-a-dynamic-image');
  if (bDyn) {
    try {
      const parsed = JSON.parse(bDyn);
      const keys = Object.keys(parsed);
      if (keys.length > 0) return cleanHighResUrl(keys[keys.length - 1]);
    } catch (e) {}
  }
  const bSrc = $('#imgBlkFront').attr('src');
  if (bSrc && !bSrc.includes('placeholder')) return cleanHighResUrl(bSrc);

  // 5. colorImages JS array
  const m = html.match(/'colorImages':\s*\{\s*'initial':\s*(\[.*?\])\}/s);
  if (m) {
    try {
      const arr = JSON.parse(m[1].replace(/'/g, '"'));
      if (arr[0] && (arr[0].hiRes || arr[0].large)) {
        return cleanHighResUrl(arr[0].hiRes || arr[0].large);
      }
    } catch (e) {}
  }

  // 6. Generic container
  const mainImg = $('#main-image-container img, #imgTagWrapperId img, #imageBlock img').first().attr('src');
  if (mainImg && !mainImg.includes('placeholder') && !mainImg.startsWith('data:image/gif')) {
    return cleanHighResUrl(mainImg);
  }

  return null;
}

async function checkCdn(asin) {
  const patterns = [
    `https://images-na.ssl-images-amazon.com/images/P/${asin}.01.LZZZZZZZ.jpg`,
    `https://images-na.ssl-images-amazon.com/images/P/${asin}.01._SX500_.jpg`,
    `https://images-na.ssl-images-amazon.com/images/P/${asin}.01.MAIN._SX500_.jpg`
  ];

  for (const url of patterns) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) continue;
      const type = res.headers.get('content-type') || '';
      if (!type.includes('image/jpeg')) continue;
      const buf = await res.arrayBuffer();
      if (buf.byteLength > 2000) return url;
    } catch (e) {}
  }
  return null;
}

const HTTP_DOMAINS = ['amazon.com', 'amazon.co.uk', 'amazon.ca', 'amazon.de', 'amazon.co.jp'];

async function checkMultiDomainHttp(asin) {
  for (const domain of HTTP_DOMAINS) {
    try {
      const res = await fetch(`https://www.${domain}/dp/${asin}`, {
        signal: AbortSignal.timeout(3500),
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9'
        }
      });
      if (!res.ok) continue;
      const html = await res.text();
      if (html.includes('validateCaptcha') || html.includes('Server Busy') || html.length < 5000) continue;
      const img = extractImageFromHtml(html);
      if (img) return img;
    } catch (e) {}
  }
  return null;
}

function fetchViaHeadless(url) {
  return new Promise((resolve) => {
    const args = [
      '--headless=new',
      '--dump-dom',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--disable-extensions',
      '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36',
      url
    ];
    execFile(EDGE_PATH, args, { maxBuffer: 25 * 1024 * 1024, timeout: 18000 }, (err, stdout) => {
      if (!stdout || stdout.length < 500) return resolve(null);
      resolve(stdout);
    });
  });
}

function saveDatabase(db, resolvedMap) {
  let updatedCrawled = 0;
  let updatedSniped = 0;

  for (const [asin, deal] of Object.entries(db.crawledDeals || {})) {
    if (resolvedMap.has(asin)) {
      const img = resolvedMap.get(asin);
      if (img && !img.startsWith('data:image/svg')) {
        deal.image = img;
        updatedCrawled++;
      }
    }
  }

  if (Array.isArray(db.snipedDeals)) {
    for (const deal of db.snipedDeals) {
      if (resolvedMap.has(deal.asin)) {
        const img = resolvedMap.get(deal.asin);
        if (img && !img.startsWith('data:image/svg')) {
          deal.image = img;
          updatedSniped++;
        }
      }
    }
  }

  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
  return { updatedCrawled, updatedSniped };
}

async function runRecovery() {
  console.log(`[PHOTO RECOVERY ENGINE v2] Starting at ${new Date().toISOString()}`);
  console.log(`Loading database from: ${DB_PATH}`);
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  const db = JSON.parse(raw);

  fs.writeFileSync(BACKUP_PATH, raw, 'utf8');
  console.log(`Backup written to: ${BACKUP_PATH}`);

  const crawled = Object.values(db.crawledDeals || {});
  const sniped = db.snipedDeals || [];
  const allDeals = [...crawled, ...sniped];

  const isPlaceholder = img => !img || img.trim() === '' || img.startsWith('data:image/svg') || img.includes('placeholder.png') || img.startsWith('data:image/gif');

  const targets = [];
  const seenAsin = new Set();
  for (const deal of allDeals) {
    if (deal.asin && isPlaceholder(deal.image) && !seenAsin.has(deal.asin)) {
      seenAsin.add(deal.asin);
      targets.push(deal);
    }
  }

  console.log(`Found ${targets.length} unique products currently showing SVG placeholders / missing photos.`);
  if (targets.length === 0) {
    console.log('🎉 All deals already have authentic product photos!');
    return;
  }

  const resolvedMap = new Map();

  // -------------------------------------------------------------
  // PHASE 1: Ultra-Fast CDN Probing
  // -------------------------------------------------------------
  console.log(`\n--- PHASE 1: Ultra-Fast CDN Probing (${targets.length} items) ---`);
  const CDN_CONCURRENCY = 15;
  let cdnResolved = 0;

  for (let i = 0; i < targets.length; i += CDN_CONCURRENCY) {
    const chunk = targets.slice(i, i + CDN_CONCURRENCY);
    await Promise.all(chunk.map(async (deal) => {
      const photo = await checkCdn(deal.asin);
      if (photo) {
        resolvedMap.set(deal.asin, photo);
        cdnResolved++;
      }
    }));
  }
  console.log(`Phase 1 complete. CDN resolved: ${cdnResolved}/${targets.length}`);
  saveDatabase(db, resolvedMap);

  // -------------------------------------------------------------
  // PHASE 2: Multi-Region HTTP Direct Fetch (.com, .co.uk, .ca, .de, .co.jp)
  // -------------------------------------------------------------
  const needHttp = targets.filter(d => !resolvedMap.has(d.asin));
  console.log(`\n--- PHASE 2: Multi-Region HTTP Direct Fetch (${needHttp.length} remaining items) ---`);

  const HTTP_CONCURRENCY = 10;
  let httpResolved = 0;

  for (let i = 0; i < needHttp.length; i += HTTP_CONCURRENCY) {
    const chunk = needHttp.slice(i, i + HTTP_CONCURRENCY);
    await Promise.all(chunk.map(async (deal) => {
      const photo = await checkMultiDomainHttp(deal.asin);
      if (photo) {
        resolvedMap.set(deal.asin, photo);
        httpResolved++;
      }
    }));

    if ((i + HTTP_CONCURRENCY) % 30 === 0 || i + HTTP_CONCURRENCY >= needHttp.length) {
      console.log(`HTTP Progress: ${Math.min(i + HTTP_CONCURRENCY, needHttp.length)}/${needHttp.length} | Resolved so far: ${httpResolved}`);
    }
  }
  console.log(`Phase 2 complete. HTTP resolved: ${httpResolved}/${needHttp.length}`);
  saveDatabase(db, resolvedMap);

  // -------------------------------------------------------------
  // PHASE 3: Precision Headless Edge Pass (for AU-exclusive items)
  // -------------------------------------------------------------
  const needEdge = targets.filter(d => !resolvedMap.has(d.asin));
  console.log(`\n--- PHASE 3: Precision Headless Edge (${needEdge.length} remaining items) ---`);

  let edgeResolved = 0;
  let edgeFailed = 0;

  for (let i = 0; i < needEdge.length; i++) {
    const deal = needEdge[i];
    const domain = deal.domain || 'amazon.com.au';
    const url = `https://www.${domain.replace('www.', '')}/dp/${deal.asin}`;

    try {
      const html = await fetchViaHeadless(url);
      const photo = extractImageFromHtml(html);
      if (photo) {
        resolvedMap.set(deal.asin, photo);
        edgeResolved++;
        console.log(`[${i + 1}/${needEdge.length}] ✅ ASIN ${deal.asin}: ${photo}`);
      } else {
        edgeFailed++;
        console.log(`[${i + 1}/${needEdge.length}] ⚠️ ASIN ${deal.asin}: No image extracted`);
      }
    } catch (e) {
      edgeFailed++;
      console.log(`[${i + 1}/${needEdge.length}] ❌ ASIN ${deal.asin}: Edge error: ${e.message}`);
    }

    // Save every 10 items
    if ((i + 1) % 10 === 0 || i + 1 === needEdge.length) {
      const saved = saveDatabase(db, resolvedMap);
      console.log(`💾 Progress saved to database. (${resolvedMap.size}/${targets.length} total resolved)`);
    }
  }

  // Final verification & save
  const finalSaved = saveDatabase(db, resolvedMap);
  console.log(`\n======================================================`);
  console.log(`🎉 PHOTO RECOVERY ENGINE FINISHED!`);
  console.log(`Total Target Products: ${targets.length}`);
  console.log(`Total Successfully Resolved: ${resolvedMap.size} (${Math.round((resolvedMap.size / targets.length) * 100)}%)`);
  console.log(`Crawled deals updated: ${finalSaved.updatedCrawled}`);
  console.log(`Sniped deals updated: ${finalSaved.updatedSniped}`);
  console.log(`======================================================\n`);
}

runRecovery().catch(err => {
  console.error('Fatal recovery error:', err);
  process.exit(1);
});
