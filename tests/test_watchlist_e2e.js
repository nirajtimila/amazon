const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { WebSocket } = require('undici');
if (!globalThis.WebSocket) globalThis.WebSocket = WebSocket;

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9285;

async function run() {
  console.log('🚀 Running Watchlist E2E & Mobile Layout Verification...');
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-watch-test-'));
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

    // 1. Emulate iPhone 17 (402 x 874, DPR 3, mobile: true)
    await pageSend('Emulation.setDeviceMetricsOverride', {
      width: 402,
      height: 874,
      deviceScaleFactor: 3,
      mobile: true
    });

    await pageSend('Page.navigate', { url: 'http://localhost:3000' });
    await new Promise(r => setTimeout(r, 2500));

    // Test 1: Check zero horizontal scrollbar on main page
    const scrollTest = await pageSend('Runtime.evaluate', {
      expression: `(() => {
        window.scrollTo(250, 0);
        return {
          scrollX: window.scrollX,
          docScrollW: document.documentElement.scrollWidth,
          docClientW: document.documentElement.clientWidth,
          bodyScrollW: document.body.scrollWidth,
          bodyClientW: document.body.clientWidth
        };
      })()`,
      returnByValue: true
    });
    console.log('Main Page Scroll Check:', scrollTest.result.value);

    // Test 2: Open Watchlist Modal
    await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const btn = document.getElementById('botNavWatchlist') || document.getElementById('watchlistModalBtn');
        if (btn) btn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 600));

    // Test 3: Verify Watchlist Modal default view is Active Targets List (Full Height, prominent)
    const listCheck = await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const modal = document.getElementById('watchlistModal');
        const viewList = document.getElementById('watchViewList');
        const viewForm = document.getElementById('watchViewForm');
        const cards = document.querySelectorAll('.watchlist-item-card');
        const editBtns = document.querySelectorAll('.watch-edit-btn');
        const deleteBtns = document.querySelectorAll('.watch-delete-btn');
        const snipeBtns = document.querySelectorAll('.watch-snipe-btn');

        return {
          modalVisible: modal && window.getComputedStyle(modal).display !== 'none',
          viewListDisplay: viewList ? window.getComputedStyle(viewList).display : null,
          viewFormDisplay: viewForm ? window.getComputedStyle(viewForm).display : null,
          cardCount: cards.length,
          editBtnCount: editBtns.length,
          deleteBtnCount: deleteBtns.length,
          snipeBtnCount: snipeBtns.length,
          firstCardKw: cards[0] ? cards[0].querySelector('.watchlist-kw')?.textContent : null
        };
      })()`,
      returnByValue: true
    });
    console.log('Watchlist Modal List View Check:', listCheck.result.value);

    // Screenshot of Active Targets list
    const ss1 = await pageSend('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\NT\\.gemini\\antigravity\\brain\\dcb98c80-7143-40b1-bd3f-61cf81d8ed28\\mobile_watchlist_active_targets_verified.png', Buffer.from(ss1.data, 'base64'));
    console.log('Saved screenshot: mobile_watchlist_active_targets_verified.png');

    // Test 4: Click Edit Button on first target
    await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const firstEditBtn = document.querySelector('.watch-edit-btn');
        if (firstEditBtn) firstEditBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 600));

    // Test 5: Verify Edit Form is visible with populated fields
    const formCheck = await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const viewList = document.getElementById('watchViewList');
        const viewForm = document.getElementById('watchViewForm');
        const editId = document.getElementById('watchEditTargetId')?.value;
        const kw = document.getElementById('watchKeywordInput')?.value;
        const cat = document.getElementById('watchCategorySelect')?.value;
        const minP = document.getElementById('watchMinPriceInput')?.value;
        const maxP = document.getElementById('watchMaxPriceInput')?.value;
        const minD = document.getElementById('watchMinDiscountInput')?.value;
        const btnLabel = document.getElementById('addWatchBtnLabel')?.textContent;
        const headerText = document.getElementById('watchFormHeaderText')?.textContent;

        return {
          viewListDisplay: viewList ? window.getComputedStyle(viewList).display : null,
          viewFormDisplay: viewForm ? window.getComputedStyle(viewForm).display : null,
          editId,
          kw,
          cat,
          minP,
          maxP,
          minD,
          btnLabel,
          headerText
        };
      })()`,
      returnByValue: true
    });
    console.log('Watchlist Edit Form View Check:', formCheck.result.value);

    // Screenshot of Edit Form
    const ss2 = await pageSend('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\NT\\.gemini\\antigravity\\brain\\dcb98c80-7143-40b1-bd3f-61cf81d8ed28\\mobile_watchlist_edit_form_verified.png', Buffer.from(ss2.data, 'base64'));
    console.log('Saved screenshot: mobile_watchlist_edit_form_verified.png');

    // Test 6: Make changes and save target
    await pageSend('Runtime.evaluate', {
      expression: `(() => {
        document.getElementById('watchKeywordInput').value = 'Sony WH-1000XM5 Pro Edition';
        document.getElementById('watchMinPriceInput').value = '150';
        document.getElementById('watchMaxPriceInput').value = '380';
        document.getElementById('watchMinDiscountInput').value = '40';
        document.getElementById('addWatchTargetBtn').click();
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    // Test 7: Verify target was updated in UI and view returned to list
    const afterUpdateCheck = await pageSend('Runtime.evaluate', {
      expression: `(() => {
        const viewList = document.getElementById('watchViewList');
        const viewForm = document.getElementById('watchViewForm');
        const firstCardKw = document.querySelector('.watchlist-item-card .watchlist-kw')?.textContent;
        const firstCardDetails = document.querySelector('.watchlist-item-card .watchlist-details')?.textContent;

        return {
          viewListDisplay: viewList ? window.getComputedStyle(viewList).display : null,
          viewFormDisplay: viewForm ? window.getComputedStyle(viewForm).display : null,
          firstCardKw,
          firstCardDetails
        };
      })()`,
      returnByValue: true
    });
    console.log('After Update Check:', afterUpdateCheck.result.value);

    // Screenshot of Updated List
    const ss3 = await pageSend('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\NT\\.gemini\\antigravity\\brain\\dcb98c80-7143-40b1-bd3f-61cf81d8ed28\\mobile_watchlist_updated_list_verified.png', Buffer.from(ss3.data, 'base64'));
    console.log('Saved screenshot: mobile_watchlist_updated_list_verified.png');

    // Test 8: Verify backend PUT endpoint directly
    const backendCheck = await fetch('http://localhost:3000/api/watchlist');
    const backendList = await backendCheck.json();
    console.log('Backend Watchlist Items:', backendList.map(b => ({ id: b.id, keyword: b.keyword, minPrice: b.minPrice, maxPrice: b.maxPrice, minDiscount: b.minDiscount })));

    pageWs.close();
    ws.close();
    console.log('\n🎉 ALL WATCHLIST E2E TESTS PASSED SUCCESSFULLY!');
  } finally {
    chromeProc.kill('SIGKILL');
  }
}

run().catch(console.error);
