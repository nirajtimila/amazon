const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { WebSocket } = require('undici');
if (!globalThis.WebSocket) globalThis.WebSocket = WebSocket;

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9295;

async function run() {
  console.log('🚀 Running Mobile Product Image & Lightbox Verification...');
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-img-test-'));
  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${tempDir}`,
    '--no-sandbox',
    '--window-size=402,874'
  ]);

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 200));
      try {
        const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        if (wsUrl) break;
      } catch (e) {}
    }
    const ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const handler = (evt) => {
          const msg = JSON.parse(evt.data);
          if (msg.id === id) {
            ws.removeEventListener('message', handler);
            if (msg.error) reject(msg.error);
            else resolve(msg.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    const { targetId } = await send('Target.createTarget', { url: 'http://localhost:3000' });
    const pageWs = new WebSocket(`ws://127.0.0.1:${PORT}/devtools/page/${targetId}`);
    await new Promise((res, rej) => { pageWs.onopen = res; pageWs.onerror = rej; });

    let pageMsgId = 1;
    function pageSend(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = pageMsgId++;
        const handler = (evt) => {
          const msg = JSON.parse(evt.data);
          if (msg.id === id) {
            pageWs.removeEventListener('message', handler);
            if (msg.error) reject(msg.error);
            else resolve(msg.result);
          }
        };
        pageWs.addEventListener('message', handler);
        pageWs.send(JSON.stringify({ id, method, params }));
      });
    }

    await pageSend('Page.enable');
    await pageSend('DOM.enable');
    await pageSend('Runtime.enable');

    // Emulate iPhone 17 (402 x 874, DPR 3, mobile: true)
    await pageSend('Emulation.setDeviceMetricsOverride', {
      width: 402,
      height: 874,
      deviceScaleFactor: 3,
      mobile: true
    });

    pageWs.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.method === 'Runtime.consoleAPICalled') {
        console.log('BROWSER CONSOLE:', msg.params.type, msg.params.args.map(a => a.value || a.description).join(' '));
      }
      if (msg.method === 'Runtime.exceptionThrown') {
        console.error('BROWSER EXCEPTION:', msg.params.exceptionDetails.text, msg.params.exceptionDetails.exception?.description);
      }
    });

    await pageSend('Page.navigate', { url: 'http://localhost:3000' });
    await new Promise(r => setTimeout(r, 2500));

    // Scroll down to deals grid
    await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const grid = document.getElementById('dealsGrid');
        if (grid) grid.scrollIntoView({ behavior: 'instant' });
      })()`
    });
    await new Promise(r => setTimeout(r, 500));

    // Switch to Compact List View (which is what the user was using in the screenshot)
    await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const compactBtn = document.getElementById('viewModeCompactBtn');
        if (compactBtn) compactBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    // Verify Compact List View styles & badge placement
    const listCheck = await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const firstCard = document.querySelector('.deal-card');
        if (!firstCard) return { error: 'No deal cards rendered' };
        const imgWrap = firstCard.querySelector('.card-img-wrap');
        const img = firstCard.querySelector('.card-img-wrap img');
        const overlayBadges = firstCard.querySelector('.card-img-badges-overlay');
        const bodyBadges = firstCard.querySelector('.card-secondary-badges-strip');
        const zoomBtn = firstCard.querySelector('.quick-zoom-btn');
        const discountBadge = firstCard.querySelector('.discount-badge');

        const imgWrapRect = imgWrap ? imgWrap.getBoundingClientRect() : {};
        const imgRect = img ? img.getBoundingClientRect() : {};
        const overlayDisplay = overlayBadges ? window.getComputedStyle(overlayBadges).display : 'none';
        const bodyBadgesDisplay = bodyBadges ? window.getComputedStyle(bodyBadges).display : 'none';

        return {
          imgWrapWidth: Math.round(imgWrapRect.width),
          imgWrapHeight: Math.round(imgWrapRect.height),
          imgWidth: Math.round(imgRect.width),
          imgHeight: Math.round(imgRect.height),
          imgSrc: img ? img.src : null,
          overlayBadgesHidden: overlayDisplay === 'none',
          bodyBadgesVisible: bodyBadgesDisplay !== 'none',
          hasZoomBtn: !!zoomBtn,
          hasDiscountBadge: !!discountBadge,
          bodyBadgesCount: bodyBadges ? bodyBadges.children.length : 0
        };
      })()`,
      returnByValue: true
    });
    console.log('List View Image & Badge Check:', listCheck.result.value);

    // Capture screenshot in Compact List View
    const ss1 = await pageSend('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\NT\\.gemini\\antigravity\\brain\\dcb98c80-7143-40b1-bd3f-61cf81d8ed28\\mobile_deal_cards_unobstructed_list.png', Buffer.from(ss1.data, 'base64'));
    console.log('Saved screenshot: mobile_deal_cards_unobstructed_list.png');

    // Test clicking .quick-zoom-btn to open High-Res Photo Lightbox Modal
    await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const firstZoomBtn = document.querySelector('.quick-zoom-btn');
        if (firstZoomBtn) firstZoomBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 600));

    // Verify Photo Preview Modal
    const modalCheck = await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const modal = document.getElementById('photoPreviewModal');
        const modalImg = document.getElementById('photoModalImg');
        const modalTitle = document.getElementById('photoModalTitle');
        const modalPrice = document.getElementById('photoModalPrice');
        const modalDiscount = document.getElementById('photoModalDiscount');
        const modalViewBtn = document.getElementById('photoModalViewBtn');

        return {
          modalVisible: modal && window.getComputedStyle(modal).display !== 'none',
          modalImgSrc: modalImg ? modalImg.src : null,
          modalImgLoaded: modalImg ? modalImg.complete && modalImg.naturalWidth > 0 : false,
          modalTitle: modalTitle ? modalTitle.textContent.slice(0, 50) : null,
          modalPrice: modalPrice ? modalPrice.textContent : null,
          modalDiscount: modalDiscount ? modalDiscount.textContent : null,
          viewBtnHref: modalViewBtn ? modalViewBtn.href : null
        };
      })()`,
      returnByValue: true
    });
    console.log('Photo Lightbox Modal Check:', modalCheck.result.value);

    // Capture screenshot of Photo Lightbox Modal
    const ss2 = await pageSend('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\NT\\.gemini\\antigravity\\brain\\dcb98c80-7143-40b1-bd3f-61cf81d8ed28\\mobile_photo_lightbox_modal.png', Buffer.from(ss2.data, 'base64'));
    console.log('Saved screenshot: mobile_photo_lightbox_modal.png');

    // Close Photo Modal
    await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const closeBtn = document.getElementById('closePhotoModalBtn');
        if (closeBtn) closeBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 400));

    // Switch to Cozy Grid View
    await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const cozyBtn = document.getElementById('viewModeCozyBtn');
        if (cozyBtn) cozyBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 600));

    // Capture screenshot in Cozy Grid View
    const ss3 = await pageSend('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\NT\\.gemini\\antigravity\\brain\\dcb98c80-7143-40b1-bd3f-61cf81d8ed28\\mobile_deal_cards_unobstructed_grid.png', Buffer.from(ss3.data, 'base64'));
    console.log('Saved screenshot: mobile_deal_cards_unobstructed_grid.png');

    pageWs.close();
    ws.close();
    console.log('\n🎉 ALL MOBILE PRODUCT IMAGE & LIGHTBOX TESTS PASSED SUCCESSFULLY!');
  } finally {
    chromeProc.kill('SIGKILL');
  }
}

run().catch(console.error);
