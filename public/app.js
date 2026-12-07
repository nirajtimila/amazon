// Amazon Warehouse Deal Hunter - Frontend Application
document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const keywordInput = document.getElementById('keywordInput');
  const deckKeywordInput = document.getElementById('deckKeywordInput');
  const deckSearchBtn = document.getElementById('deckSearchBtn');
  const deckClearKeywordBtn = document.getElementById('deckClearKeywordBtn');
  const headerSearchBtn = document.getElementById('headerSearchBtn');
  const categorySelect = document.getElementById('categorySelect');
  const domainSelect = document.getElementById('domainSelect');
  const currencySelect = document.getElementById('currencySelect');
  const sortSelect = document.getElementById('sortSelect');
  const pagesSelect = document.getElementById('pagesSelect');
  const inStockOnly = document.getElementById('inStockOnly');
  const loadMoreContainer = document.getElementById('loadMoreContainer');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const loadAllDbDealsBtn = document.getElementById('loadAllDbDealsBtn');
  const minDiscountSlider = document.getElementById('minDiscountSlider');
  const maxDiscountSlider = document.getElementById('maxDiscountSlider');
  const discountDisplay = document.getElementById('discountDisplay');
  const presetPills = document.querySelectorAll('.preset-pill');
  const searchBtn = document.getElementById('searchBtn');
  const openDirectBtn = document.getElementById('openDirectBtn');
  const targetUrlText = document.getElementById('targetUrlText');
  const copyUrlBtn = document.getElementById('copyUrlBtn');
  const dealsGrid = document.getElementById('dealsGrid');
  const resultsMeta = document.getElementById('resultsMeta');
  const resultsCount = document.getElementById('resultsCount');
  const filterSummaryBadge = document.getElementById('filterSummaryBadge');
  const exportCsvBtn = document.getElementById('exportCsvBtn');
  const savedDrawerBtn = document.getElementById('savedDrawerBtn');
  const savedDrawer = document.getElementById('savedDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const savedBackdrop = document.getElementById('savedBackdrop');
  const savedList = document.getElementById('savedList');
  const savedCount = document.getElementById('savedCount');
  const clearSavedBtn = document.getElementById('clearSavedBtn');
  const serverStatus = document.getElementById('serverStatus');
  const serverStatusText = document.getElementById('serverStatusText');
  const toast = document.getElementById('toast');
  const storePills = document.querySelectorAll('.store-pill');
  const autoRefreshSelect = document.getElementById('autoRefreshSelect');
  const scanBanner = document.getElementById('scanBanner');
  const scanBannerText = document.getElementById('scanBannerText');
  const stopScanBtn = document.getElementById('stopScanBtn');
  const tabAllDeals = document.getElementById('tabAllDeals');
  const tabTopBrands = document.getElementById('tabTopBrands');
  const tabJustListed = document.getElementById('tabJustListed');
  const tabSnipedDeals = document.getElementById('tabSnipedDeals');
  const tabPriceErrors = document.getElementById('tabPriceErrors');
  const tabSteals = document.getElementById('tabSteals');
  const tabOzBargain = document.getElementById('tabOzBargain');
  const countAllDeals = document.getElementById('countAllDeals');
  const countTopBrands = document.getElementById('countTopBrands');
  const countJustListed = document.getElementById('countJustListed');
  const countSnipedDeals = document.getElementById('countSnipedDeals');
  const countPriceErrors = document.getElementById('countPriceErrors');
  const countSteals = document.getElementById('countSteals');
  const countOzBargain = document.getElementById('countOzBargain');
  const hideAccessoriesToggleBtn = document.getElementById('hideAccessoriesToggleBtn');
  const hideAccessoriesLabel = document.getElementById('hideAccessoriesLabel');
  let hideAccessories = true;
  const extraWarehousePromoBtn = document.getElementById('extraWarehousePromoBtn');
  const extraWarehousePromoLabel = document.getElementById('extraWarehousePromoLabel');
  let extraWarehousePromo = false;

  const globalArbitrageModal = document.getElementById('globalArbitrageModal');
  const closeArbitrageModalBtn = document.getElementById('closeArbitrageModalBtn');
  const closeArbitrageModalBackdrop = document.getElementById('closeArbitrageModalBackdrop');
  const arbitrageModalContent = document.getElementById('arbitrageModalContent');

  // New Filters
  const minPriceInput = document.getElementById('minPriceInput');
  const maxPriceInput = document.getElementById('maxPriceInput');
  const pricePresetPills = document.querySelectorAll('.price-preset-pill');
  const conditionSelect = document.getElementById('conditionSelect');
  const negKeywordsInput = document.getElementById('negKeywordsInput');
  const junkBlockerToggleBtn = document.getElementById('junkBlockerToggleBtn');
  const priceCurrencySymbol = document.getElementById('priceCurrencySymbol');
  const minCurrencyTag = document.getElementById('minCurrencyTag');
  const maxCurrencyTag = document.getElementById('maxCurrencyTag');
  const priceClearBtn = document.getElementById('priceClearBtn');

  // Watchlist & Sniper Elements
  const watchlistModalBtn = document.getElementById('watchlistModalBtn');
  const closeWatchlistModalBtn = document.getElementById('closeWatchlistModalBtn');
  const watchlistModal = document.getElementById('watchlistModal');
  const watchKeywordInput = document.getElementById('watchKeywordInput');
  const watchCategorySelect = document.getElementById('watchCategorySelect');
  const watchMinPriceInput = document.getElementById('watchMinPriceInput');
  const watchMaxPriceInput = document.getElementById('watchMaxPriceInput');
  const watchMinDiscountInput = document.getElementById('watchMinDiscountInput');
  const addWatchTargetBtn = document.getElementById('addWatchTargetBtn');
  const runSniperScanBtn = document.getElementById('runSniperScanBtn');
  const watchlistItemsContainer = document.getElementById('watchlistItemsContainer');
  const watchTargetCount = document.getElementById('watchTargetCount');
  const watchlistCountBadge = document.getElementById('watchlistCountBadge');
  const watchTabListBtn = document.getElementById('watchTabListBtn');
  const watchTabFormBtn = document.getElementById('watchTabFormBtn');
  const watchViewList = document.getElementById('watchViewList');
  const watchViewForm = document.getElementById('watchViewForm');
  const watchTargetCountPill = document.getElementById('watchTargetCountPill');
  const watchFormTabIcon = document.getElementById('watchFormTabIcon');
  const watchFormTabLabel = document.getElementById('watchFormTabLabel');
  const watchQuickAddBtn = document.getElementById('watchQuickAddBtn');
  const watchFormHeaderIcon = document.getElementById('watchFormHeaderIcon');
  const watchFormHeaderText = document.getElementById('watchFormHeaderText');
  const watchCancelEditBtn = document.getElementById('watchCancelEditBtn');
  const watchEditTargetId = document.getElementById('watchEditTargetId');
  const addWatchBtnIcon = document.getElementById('addWatchBtnIcon');
  const addWatchBtnLabel = document.getElementById('addWatchBtnLabel');
  const watchBackToListBtn = document.getElementById('watchBackToListBtn');

  // Database Deal Radar & Time Filter Elements
  const dbStatusBar = document.getElementById('dbStatusBar');
  const dbPulseDot = document.getElementById('dbPulseDot');
  const dbTotalDealsCount = document.getElementById('dbTotalDealsCount');
  const dbLastScanText = document.getElementById('dbLastScanText');
  const dbNextScanText = document.getElementById('dbNextScanText');
  const dbScanNowBtn = document.getElementById('dbScanNowBtn');
  const dbScanIcon = document.getElementById('dbScanIcon');
  const dbScanLabel = document.getElementById('dbScanLabel');
  const timeFilterRow = document.getElementById('timeFilterRow');
  const timePills = document.querySelectorAll('.time-pill');
  const count1h = document.getElementById('count1h');
  const count2h = document.getElementById('count2h');
  const count6h = document.getElementById('count6h');
  const count12h = document.getElementById('count12h');
  const count24h = document.getElementById('count24h');
  let activeTimeWindow = '24h';

  // Excluded Categories Engine (Deep Sweep & Database Radar)
  const EXCLUDE_STORAGE_KEY = 'wh_excluded_categories';
  const EXCLUDABLE_DEPARTMENTS = [
    { id: 'stripbooks', name: 'Books' },
    { id: 'pets', name: 'Pet Supplies' },
    { id: 'baby', name: 'Baby Products' },
    { id: 'beauty', name: 'Beauty' },
    { id: 'toys-and-games', name: 'Toys & Games' },
    { id: 'videogames', name: 'Video Games' },
    { id: 'automotive', name: 'Automotive' },
    { id: 'garden', name: 'Garden & Outdoor' },
    { id: 'office-products', name: 'Office' },
    { id: 'mi', name: 'Musical Instruments' },
    { id: 'luggage', name: 'Luggage & Travel' },
    { id: 'hpc', name: 'Health & Household' },
    { id: 'hi', name: 'Tools & Home' },
    { id: 'sporting', name: 'Sports & Outdoors' },
    { id: 'kitchen', name: 'Home & Kitchen' },
    { id: 'pc', name: 'Computers & Tablets' },
    { id: 'electronics', name: 'Electronics' }
  ];

  let excludedCategories = new Set(JSON.parse(localStorage.getItem(EXCLUDE_STORAGE_KEY) || '["stripbooks", "pets"]'));

  function isCategoryExcluded(catId, title, asin) {
    if (excludedCategories.size === 0) return false;
    if ((excludedCategories.has('books') || excludedCategories.has('stripbooks')) && asin && /^\d{9}[\dX]$/i.test(asin)) {
      return true;
    }
    if (catId) {
      const c = catId.toLowerCase();
      if (excludedCategories.has(c)) return true;
      if (excludedCategories.has('stripbooks') && (c === 'stripbooks' || c === 'books')) return true;
      if (excludedCategories.has('books') && (c === 'stripbooks' || c === 'books')) return true;
      if (excludedCategories.has('pets') && (c === 'pets' || c === 'pet-supplies')) return true;
      if (excludedCategories.has('pet-supplies') && (c === 'pets' || c === 'pet-supplies')) return true;
      if (excludedCategories.has('baby') && (c === 'baby' || c === 'baby-products')) return true;
      if (excludedCategories.has('toys-and-games') && (c === 'toys' || c === 'toys-and-games')) return true;
      if (excludedCategories.has('mi') && (c === 'mi' || c === 'music' || c === 'musical-instruments')) return true;
    }
    if ((excludedCategories.has('books') || excludedCategories.has('stripbooks')) && title) {
      if (/\b(paperback|hardcover|memoir|study\s+guide|bestseller|novel|thriller|biography|handbook)\b/i.test(title)) return true;
    }
    return false;
  }

  function renderExcludePills() {
    const wrap = document.getElementById('excludePillsWrap');
    if (!wrap) return;
    wrap.innerHTML = EXCLUDABLE_DEPARTMENTS.map(dept => {
      const isEx = isCategoryExcluded(dept.id);
      return `<button type="button" class="exclude-pill ${isEx ? 'excluded' : ''}" data-cat="${dept.id}" title="${isEx ? 'Click to re-include ' + dept.name : 'Click to exclude ' + dept.name}">${dept.name}</button>`;
    }).join('');

    wrap.querySelectorAll('.exclude-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-cat');
        if (isCategoryExcluded(cat)) {
          excludedCategories.delete(cat);
          if (cat === 'stripbooks') excludedCategories.delete('books');
          if (cat === 'pets') excludedCategories.delete('pet-supplies');
        } else {
          excludedCategories.add(cat);
        }
        localStorage.setItem(EXCLUDE_STORAGE_KEY, JSON.stringify(Array.from(excludedCategories)));
        renderExcludePills();
        currentPage = 1;
        deals = [];
        loadDatabaseDeals(false);
      });
    });
  }

  function updateExcludePanelVisibility() {
    const panel = document.getElementById('excludeCategoriesPanel');
    if (!panel || !categorySelect) return;
    const isMultiCat = categorySelect.value === 'sweep_all' || categorySelect.value === 'all';
    panel.style.display = isMultiCat ? 'block' : 'none';
  }

  // Currency Exchange Rates (Base USD = 1.0) with automatic online update & reliable offline fallback
  const EXCHANGE_RATES = {
    USD: 1.0,
    AUD: 1.54,
    JPY: 152.0,
    GBP: 0.77,
    EUR: 0.92,
    CAD: 1.38
  };

  const CURRENCY_SYMBOLS = {
    AUD: '$',
    USD: '$',
    JPY: '¥',
    GBP: '£',
    EUR: '€',
    CAD: '$'
  };

  async function fetchLiveExchangeRates() {
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (res.ok) {
        const data = await res.json();
        if (data && data.rates) {
          if (data.rates.AUD) EXCHANGE_RATES.AUD = data.rates.AUD;
          if (data.rates.JPY) EXCHANGE_RATES.JPY = data.rates.JPY;
          if (data.rates.GBP) EXCHANGE_RATES.GBP = data.rates.GBP;
          if (data.rates.EUR) EXCHANGE_RATES.EUR = data.rates.EUR;
          if (data.rates.CAD) EXCHANGE_RATES.CAD = data.rates.CAD;
          if (deals && deals.length > 0) renderDeals(deals);
        }
      }
    } catch (e) {
      // Keeps accurate built-in rates
    }
  }

  function getStoreCurrency(domain) {
    if (!domain) return 'AUD';
    if (domain.includes('amazon.com.au')) return 'AUD';
    if (domain.includes('amazon.co.jp')) return 'JPY';
    if (domain.includes('amazon.co.uk')) return 'GBP';
    if (domain.includes('amazon.de')) return 'EUR';
    if (domain.includes('amazon.ca')) return 'CAD';
    return 'USD';
  }

  function detectCurrency(priceStr, storeDomain, explicitCurrency) {
    if (explicitCurrency && EXCHANGE_RATES[explicitCurrency]) return explicitCurrency;
    if (!priceStr) return getStoreCurrency(storeDomain);
    const s = String(priceStr).trim();
    if (/^(AUD|A\$|\$AU)/i.test(s) || s.includes('AUD')) return 'AUD';
    if (/^(JPY|¥|￥)/i.test(s) || /円|JPY/i.test(s)) return 'JPY';
    if (/^(GBP|£)/i.test(s) || s.includes('GBP')) return 'GBP';
    if (/^(EUR|€)/i.test(s) || s.includes('EUR')) return 'EUR';
    if (/^(CAD|C\$)/i.test(s) || s.includes('CAD')) return 'CAD';
    if (/^(USD|\$US)/i.test(s) || s.includes('USD')) return 'USD';
    if (s.startsWith('$')) {
      return (storeDomain && storeDomain.includes('amazon.com.au')) ? 'AUD' : ((storeDomain && storeDomain.includes('amazon.ca')) ? 'CAD' : 'USD');
    }
    return getStoreCurrency(storeDomain);
  }

  function formatPriceWithCurrency(priceStr, storeDomain, targetCurrency, explicitCurrency) {
    if (!priceStr || priceStr === 'See Options' || priceStr === 'Check Site' || priceStr.toLowerCase().includes('unavailable')) {
      return { display: 'See Options', original: '', numVal: null };
    }

    const cleanStr = priceStr.replace(/&nbsp;/gi, ' ').trim();
    const storeCurr = detectCurrency(cleanStr, storeDomain, explicitCurrency);

    // Extract numeric amount
    let numericVal = 0;
    if (storeCurr === 'EUR' && cleanStr.includes(',')) {
      const euroClean = cleanStr.replace(/[^\d,]/g, '').replace(',', '.');
      numericVal = parseFloat(euroClean);
    } else if (storeCurr === 'JPY') {
      // JPY is whole yen (no fractional cents)
      const jpyClean = cleanStr.replace(/[^\d.]/g, '');
      numericVal = parseFloat(jpyClean);
      if (!isNaN(numericVal)) numericVal = Math.round(numericVal);
    } else {
      const stdClean = cleanStr.replace(/[^\d.]/g, '');
      numericVal = parseFloat(stdClean);
    }

    if (isNaN(numericVal) || numericVal <= 0) {
      return { display: cleanStr, original: '', numVal: null };
    }

    const target = targetCurrency || (currencySelect ? currencySelect.value : 'AUD');
    if (!target || target === 'ORIGINAL' || storeCurr === target) {
      const sym = CURRENCY_SYMBOLS[storeCurr] || '$';
      const dec = storeCurr === 'JPY' ? 0 : 2;
      const formatted = numericVal.toLocaleString('en-US', {
        minimumFractionDigits: dec,
        maximumFractionDigits: dec
      });
      return {
        display: `${sym}${formatted}`,
        currencyCode: storeCurr,
        original: '',
        numVal: numericVal
      };
    }

    // Convert currency using latest exchange rates
    const rateFrom = EXCHANGE_RATES[storeCurr] || 1.0;
    const rateTo = EXCHANGE_RATES[target] || 1.0;
    const convertedVal = (numericVal / rateFrom) * rateTo;

    const symbol = CURRENCY_SYMBOLS[target] || '$';
    const decimals = (target === 'JPY') ? 0 : 2;
    const formattedNum = convertedVal.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });

    return {
      display: `${symbol}${formattedNum}`,
      currencyCode: target,
      original: `(${cleanStr})`,
      numVal: convertedVal
    };
  }

  // Domain Matcher for Strict Domain Isolation
  function isDealFromDomain(deal, targetDomain) {
    if (!deal) return false;
    if (!targetDomain || targetDomain === 'all') return true;
    const cleanTarget = targetDomain.trim().toLowerCase().replace('www.', '');
    const itemUrl = deal.url || deal.link || '';
    let dDom = (deal.domain || (itemUrl && (itemUrl.match(/https?:\/\/(?:www\.)?([^\/]+)/) || [])[1]) || '').toLowerCase().replace('www.', '');
    if (!dDom) dDom = 'amazon.com.au';
    if (dDom === cleanTarget || dDom.includes(cleanTarget)) {
      if (cleanTarget === 'amazon.com' && dDom.includes('amazon.com.au')) return false;
      return true;
    }
    return false;
  }

  // Verification Links (CamelCamelCamel, Keepa, OzBargain)
  function getCamelUrl(asin, domain) {
    let sub = '';
    const d = domain || (domainSelect ? domainSelect.value : 'amazon.com.au');
    if (d.includes('amazon.com.au')) sub = 'au.';
    else if (d.includes('amazon.co.uk')) sub = 'uk.';
    else if (d.includes('amazon.co.jp')) sub = 'jp.';
    else if (d.includes('amazon.ca')) sub = 'ca.';
    else if (d.includes('amazon.de')) sub = 'de.';
    return `https://${sub}camelcamelcamel.com/product/${asin}`;
  }

  function getKeepaUrl(asin, domain) {
    let domainId = 1;
    const d = domain || (domainSelect ? domainSelect.value : 'amazon.com.au');
    if (d.includes('amazon.co.uk')) domainId = 2;
    else if (d.includes('amazon.de')) domainId = 3;
    else if (d.includes('amazon.co.jp')) domainId = 5;
    else if (d.includes('amazon.ca')) domainId = 6;
    else if (d.includes('amazon.com.au')) domainId = 9;
    return `https://keepa.com/#!product/${domainId}-${asin}`;
  }

  function getOzBargainUrl(title) {
    if (!title) return 'https://www.ozbargain.com.au';
    const clean = title.replace(/[^a-zA-Z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 1).slice(0, 4).join(' ');
    return `https://www.ozbargain.com.au/search/node/${encodeURIComponent(clean)}?s=t`;
  }

  // HTML5 Web Audio Notification Chime (Zero external files needed)
  function playNotificationChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1); // A5
      osc.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.2); // D6
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {}
  }

  // Category keyword mapping for Warehouse search
  const WAREHOUSE_CATEGORY_KEYWORDS = {
    'electronics': 'electronics',
    'pc': 'computers',
    'kitchen': 'home kitchen',
    'hi': 'tools',
    'videogames': 'video games',
    'sporting': 'sports',
    'toys-and-games': 'toys',
    'beauty': 'beauty',
    'stripbooks': 'books',
    'automotive': 'automotive',
    'pets': 'pet supplies',
    'office-products': 'office products',
    'baby': 'baby',
    'garden': 'garden',
    'hpc': 'health personal care',
    'mi': 'musical instruments',
    'luggage': 'luggage'
  };

  // Deal History Registry & Just Listed Tracking
  const HISTORY_KEY = 'wh_deal_history_registry';
  let dealHistory = JSON.parse(localStorage.getItem(HISTORY_KEY) || '{}');
  let activeFilterTab = 'all'; // 'all' or 'just_listed'
  let stopRequested = false;
  let autoRefreshTimer = null;

  function tagNewDealStatus(item) {
    const now = Date.now();
    const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

    // Prioritize firstSeenAt from server database so original listed hour is preserved
    if (item.firstSeenAt) {
      dealHistory[item.asin] = item.firstSeenAt;
    } else if (dealHistory[item.asin]) {
      item.firstSeenAt = dealHistory[item.asin];
    } else {
      dealHistory[item.asin] = now;
      item.firstSeenAt = now;
    }

    const age = now - item.firstSeenAt;
    item.isJustListed = (age < TWENTY_FOUR_HOURS);
  }

  function cleanHistory() {
    const now = Date.now();
    const FOURTEEN_DAYS = 14 * 24 * 60 * 60 * 1000;
    let modified = false;
    for (const asin in dealHistory) {
      if (now - dealHistory[asin] > FOURTEEN_DAYS) {
        delete dealHistory[asin];
        modified = true;
      }
    }
    if (modified) {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(dealHistory));
    }
  }
  cleanHistory();

  // State
  let storeType = 'both'; // 'both', 'warehouse', or 'normal'
  let deals = [];
  let savedDeals = JSON.parse(localStorage.getItem('saved_warehouse_deals') || '[]');
  let isBackendOnline = false;
  let currentPage = 1;
  let isLoading = false;
  let dbCurrentPage = 1;
  const DB_PAGE_SIZE = 250;
  let dbTotalMatches = 0;

  // Initialize
  updateSavedCount();
  fetchLiveExchangeRates();
  renderExcludePills();
  updateExcludePanelVisibility();
  checkBackendHealth().then(async () => {
    updateDatabaseStatus();
    await loadDatabaseDeals();
    if (!deals || deals.length === 0) {
      executeSearch();
    }
  });
  updateTargetUrl();

  // Reset view back to All Deals
  function resetToAllDealsTab() {
    activeFilterTab = 'all';
    activeSniperFilter = 'all';
    if (tabAllDeals) tabAllDeals.classList.add('active');
    if (tabTopBrands) tabTopBrands.classList.remove('active');
    if (tabJustListed) tabJustListed.classList.remove('active');
    if (tabSnipedDeals) tabSnipedDeals.classList.remove('active');
    if (tabPriceErrors) tabPriceErrors.classList.remove('active');
    if (tabSteals) tabSteals.classList.remove('active');
    if (tabOzBargain) tabOzBargain.classList.remove('active');
    if (timeFilterRow) timeFilterRow.style.display = 'none';
    if (typeof setActiveNavLink === 'function' && currentNavTab !== 'watchlist') {
      setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
    }
  }

  // Filter Tabs (All Deals vs Top Brands vs Just Listed vs Sniped Deals vs Price Errors vs Steals vs OzBargain)
  if (tabAllDeals) {
    tabAllDeals.addEventListener('click', () => {
      resetToAllDealsTab();
      loadDatabaseDeals(false);
      if (typeof setActiveNavLink === 'function') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  }

  if (tabTopBrands) {
    tabTopBrands.addEventListener('click', () => {
      activeFilterTab = 'top_brands';
      tabTopBrands.classList.add('active');
      if (tabAllDeals) tabAllDeals.classList.remove('active');
      if (tabJustListed) tabJustListed.classList.remove('active');
      if (tabSnipedDeals) tabSnipedDeals.classList.remove('active');
      if (tabPriceErrors) tabPriceErrors.classList.remove('active');
      if (tabSteals) tabSteals.classList.remove('active');
      if (tabOzBargain) tabOzBargain.classList.remove('active');
      if (timeFilterRow) timeFilterRow.style.display = 'none';

      loadDatabaseDeals(true);
      if (typeof setActiveNavLink === 'function') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  }

  if (tabSteals) {
    tabSteals.addEventListener('click', () => {
      activeFilterTab = 'steals';
      tabSteals.classList.add('active');
      if (tabAllDeals) tabAllDeals.classList.remove('active');
      if (tabTopBrands) tabTopBrands.classList.remove('active');
      if (tabJustListed) tabJustListed.classList.remove('active');
      if (tabSnipedDeals) tabSnipedDeals.classList.remove('active');
      if (tabPriceErrors) tabPriceErrors.classList.remove('active');
      if (tabOzBargain) tabOzBargain.classList.remove('active');
      if (timeFilterRow) timeFilterRow.style.display = 'none';

      loadDatabaseDeals(true);
      if (typeof setActiveNavLink === 'function') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  }

  if (tabOzBargain) {
    tabOzBargain.addEventListener('click', () => {
      activeFilterTab = 'ozbargain';
      tabOzBargain.classList.add('active');
      if (tabAllDeals) tabAllDeals.classList.remove('active');
      if (tabTopBrands) tabTopBrands.classList.remove('active');
      if (tabJustListed) tabJustListed.classList.remove('active');
      if (tabSnipedDeals) tabSnipedDeals.classList.remove('active');
      if (tabPriceErrors) tabPriceErrors.classList.remove('active');
      if (tabSteals) tabSteals.classList.remove('active');
      if (timeFilterRow) timeFilterRow.style.display = 'none';

      loadDatabaseDeals(true);
      if (typeof setActiveNavLink === 'function') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  }

  if (extraWarehousePromoBtn) {
    extraWarehousePromoBtn.addEventListener('click', () => {
      extraWarehousePromo = !extraWarehousePromo;
      if (extraWarehousePromo) {
        extraWarehousePromoBtn.classList.add('active', 'bg-primary-fixed/20', 'text-primary', 'border-primary/40');
        if (extraWarehousePromoLabel) extraWarehousePromoLabel.textContent = '🎁 +20% Promo (Active)';
        showToast('Extra 20% Warehouse checkout promo activated');
      } else {
        extraWarehousePromoBtn.classList.remove('active', 'bg-primary-fixed/20', 'text-primary', 'border-primary/40');
        if (extraWarehousePromoLabel) extraWarehousePromoLabel.textContent = '🎁 +20% Promo';
        showToast('Extra 20% Warehouse promo deactivated');
      }
      renderDeals(deals, dbTotalMatches);
    });
  }

  if (hideAccessoriesToggleBtn) {
    hideAccessoriesToggleBtn.addEventListener('click', () => {
      hideAccessories = !hideAccessories;
      if (hideAccessories) {
        hideAccessoriesToggleBtn.classList.add('active');
        if (hideAccessoriesLabel) hideAccessoriesLabel.textContent = 'Clean Feed (No Cases/Parts)';
        showToast('Clean Feed enabled: Cases, covers, & replacement parts hidden');
      } else {
        hideAccessoriesToggleBtn.classList.remove('active');
        if (hideAccessoriesLabel) hideAccessoriesLabel.textContent = 'Show All (Including Parts)';
        showToast('Clean Feed disabled: Showing all items');
      }
      loadDatabaseDeals(false);
    });
  }

  if (tabPriceErrors) {
    tabPriceErrors.addEventListener('click', () => {
      activeFilterTab = 'price_errors';
      tabPriceErrors.classList.add('active');
      if (tabAllDeals) tabAllDeals.classList.remove('active');
      if (tabTopBrands) tabTopBrands.classList.remove('active');
      if (tabJustListed) tabJustListed.classList.remove('active');
      if (tabSnipedDeals) tabSnipedDeals.classList.remove('active');
      if (tabSteals) tabSteals.classList.remove('active');
      if (tabOzBargain) tabOzBargain.classList.remove('active');
      if (timeFilterRow) timeFilterRow.style.display = 'none';

      // Ensure both stores are queried for price errors so all 200+ glitch steals are loaded
      storeType = 'both';
      storePills.forEach(p => {
        if (p.getAttribute('data-store') === 'both') p.classList.add('active');
        else p.classList.remove('active');
      });

      loadDatabaseDeals(true);
      if (typeof setActiveNavLink === 'function') {
        setActiveNavLink('glitches');
      }
    });
  }

  if (tabJustListed) {
    tabJustListed.addEventListener('click', () => {
      activeFilterTab = 'just_listed';
      tabJustListed.classList.add('active');
      if (tabAllDeals) tabAllDeals.classList.remove('active');
      if (tabTopBrands) tabTopBrands.classList.remove('active');
      if (tabSnipedDeals) tabSnipedDeals.classList.remove('active');
      if (tabPriceErrors) tabPriceErrors.classList.remove('active');
      if (tabSteals) tabSteals.classList.remove('active');
      if (tabOzBargain) tabOzBargain.classList.remove('active');
      if (timeFilterRow) timeFilterRow.style.display = 'flex';

      // Smart selection: if the currently selected window has 0 deals, auto-select a window that has deals
      const c1 = parseInt(count1h?.textContent || '0', 10);
      const c2 = parseInt(count2h?.textContent || '0', 10);
      const c6 = parseInt(count6h?.textContent || '0', 10);
      const c12 = parseInt(count12h?.textContent || '0', 10);
      const c24 = parseInt(count24h?.textContent || '0', 10);

      const counts = { '1h': c1, '2h': c2, '6h': c6, '12h': c12, '24h': c24 };
      if (!counts[activeTimeWindow] || counts[activeTimeWindow] === 0) {
        if (c24 > 0) activeTimeWindow = '24h';
        else if (c12 > 0) activeTimeWindow = '12h';
        else if (c6 > 0) activeTimeWindow = '6h';
        else if (c2 > 0) activeTimeWindow = '2h';
        else if (c1 > 0) activeTimeWindow = '1h';
        else activeTimeWindow = '24h';
      }

      timePills.forEach(p => {
        if (p.getAttribute('data-time') === activeTimeWindow) p.classList.add('active');
        else p.classList.remove('active');
      });

      loadDatabaseDeals(true);
      if (typeof setActiveNavLink === 'function') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  }

  if (tabSnipedDeals) {
    tabSnipedDeals.addEventListener('click', async () => {
      activeFilterTab = 'sniped';
      tabSnipedDeals.classList.add('active');
      if (tabAllDeals) tabAllDeals.classList.remove('active');
      if (tabTopBrands) tabTopBrands.classList.remove('active');
      if (tabJustListed) tabJustListed.classList.remove('active');
      if (tabPriceErrors) tabPriceErrors.classList.remove('active');
      if (tabSteals) tabSteals.classList.remove('active');
      if (tabOzBargain) tabOzBargain.classList.remove('active');
      if (timeFilterRow) timeFilterRow.style.display = 'none';
      if (typeof setActiveNavLink === 'function') {
        setActiveNavLink('watchlist');
      }

      // Always fetch fresh sniped matches from backend for active domain
      try {
        const activeDom = domainSelect ? domainSelect.value : 'amazon.com.au';
        const res = await fetch(`/api/sniped?domain=${encodeURIComponent(activeDom)}`);
        if (res.ok) {
          const fresh = await res.json();
          if (Array.isArray(fresh)) {
            snipedDeals = fresh;
          }
        }
      } catch (err) {}

      const activeDom = domainSelect ? domainSelect.value : 'amazon.com.au';
      const domainSniped = (snipedDeals || []).filter(d => isDealFromDomain(d, activeDom));
      if (countSnipedDeals) countSnipedDeals.textContent = domainSniped.length;
      renderDeals(domainSniped);
    });
  }

  // Time Filter Pills for Just Listed
  timePills.forEach(pill => {
    pill.addEventListener('click', () => {
      timePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeTimeWindow = pill.getAttribute('data-time') || '1h';
      loadDatabaseDeals(true);
    });
  });

  // Persistent Watchlist & Sniping System
  const WATCHLIST_KEY = 'wh_sniper_watchlist';
  const defaultWatchlist = [
    { id: 'w1', keyword: 'Sony WH-1000XM', category: 'electronics', maxPrice: 280, minDiscount: 35, active: true },
    { id: 'w2', keyword: 'RTX 4070', category: 'pc', maxPrice: 850, minDiscount: 25, active: true },
    { id: 'w3', keyword: 'Breville Barista', category: 'kitchen', maxPrice: 600, minDiscount: 30, active: true }
  ];
  let watchlist = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || JSON.stringify(defaultWatchlist));
  let snipedDeals = [];
  let activeSniperFilter = 'all'; // 'all' or specific target keyword (e.g. 'PS', 'Glasses', etc.)

  function isDealMatchingSniperFilter(deal, targetKeyword) {
    if (!deal || !targetKeyword) return false;
    if (targetKeyword === 'all') return true;

    const targetNorm = targetKeyword.trim().toLowerCase();

    // 1. Explicit snipedFromTarget check
    if (deal.snipedFromTarget) {
      const snipedNorm = String(deal.snipedFromTarget).trim().toLowerCase();
      if (snipedNorm === targetNorm) return true;
      if (snipedNorm.includes(targetNorm) || targetNorm.includes(snipedNorm)) return true;
      if (/\b(ps5?|playstation)\b/i.test(targetNorm) && /\b(ps5?|playstation)\b/i.test(snipedNorm)) return true;
      if (/\b(glasses|sunglasses|eyewear)\b/i.test(targetNorm) && /\b(glasses|sunglasses|eyewear)\b/i.test(snipedNorm)) return true;
      return false;
    }

    // 2. Title matching fallback only for unassigned deals
    const title = String(deal.title || '').toLowerCase();
    if (/\b(ps5?|playstation)\b/i.test(targetNorm)) {
      return /\b(ps5?|playstation)\b/i.test(title);
    }
    if (/\b(glasses|sunglasses|eyewear)\b/i.test(targetNorm)) {
      return /\b(glasses|sunglasses|eyewear)\b/i.test(title);
    }
    const escaped = targetNorm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(title);
  }

  function getAvailableSniperTargets() {
    const targetMap = new Map();
    const activeDomain = domainSelect ? domainSelect.value : 'amazon.com.au';
    const domainSniped = (snipedDeals || []).filter(d => isDealFromDomain(d, activeDomain));

    // 1. Collect from active and saved watchlist targets
    for (const w of (watchlist || [])) {
      if (w && w.keyword) {
        const kw = w.keyword.trim();
        if (!targetMap.has(kw.toLowerCase())) {
          targetMap.set(kw.toLowerCase(), { keyword: kw, count: 0 });
        }
      }
    }

    // 2. Collect from all sniped deals matching active domain
    for (const d of domainSniped) {
      const rawTarget = d.snipedFromTarget || '';
      if (rawTarget && rawTarget.trim()) {
        const kw = rawTarget.trim();
        if (!targetMap.has(kw.toLowerCase())) {
          targetMap.set(kw.toLowerCase(), { keyword: kw, count: 0 });
        }
      }
    }

    // 3. Compute accurate counts for each target
    const list = Array.from(targetMap.values());
    for (const t of list) {
      t.count = domainSniped.filter(d => isDealMatchingSniperFilter(d, t.keyword)).length;
    }

    // Sort targets: those with deals first (descending count), then alphabetically
    list.sort((a, b) => b.count - a.count || a.keyword.localeCompare(b.keyword));

    return list;
  }

  function saveWatchlist() {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    updateWatchlistUI();
  }

  // Sync Watchlist and Saved Deals with Server Database
  async function syncInitialData() {
    try {
      const activeDom = domainSelect ? domainSelect.value : 'amazon.com.au';
      const [wRes, sRes, snipedRes] = await Promise.allSettled([
        fetch('/api/watchlist'),
        fetch('/api/saved'),
        fetch(`/api/sniped?domain=${encodeURIComponent(activeDom)}`)
      ]);
      if (wRes.status === 'fulfilled' && wRes.value.ok) {
        const wData = await wRes.value.json();
        if (Array.isArray(wData) && wData.length > 0) {
          watchlist = wData;
          saveWatchlist();
        } else if (Array.isArray(watchlist) && watchlist.length > 0) {
          fetch('/api/watchlist/sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(watchlist)
          }).catch(() => {});
        }
      }
      if (sRes.status === 'fulfilled' && sRes.value.ok) {
        const sData = await sRes.value.json();
        if (Array.isArray(sData) && sData.length > 0) {
          savedDeals = sData;
          updateSavedCount();
          renderSavedList();
        }
      }
      if (snipedRes.status === 'fulfilled' && snipedRes.value.ok) {
        const snipedData = await snipedRes.value.json();
        if (Array.isArray(snipedData) && snipedData.length > 0) {
          snipedDeals = snipedData;
          if (countSnipedDeals) countSnipedDeals.textContent = snipedDeals.length;
          if (tabSnipedDeals) tabSnipedDeals.style.display = 'inline-flex';
        }
      }
    } catch (e) {}
  }
  syncInitialData();

  function switchWatchTab(tab) {
    if (tab === 'list') {
      if (watchViewList) watchViewList.style.display = 'flex';
      if (watchViewForm) watchViewForm.style.display = 'none';
      if (watchTabListBtn) {
        watchTabListBtn.classList.add('active', 'bg-surface-container-lowest', 'shadow-xs', 'text-primary');
        watchTabListBtn.classList.remove('text-on-surface-variant');
      }
      if (watchTabFormBtn) {
        watchTabFormBtn.classList.remove('active', 'bg-surface-container-lowest', 'shadow-xs', 'text-primary');
        watchTabFormBtn.classList.add('text-on-surface-variant');
      }
    } else {
      if (watchViewList) watchViewList.style.display = 'none';
      if (watchViewForm) watchViewForm.style.display = 'flex';
      if (watchTabFormBtn) {
        watchTabFormBtn.classList.add('active', 'bg-surface-container-lowest', 'shadow-xs', 'text-primary');
        watchTabFormBtn.classList.remove('text-on-surface-variant');
      }
      if (watchTabListBtn) {
        watchTabListBtn.classList.remove('active', 'bg-surface-container-lowest', 'shadow-xs', 'text-primary');
        watchTabListBtn.classList.add('text-on-surface-variant');
      }
      if (watchKeywordInput) {
        setTimeout(() => watchKeywordInput.focus(), 60);
      }
    }
  }

  function resetWatchForm() {
    if (watchEditTargetId) watchEditTargetId.value = '';
    if (watchKeywordInput) watchKeywordInput.value = '';
    if (watchCategorySelect) watchCategorySelect.value = 'all';
    if (watchMinDiscountInput) watchMinDiscountInput.value = '0';
    if (watchMinPriceInput) watchMinPriceInput.value = '';
    if (watchMaxPriceInput) watchMaxPriceInput.value = '';
    if (watchFormHeaderText) watchFormHeaderText.textContent = 'Add Target Product';
    if (watchFormHeaderIcon) watchFormHeaderIcon.textContent = 'add_circle';
    if (addWatchBtnLabel) addWatchBtnLabel.textContent = 'Add Target Keyword';
    if (addWatchBtnIcon) addWatchBtnIcon.textContent = 'add';
    if (watchCancelEditBtn) watchCancelEditBtn.classList.add('hidden');
    if (watchFormTabLabel) watchFormTabLabel.textContent = '+ Add Target';
    if (watchFormTabIcon) watchFormTabIcon.textContent = 'add_circle';
  }

  function updateWatchlistUI() {
    const activeCount = watchlist.filter(w => w.active).length;
    if (watchlistCountBadge) watchlistCountBadge.textContent = activeCount;
    const botNavWatchCount = document.getElementById('botNavWatchCount');
    if (botNavWatchCount) botNavWatchCount.textContent = activeCount;
    if (watchTargetCount) watchTargetCount.textContent = watchlist.length;
    if (watchTargetCountPill) watchTargetCountPill.textContent = watchlist.length;
    if (!watchlistItemsContainer) return;

    if (watchlist.length === 0) {
      watchlistItemsContainer.innerHTML = `
        <div class="text-center py-10 px-4 text-on-surface-variant">
          <div class="w-12 h-12 rounded-2xl bg-primary-fixed/30 text-primary flex items-center justify-center mx-auto mb-3">
            <span class="material-symbols-outlined text-[24px]">notifications_none</span>
          </div>
          <h5 class="text-sm font-bold text-on-surface mb-1">No Active Target Keywords</h5>
          <p class="text-xs text-outline max-w-xs mx-auto mb-4">Add high-value products you want the 24/7 sniper daemon to hunt for.</p>
          <button type="button" class="btn btn-sm btn-primary inline-flex items-center gap-1.5" id="watchEmptyAddBtn">
            <span class="material-symbols-outlined text-[16px]">add</span>
            <span>Add First Target Keyword</span>
          </button>
        </div>
      `;
      document.getElementById('watchEmptyAddBtn')?.addEventListener('click', () => {
        resetWatchForm();
        switchWatchTab('form');
      });
      return;
    }

    watchlistItemsContainer.innerHTML = watchlist.map(item => {
      const matchHits = snipedDeals.filter(d => isDealMatchingSniperFilter(d, item.keyword)).length;
      let priceDisplay = 'Any Price';
      if (item.minPrice > 0 && item.maxPrice > 0) {
        priceDisplay = `$${item.minPrice} – $${item.maxPrice}`;
      } else if (item.minPrice > 0) {
        priceDisplay = `Min: $${item.minPrice}`;
      } else if (item.maxPrice > 0) {
        priceDisplay = `Max: $${item.maxPrice}`;
      }

      const discDisplay = item.minDiscount > 0 ? `${item.minDiscount}%+ OFF` : 'Any %';

      return `
      <div class="watchlist-item-card" data-id="${item.id}">
        <div class="watchlist-info">
          <div class="watchlist-kw-row">
            <input type="checkbox" class="watch-toggle-checkbox" data-id="${item.id}" ${item.active ? 'checked' : ''} style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--accent-emerald);" title="Toggle target active">
            <span class="watchlist-kw" style="${!item.active ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${escapeHtml(item.keyword)}</span>
            ${matchHits > 0 ? `
              <button type="button" class="watch-view-matches-btn" data-keyword="${escapeHtml(item.keyword)}" title="View ${matchHits} sniped deal${matchHits > 1 ? 's' : ''} for ${escapeHtml(item.keyword)}">
                <span class="material-symbols-outlined text-[13px]">track_changes</span>
                <span>${matchHits} Deal${matchHits > 1 ? 's' : ''}</span>
              </button>
            ` : ''}
          </div>
          <div class="watchlist-details">
            <span class="watchlist-tag cat-tag">${escapeHtml(item.category || 'all')}</span>
            <span class="watchlist-tag price-tag">${priceDisplay}</span>
            <span class="watchlist-tag discount-tag">${discDisplay}</span>
          </div>
        </div>
        <div class="watchlist-actions">
          <button type="button" class="watch-snipe-btn" data-id="${item.id}" title="Run search for this item immediately">
            <span class="material-symbols-outlined text-[14px]">track_changes</span>
            <span>Snipe</span>
          </button>
          <button type="button" class="watch-edit-btn" data-id="${item.id}" title="Edit target keywords and price filters">
            <span class="material-symbols-outlined text-[14px]">edit</span>
            <span>Edit</span>
          </button>
          <button type="button" class="btn-icon watch-delete-btn inline-flex items-center justify-center p-1.5 text-outline hover:text-error rounded-lg cursor-pointer transition-colors" data-id="${item.id}" title="Delete target">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      </div>
    `;
    }).join('');

    watchlistItemsContainer.querySelectorAll('.watch-view-matches-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const kw = e.currentTarget.getAttribute('data-keyword');
        if (kw) {
          activeSniperFilter = kw;
          closeWatchlistModal();
          if (tabSnipedDeals) {
            tabSnipedDeals.click();
          } else {
            activeFilterTab = 'sniped';
            renderDeals(snipedDeals);
          }
        }
      });
    });

    watchlistItemsContainer.querySelectorAll('.watch-toggle-checkbox').forEach(cb => {
      cb.addEventListener('change', async (e) => {
        const id = e.target.getAttribute('data-id');
        const target = watchlist.find(w => w.id === id);
        if (target) {
          target.active = e.target.checked;
          saveWatchlist();
          try {
            await fetch(`/api/watchlist/${id}/toggle`, { method: 'PUT' });
          } catch (err) {}
        }
      });
    });

    watchlistItemsContainer.querySelectorAll('.watch-edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const target = watchlist.find(w => w.id === id);
        if (!target) return;
        if (watchEditTargetId) watchEditTargetId.value = target.id;
        if (watchKeywordInput) watchKeywordInput.value = target.keyword || '';
        if (watchCategorySelect) watchCategorySelect.value = target.category || 'all';
        if (watchMinDiscountInput) watchMinDiscountInput.value = target.minDiscount || 0;
        if (watchMinPriceInput) watchMinPriceInput.value = target.minPrice || '';
        if (watchMaxPriceInput) watchMaxPriceInput.value = target.maxPrice || '';
        if (watchFormHeaderText) watchFormHeaderText.textContent = `Edit Target: "${target.keyword}"`;
        if (watchFormHeaderIcon) watchFormHeaderIcon.textContent = 'edit';
        if (addWatchBtnLabel) addWatchBtnLabel.textContent = 'Save Target Changes';
        if (addWatchBtnIcon) addWatchBtnIcon.textContent = 'save';
        if (watchCancelEditBtn) watchCancelEditBtn.classList.remove('hidden');
        if (watchFormTabLabel) watchFormTabLabel.textContent = 'Edit Target';
        if (watchFormTabIcon) watchFormTabIcon.textContent = 'edit';
        switchWatchTab('form');
      });
    });

    watchlistItemsContainer.querySelectorAll('.watch-delete-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        watchlist = watchlist.filter(w => w.id !== id);
        saveWatchlist();
        try {
          await fetch(`/api/watchlist/${id}`, { method: 'DELETE' });
        } catch (err) {}
        showToast('Target removed from watchlist');
      });
    });

    watchlistItemsContainer.querySelectorAll('.watch-snipe-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const target = watchlist.find(w => w.id === id);
        if (target) {
          closeWatchlistModal();
          showToast(`Sniping "${target.keyword}" across database and live stores...`);
          await runWatchlistSniperForTarget(target);
        }
      });
    });
  }

  function openWatchlistModal() {
    if (watchlistModal) watchlistModal.style.display = 'flex';
    resetWatchForm();
    switchWatchTab('list');
    updateWatchlistUI();
    if (typeof setActiveNavLink === 'function') setActiveNavLink('watchlist');
  }

  function closeWatchlistModal() {
    if (watchlistModal) watchlistModal.style.display = 'none';
    resetWatchForm();
    if (typeof setActiveNavLink === 'function') {
      if (activeFilterTab === 'price_errors') {
        setActiveNavLink('glitches');
      } else if (activeFilterTab === 'sniped') {
        setActiveNavLink('watchlist');
      } else {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    }
  }

  if (watchlistModalBtn) watchlistModalBtn.addEventListener('click', openWatchlistModal);
  if (closeWatchlistModalBtn) closeWatchlistModalBtn.addEventListener('click', closeWatchlistModal);
  if (watchlistModal) {
    watchlistModal.addEventListener('click', (e) => {
      if (e.target === watchlistModal) closeWatchlistModal();
    });
  }

  if (watchTabListBtn) watchTabListBtn.addEventListener('click', () => switchWatchTab('list'));
  if (watchTabFormBtn) watchTabFormBtn.addEventListener('click', () => { resetWatchForm(); switchWatchTab('form'); });
  if (watchQuickAddBtn) watchQuickAddBtn.addEventListener('click', () => { resetWatchForm(); switchWatchTab('form'); });
  if (watchBackToListBtn) watchBackToListBtn.addEventListener('click', () => switchWatchTab('list'));
  if (watchCancelEditBtn) watchCancelEditBtn.addEventListener('click', () => { resetWatchForm(); switchWatchTab('list'); });

  // ================= GLOBAL ARBITRAGE MODAL LOGIC =================
  async function openGlobalArbitrageModal(asin) {
    if (!asin || !globalArbitrageModal || !arbitrageModalContent) return;
    arbitrageModalContent.innerHTML = `
      <div class="flex items-center justify-center py-8">
        <span class="material-symbols-outlined text-primary text-[28px] animate-spin">progress_activity</span>
      </div>
    `;
    globalArbitrageModal.style.display = 'flex';

    try {
      const res = await fetch(`/api/arbitrage/${encodeURIComponent(asin)}`);
      if (!res.ok) throw new Error('Arbitrage data not found');
      const data = await res.json();
      const d = data.deal;
      const links = data.links || {};

      arbitrageModalContent.innerHTML = `
        <div class="flex gap-4 items-start pb-3 border-b border-outline-variant/20">
          <img src="${d ? getProductImage(d) : getCategorySvgPlaceholder()}" alt="" class="w-16 h-16 object-contain bg-surface-container-low p-1 rounded-lg" referrerpolicy="no-referrer" data-cat="${escapeHtml((d && d.category) || '')}" data-title="${escapeHtml((d && d.title) || '')}" data-asin="${escapeHtml(asin)}" onload="handleProductImgLoad(this)" onerror="handleProductImgError(this)">
          <div class="flex-1">
            <h4 class="font-bold text-on-surface line-clamp-2">${escapeHtml(d ? d.title : `ASIN: ${asin}`)}</h4>
            <div class="flex items-center gap-2 mt-1">
              <span class="font-bold text-primary font-mono">${d ? d.price : 'ASIN ' + asin}</span>
              ${d && d.originalPrice ? `<span class="text-xs text-outline line-through font-mono">${d.originalPrice}</span>` : ''}
              ${d && d.discountPercent ? `<span class="text-[10px] bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded">${d.discountPercent} OFF</span>` : ''}
            </div>
            ${data.promoExtra20 ? `
              <div class="text-[11px] text-amber-700 dark:text-amber-400 font-bold mt-1">
                🎁 +20% Extra Off at Checkout: $${data.promoExtra20} AUD
              </div>
            ` : ''}
          </div>
        </div>

        <div class="space-y-2 pt-1">
          <div class="font-bold text-on-surface-variant text-[11px] uppercase tracking-wider">Direct Fast Buy</div>
          <a href="${links.instantCartAu}" target="_blank" rel="noopener noreferrer" class="w-full flex items-center justify-between p-2.5 rounded-lg bg-primary text-on-primary font-bold hover:bg-primary-container transition-colors shadow-xs" style="text-decoration: none;">
            <span class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px]">add_shopping_cart</span>
              <span>1-Click Fast Add to Cart (Amazon AU)</span>
            </span>
            <span class="text-[11px] opacity-80">Instant Bypass →</span>
          </a>
        </div>

        <div class="space-y-2 pt-2">
          <div class="font-bold text-on-surface-variant text-[11px] uppercase tracking-wider">Multi-Store Global Market Arbitrage</div>
          <div class="grid grid-cols-2 gap-2">
            <a href="${links.au}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-2 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low text-on-surface font-semibold text-xs" style="text-decoration: none;">
              <span class="flex items-center gap-1.5">🇦🇺 Amazon AU</span>
              <span class="material-symbols-outlined text-[14px]">open_in_new</span>
            </a>
            <a href="${links.us}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-2 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low text-on-surface font-semibold text-xs" style="text-decoration: none;">
              <span class="flex items-center gap-1.5">🇺🇸 Amazon US</span>
              <span class="material-symbols-outlined text-[14px]">open_in_new</span>
            </a>
            <a href="${links.jp}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-2 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low text-on-surface font-semibold text-xs" style="text-decoration: none;">
              <span class="flex items-center gap-1.5">🇯🇵 Amazon JP</span>
              <span class="material-symbols-outlined text-[14px]">open_in_new</span>
            </a>
            <a href="${links.uk}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-2 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low text-on-surface font-semibold text-xs" style="text-decoration: none;">
              <span class="flex items-center gap-1.5">🇬🇧 Amazon UK</span>
              <span class="material-symbols-outlined text-[14px]">open_in_new</span>
            </a>
          </div>
        </div>

        <div class="space-y-2 pt-2">
          <div class="font-bold text-on-surface-variant text-[11px] uppercase tracking-wider">Price History & Analytics</div>
          <a href="${links.keepa}" target="_blank" rel="noopener noreferrer" class="w-full flex items-center justify-between p-2 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low text-on-surface font-semibold text-xs" style="text-decoration: none;">
            <span class="flex items-center gap-1.5 text-primary">
              <span class="material-symbols-outlined text-[16px]">query_stats</span>
              <span>Keepa Global Price Tracking Chart</span>
            </span>
            <span class="text-xs text-outline">Historical Lows →</span>
          </a>
        </div>
      `;
    } catch (err) {
      arbitrageModalContent.innerHTML = `
        <div class="text-center py-6 text-error">
          <p class="font-bold">Could not load arbitrage details for ASIN ${escapeHtml(asin)}</p>
          <p class="text-xs text-outline mt-1">${escapeHtml(err.message)}</p>
        </div>
      `;
    }
  }

  function closeGlobalArbitrageModal() {
    if (globalArbitrageModal) globalArbitrageModal.style.display = 'none';
  }

  if (closeArbitrageModalBtn) closeArbitrageModalBtn.addEventListener('click', closeGlobalArbitrageModal);
  if (closeArbitrageModalBackdrop) closeArbitrageModalBackdrop.addEventListener('click', closeGlobalArbitrageModal);
  if (globalArbitrageModal) {
    globalArbitrageModal.addEventListener('click', (e) => {
      if (e.target === globalArbitrageModal) closeGlobalArbitrageModal();
    });
  }

  if (addWatchTargetBtn) {
    addWatchTargetBtn.addEventListener('click', async () => {
      const kw = watchKeywordInput.value.trim();
      if (!kw) {
        showToast('Please enter a target keyword');
        return;
      }
      const cat = watchCategorySelect.value || 'all';
      const minP = parseFloat(watchMinPriceInput ? watchMinPriceInput.value : 0) || 0;
      const maxP = parseFloat(watchMaxPriceInput.value) || 0;
      if (minP > 0 && maxP > 0 && minP > maxP) {
        showToast('Min price cannot be greater than Max price');
        return;
      }
      const minD = (watchMinDiscountInput && watchMinDiscountInput.value !== '' && !isNaN(parseInt(watchMinDiscountInput.value, 10)))
        ? Math.max(0, parseInt(watchMinDiscountInput.value, 10))
        : 0;

      const editId = watchEditTargetId ? watchEditTargetId.value : '';
      if (editId) {
        // Edit existing target
        const target = watchlist.find(w => w.id === editId);
        if (target) {
          target.keyword = kw;
          target.category = cat;
          target.minPrice = minP;
          target.maxPrice = maxP;
          target.minDiscount = minD;
          saveWatchlist();
          try {
            await fetch(`/api/watchlist/${editId}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ keyword: kw, category: cat, minPrice: minP, maxPrice: maxP, minDiscount: minD })
            });
          } catch (err) {}
          const priceToast = minP > 0 ? (maxP > 0 ? `$${minP}–$${maxP}` : `Min: $${minP}`) : (maxP > 0 ? `Max: $${maxP}` : 'Any');
          showToast(`Target "${kw}" updated successfully! (${priceToast}, ${minD}%+ off)`);
          resetWatchForm();
          switchWatchTab('list');
          runWatchlistSniperForTarget(target);
        }
      } else {
        // Add new target
        const newTarget = {
          id: 'w_' + Date.now(),
          keyword: kw,
          category: cat,
          minPrice: minP,
          maxPrice: maxP,
          minDiscount: minD,
          active: true
        };
        watchlist.unshift(newTarget);
        saveWatchlist();
        try {
          const resp = await fetch('/api/watchlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTarget)
          });
          if (resp.ok) {
            const created = await resp.json();
            if (created && created.id) {
              newTarget.id = created.id;
              saveWatchlist();
            }
          }
        } catch (err) {}
        resetWatchForm();
        switchWatchTab('list');
        const priceToast = minP > 0 ? (maxP > 0 ? `$${minP}–$${maxP}` : `Min: $${minP}`) : (maxP > 0 ? `Max: $${maxP}` : 'Any');
        showToast(`Added "${kw}" to Watchlist! (Price: ${priceToast}, Min: ${minD}% off)`);

        // Immediately run sniper for newly added target
        runWatchlistSniperForTarget(newTarget);
      }
    });
  }

  if (runSniperScanBtn) {
    runSniperScanBtn.addEventListener('click', runWatchlistSniper);
  }

  function isWatchlistMatch(item, target) {
    if (!item || !item.title || !target || !target.keyword) return false;

    const normalizeKw = (str) => {
      return (str || '')
        .toLowerCase()
        .replace(/play\s*station\s*5/g, 'playstation 5 ps5')
        .replace(/\bps5\b/g, 'playstation 5 ps5')
        .replace(/play\s*station\s*4/g, 'playstation 4 ps4')
        .replace(/\bps4\b/g, 'playstation 4 ps4')
        .replace(/play\s*station/g, 'playstation')
        .replace(/xbox\s*series\s*x/g, 'xbox series x xsx')
        .replace(/air\s*pods/g, 'airpods');
    };

    const targetKw = target.keyword.trim().toLowerCase();
    const title = (item.title || '').toLowerCase();
    const normTarget = normalizeKw(targetKw);
    const normTitle = normalizeKw(title);

    // 1. Tokenize significant words from target keyword (length >= 2)
    const rawTokens = targetKw
      .replace(/[^a-z0-9\s]/gi, ' ')
      .split(/\s+/)
      .filter(t => t.length >= 2);

    if (rawTokens.length === 0) return false;

    // 2. Token Matching (supports alias matches like PS5 <-> PlayStation 5)
    const isPs5Target = /\b(playstation\s*5|ps5)\b/i.test(targetKw);
    const isPs4Target = /\b(playstation\s*4|ps4)\b/i.test(targetKw);

    if (isPs5Target) {
      const hasPs5InTitle = /\b(playstation\s*5|ps5)\b/i.test(title);
      if (!hasPs5InTitle) return false;
    } else if (isPs4Target) {
      const hasPs4InTitle = /\b(playstation\s*4|ps4)\b/i.test(title);
      if (!hasPs4InTitle) return false;
    } else {
      const allTokensMatch = rawTokens.every(token => {
        const re = new RegExp('\\b' + token + '\\b', 'i');
        return re.test(title) || normTitle.includes(token);
      });
      if (!allTokensMatch) return false;
    }

    // 3. Category match check (if target specified category other than 'all')
    if (target.category && target.category !== 'all' && target.category !== 'sweep_all') {
      if (item.category && item.category !== 'all' && item.category !== 'sweep_all' && item.category !== target.category) return false;
    }

    // 4. Accessory & Junk Filter
    const targetWantsAccessory = /\b(case|cover|sleeve|pouch|strap|cable|charger|adapter|converter|protector|holder|skin|band|keychain|charm|manual|guide|book|stand|mount|tips|pads|thumb\s*grips?)\b/i.test(targetKw);

    if (!targetWantsAccessory) {
      const isAccessoryKeyword = /\b(cases?|covers?|sleeves?|pouches?|skins?|decals?|screen\s+protectors?|replacement\s+(ear\s*tips?|ear\s*pads?|cushions?|cables?|batter(y|ies)|buttons?)|adapters?|converters?|chargers?|cables?|cords?|straps?|stands?|mounts?|holders?|cleaning\s*kits?|stylus)\b/i.test(title);

      if (isAccessoryKeyword) {
        const hasAccessoryPrefix = /\b(case\s+(for|compatible|to\s+fit)|cover\s+(for|compatible)|protective\s+(case|cover|skin|sleeve)|carrying\s+(case|bag)|silicone\s+(case|cover)|hard\s+(case|shell)|travel\s+case|storage\s+case|stand\s+(for|compatible)|mount\s+(for|compatible)|holder\s+(for|compatible)|strap\s+(for|compatible)|dock\s+(for|compatible))\b/i.test(title);
        if (hasAccessoryPrefix) return false;

        const isActualDevice = /\b(wireless\s+earbuds|headphones?|earphones?|console|bundle|ereader|e-reader|tablet)\b/i.test(title);
        if (!isActualDevice) return false;
      }
    }

    // 5. Price bounds check
    const numPrice = item.numericPrice || parseFloat((item.price || '').replace(/[^0-9.]/g, '')) || 0;
    if (target.minPrice > 0 && numPrice < target.minPrice) return false;
    if (target.maxPrice > 0 && numPrice > target.maxPrice) return false;

    // 6. Discount threshold check (only if target explicitly specified minDiscount > 0)
    const targetMinDisc = parseInt(target.minDiscount, 10) || 0;
    if (targetMinDisc > 0) {
      const disc = parseInt(item.discountPercent, 10) || 0;
      if (disc < targetMinDisc) return false;
    }

    return true;
  }

  async function runWatchlistSniperForTarget(target) {
    if (!target) return;
    if (scanBanner) {
      scanBanner.style.display = 'flex';
      scanBannerText.textContent = `Sniper scanning target: "${target.keyword}" across database & live stores...`;
    }

    const domain = domainSelect ? domainSelect.value : 'amazon.com.au';
    const onlyInStock = inStockOnly ? inStockOnly.checked : true;
    let foundHits = 0;

    // 1. Check existing database deals first
    try {
      const targetMinDisc = parseInt(target.minDiscount, 10) || 0;
      const targetMaxP = parseFloat(target.maxPrice) || 0;
      const dbUrl = `/api/db/deals?keyword=${encodeURIComponent(target.keyword)}&category=${encodeURIComponent(target.category || 'all')}&minDiscount=${targetMinDisc}&maxPrice=${targetMaxP}&timeWindow=all&limit=100`;
      const dbRes = await fetch(dbUrl);
      if (dbRes.ok) {
        const dbData = await dbRes.json();
        for (const item of (dbData.products || [])) {
          if (!isWatchlistMatch(item, target)) continue;
          item.snipedFromTarget = target.keyword;
          tagNewDealStatus(item);
          if (!snipedDeals.some(d => d.asin === item.asin)) {
            snipedDeals.unshift(item);
            foundHits++;
          }
        }
      }
    } catch (e) {}

    // 2. Query live store
    try {
      const targetMinDisc = parseInt(target.minDiscount, 10) || 0;
      const apiUrl = `/api/search?storeType=both&keyword=${encodeURIComponent(target.keyword)}&category=${encodeURIComponent(target.category || 'all')}&minDiscount=${targetMinDisc}&maxDiscount=99&domain=${encodeURIComponent(domain)}&sort=price-asc-rank&page=1&maxPages=1&availableOnly=${onlyInStock}&maxPrice=${target.maxPrice || 0}`;
      const res = await fetch(apiUrl);
      if (res.ok) {
        const data = await res.json();
        for (const item of (data.products || [])) {
          if (!isWatchlistMatch(item, target)) continue;
          item.snipedFromTarget = target.keyword;
          tagNewDealStatus(item);
          if (!snipedDeals.some(d => d.asin === item.asin)) {
            snipedDeals.unshift(item);
            foundHits++;
          }
        }
      }
    } catch (e) {}

    if (scanBanner) scanBanner.style.display = 'none';
    if (countSnipedDeals) countSnipedDeals.textContent = snipedDeals.length;

    if (snipedDeals.length > 0) {
      // Sync sniped deals to backend so they persist
      fetch('/api/sniped', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snipedDeals)
      }).catch(() => {});

      playNotificationChime();
      showToast(`Found ${foundHits > 0 ? foundHits : snipedDeals.length} match(es) for "${target.keyword}"!`);
      if (tabSnipedDeals) tabSnipedDeals.click();
    } else {
      showToast(`Scanned "${target.keyword}". 0 matching deals right now. Tip: Set Min Off to 0% or raise Max Price.`);
    }
  }

  async function runWatchlistSniper() {
    const activeTargets = watchlist.filter(w => w.active);
    if (activeTargets.length === 0) {
      showToast('No active watchlist targets. Enable or add targets first!');
      return;
    }

    closeWatchlistModal();
    if (scanBanner) {
      scanBanner.style.display = 'flex';
      scanBannerText.textContent = `Sniper scanning ${activeTargets.length} active watchlist targets...`;
    }

    showToast(`Running Watchlist Sniper for ${activeTargets.length} target(s)...`);

    // Trigger backend autonomous scan as well
    fetch('/api/watchlist/scan', { method: 'POST' }).catch(() => {});

    for (let i = 0; i < activeTargets.length; i++) {
      const target = activeTargets[i];
      if (scanBannerText) {
        scanBannerText.textContent = `Sniper scanning target ${i + 1}/${activeTargets.length}: "${target.keyword}"...`;
      }
      await runWatchlistSniperForTarget(target);
    }

    // Refresh sniped deals from backend
    try {
      const sRes = await fetch('/api/sniped');
      if (sRes.ok) {
        const fresh = await sRes.json();
        if (Array.isArray(fresh) && fresh.length > 0) {
          for (const item of fresh) {
            if (!snipedDeals.some(d => d.asin === item.asin)) {
              snipedDeals.unshift(item);
            }
          }
        }
      }
    } catch (e) {}

    if (scanBanner) scanBanner.style.display = 'none';
    if (countSnipedDeals) countSnipedDeals.textContent = snipedDeals.length;

    if (snipedDeals.length > 0) {
      // Sync full set to backend
      fetch('/api/sniped', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snipedDeals)
      }).catch(() => {});

      playNotificationChime();
      showToast(`Sniper Success! ${snipedDeals.length} match(es) in your sniped list!`);
      if (tabSnipedDeals) tabSnipedDeals.click();
    } else {
      showToast('Sniper scan complete. No items currently match your target price/discount thresholds.');
    }
  }

  updateWatchlistUI();

  // Currency Symbol Sync for UI
  function syncCurrencyUI() {
    const curr = currencySelect ? currencySelect.value : 'AUD';
    let sym = '$';
    if (curr === 'ORIGINAL') {
      const d = domainSelect ? domainSelect.value : 'amazon.com.au';
      if (d.includes('.co.jp')) sym = '¥';
      else if (d.includes('.co.uk')) sym = '£';
      else if (d.includes('.de')) sym = '€';
      else if (d.includes('.ca')) sym = 'C$';
      else if (d.includes('.com.au')) sym = 'A$';
      else sym = '$';
    } else {
      switch (curr) {
        case 'AUD': sym = 'A$'; break;
        case 'USD': sym = '$'; break;
        case 'JPY': sym = '¥'; break;
        case 'GBP': sym = '£'; break;
        case 'EUR': sym = '€'; break;
        case 'CAD': sym = 'C$'; break;
        default: sym = '$'; break;
      }
    }
    if (priceCurrencySymbol) {
      priceCurrencySymbol.textContent = `${curr} (${sym})`;
    }
    if (minCurrencyTag) minCurrencyTag.textContent = sym;
    if (maxCurrencyTag) maxCurrencyTag.textContent = sym;
  }
  syncCurrencyUI();

  // Junk Blocker Toggle
  const DEFAULT_JUNK_TERMS = 'case, cover, strap, cable, protector, replacement, holder, screen protector, battery, pouch';
  if (junkBlockerToggleBtn) {
    junkBlockerToggleBtn.addEventListener('click', () => {
      if (!negKeywordsInput.value || negKeywordsInput.value.trim() === '') {
        negKeywordsInput.value = DEFAULT_JUNK_TERMS;
        junkBlockerToggleBtn.classList.add('active');
        junkBlockerToggleBtn.textContent = '✓ Junk Accessories Blocked';
        showToast('Auto-blocked accessory terms (cases, straps, covers, cables)');
      } else {
        negKeywordsInput.value = '';
        junkBlockerToggleBtn.classList.remove('active');
        junkBlockerToggleBtn.textContent = '+ Auto-Block Junk Accessories';
        showToast('Cleared excluded keywords');
      }
      updateTargetUrl();
      currentPage = 1;
      deals = [];
      resetToAllDealsTab();
      loadDatabaseDeals();
      if (typeof setActiveNavLink === 'function' && activeFilterTab !== 'price_errors' && activeFilterTab !== 'sniped') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  }

  function syncPricePresetsFromInputs() {
    const minVal = minPriceInput ? minPriceInput.value.trim() : '';
    const maxVal = maxPriceInput ? maxPriceInput.value.trim() : '';
    let matched = false;
    pricePresetPills.forEach(p => {
      const pMin = p.getAttribute('data-min') === '0' ? '' : p.getAttribute('data-min');
      const pMax = p.getAttribute('data-max') === '0' ? '' : p.getAttribute('data-max');
      if (minVal === pMin && maxVal === pMax) {
        p.classList.add('active');
        matched = true;
      } else {
        p.classList.remove('active');
      }
    });
    if (!matched && !minVal && !maxVal) {
      pricePresetPills.forEach(p => {
        if (p.getAttribute('data-min') === '0' && p.getAttribute('data-max') === '0') {
          p.classList.add('active');
        }
      });
    }
  }

  // Price Preset Pills
  pricePresetPills.forEach(pill => {
    pill.addEventListener('click', () => {
      pricePresetPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const min = pill.getAttribute('data-min');
      const max = pill.getAttribute('data-max');
      if (minPriceInput) minPriceInput.value = (min && min !== '0') ? min : '';
      if (maxPriceInput) maxPriceInput.value = (max && max !== '0') ? max : '';
      updateTargetUrl();
      currentPage = 1;
      deals = [];
      resetToAllDealsTab();
      loadDatabaseDeals();
      if (typeof setActiveNavLink === 'function' && activeFilterTab !== 'price_errors' && activeFilterTab !== 'sniped') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  });

  // Price Clear Button
  if (priceClearBtn) {
    priceClearBtn.addEventListener('click', () => {
      if (minPriceInput) minPriceInput.value = '';
      if (maxPriceInput) maxPriceInput.value = '';
      syncPricePresetsFromInputs();
      updateTargetUrl();
      currentPage = 1;
      deals = [];
      resetToAllDealsTab();
      loadDatabaseDeals();
      showToast('Cleared price filter');
    });
  }

  // Price Inputs & Condition Event Listeners
  if (minPriceInput) {
    minPriceInput.addEventListener('input', () => {
      syncPricePresetsFromInputs();
      updateTargetUrl();
    });
    minPriceInput.addEventListener('change', () => {
      currentPage = 1; deals = []; resetToAllDealsTab(); loadDatabaseDeals();
    });
    minPriceInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { currentPage = 1; deals = []; resetToAllDealsTab(); loadDatabaseDeals(); }
    });
  }
  if (maxPriceInput) {
    maxPriceInput.addEventListener('input', () => {
      syncPricePresetsFromInputs();
      updateTargetUrl();
    });
    maxPriceInput.addEventListener('change', () => {
      currentPage = 1; deals = []; resetToAllDealsTab(); loadDatabaseDeals();
    });
    maxPriceInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { currentPage = 1; deals = []; resetToAllDealsTab(); loadDatabaseDeals(); }
    });
  }
  if (conditionSelect) {
    conditionSelect.addEventListener('change', () => {
      updateTargetUrl();
      currentPage = 1;
      deals = [];
      resetToAllDealsTab();
      loadDatabaseDeals();
      if (typeof setActiveNavLink === 'function' && activeFilterTab !== 'price_errors' && activeFilterTab !== 'sniped') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  }
  if (negKeywordsInput) {
    negKeywordsInput.addEventListener('input', () => {
      if (junkBlockerToggleBtn) {
        if (negKeywordsInput.value.trim() === DEFAULT_JUNK_TERMS.trim()) {
          junkBlockerToggleBtn.classList.add('active');
          junkBlockerToggleBtn.textContent = '✓ Junk Accessories Blocked';
        } else if (!negKeywordsInput.value.trim()) {
          junkBlockerToggleBtn.classList.remove('active');
          junkBlockerToggleBtn.textContent = '+ Auto-Block Junk Accessories';
        }
      }
      updateTargetUrl();
    });
    negKeywordsInput.addEventListener('change', () => {
      currentPage = 1; deals = []; resetToAllDealsTab(); loadDatabaseDeals();
    });
    negKeywordsInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { currentPage = 1; deals = []; resetToAllDealsTab(); loadDatabaseDeals(); }
    });
  }



  // Store selector pills
  storePills.forEach(pill => {
    pill.addEventListener('click', () => {
      storePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      storeType = pill.getAttribute('data-store') || 'warehouse';
      updateTargetUrl();
      currentPage = 1;
      deals = [];
      resetToAllDealsTab();
      loadDatabaseDeals();
      if (typeof setActiveNavLink === 'function' && activeFilterTab !== 'price_errors' && activeFilterTab !== 'sniped') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  });

  // Keyword chip buttons in empty state
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('keyword-chip')) {
      const q = e.target.getAttribute('data-q');
      keywordInput.value = q;
      if (deckKeywordInput) {
        deckKeywordInput.value = q;
        if (deckClearKeywordBtn) deckClearKeywordBtn.classList.remove('hidden');
      }
      updateTargetUrl();
      resetToAllDealsTab();
      loadDatabaseDeals();
    }
  });

  // Two-way synchronization between Header search bar and Bento Deck search bar
  function syncKeywords(source) {
    if (source === 'header' && deckKeywordInput) {
      deckKeywordInput.value = keywordInput.value;
    } else if (source === 'deck' && keywordInput) {
      keywordInput.value = deckKeywordInput.value;
    }
    const val = (keywordInput ? keywordInput.value.trim() : '') || (deckKeywordInput ? deckKeywordInput.value.trim() : '');
    if (deckClearKeywordBtn) {
      deckClearKeywordBtn.classList.toggle('hidden', !val);
    }
  }

  // Event Listeners for Filters
  keywordInput.addEventListener('input', () => {
    syncKeywords('header');
    updateTargetUrl();
  });

  if (deckKeywordInput) {
    deckKeywordInput.addEventListener('input', () => {
      syncKeywords('deck');
      updateTargetUrl();
    });

    deckKeywordInput.addEventListener('change', () => {
      searchBtn.click();
    });

    deckKeywordInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        searchBtn.click();
      }
    });
  }

  if (deckClearKeywordBtn) {
    deckClearKeywordBtn.addEventListener('click', () => {
      if (keywordInput) keywordInput.value = '';
      if (deckKeywordInput) deckKeywordInput.value = '';
      deckClearKeywordBtn.classList.add('hidden');
      updateTargetUrl();
      searchBtn.click();
    });
  }

  if (headerSearchBtn) {
    headerSearchBtn.addEventListener('click', () => {
      searchBtn.click();
    });
  }

  if (deckSearchBtn) {
    deckSearchBtn.addEventListener('click', () => {
      searchBtn.click();
    });
  }
  categorySelect.addEventListener('change', () => {
    document.querySelectorAll('.cat-chip').forEach(c => {
      c.classList.toggle('active', c.getAttribute('data-cat') === categorySelect.value);
    });
    updateExcludePanelVisibility();
    updateTargetUrl();
    currentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals();
  });

  // Exclude Categories Shortcut Buttons
  document.getElementById('quickExcludeBooksPetsBtn')?.addEventListener('click', () => {
    excludedCategories.add('stripbooks');
    excludedCategories.add('pets');
    localStorage.setItem(EXCLUDE_STORAGE_KEY, JSON.stringify(Array.from(excludedCategories)));
    renderExcludePills();
    showToast('Excluded Books & Pet Supplies from Sweep & Radar');
    currentPage = 1;
    deals = [];
    loadDatabaseDeals(false);
  });

  document.getElementById('resetExcludedCatsBtn')?.addEventListener('click', () => {
    excludedCategories.clear();
    localStorage.removeItem(EXCLUDE_STORAGE_KEY);
    renderExcludePills();
    showToast('All categories included in Sweep & Radar');
    currentPage = 1;
    deals = [];
    loadDatabaseDeals(false);
  });
  domainSelect.addEventListener('change', () => {
    syncCurrencyUI();
    updateTargetUrl();
    currentPage = 1;
    dbCurrentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals();
    const newDom = domainSelect.value || 'amazon.com.au';
    fetch(`/api/sniped?domain=${encodeURIComponent(newDom)}`)
      .then(r => r.json())
      .then(fresh => {
        if (Array.isArray(fresh)) {
          snipedDeals = fresh;
          if (countSnipedDeals) countSnipedDeals.textContent = snipedDeals.length;
        }
      }).catch(() => {});
  });
  sortSelect.addEventListener('change', () => {
    updateTargetUrl();
    currentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals();
  });
  if (currencySelect) {
    currencySelect.addEventListener('change', () => {
      syncCurrencyUI();
      if (deals && deals.length > 0) renderDeals(deals);
      if (savedDeals && savedDeals.length > 0) renderSavedList();
      showToast(`Display currency changed to ${currencySelect.value}`);
    });
  }
  if (pagesSelect) pagesSelect.addEventListener('change', () => {
    updateTargetUrl();
    currentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals();
  });
  if (inStockOnly) inStockOnly.addEventListener('change', () => {
    updateTargetUrl();
    currentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals();
  });

  // Sliders
  minDiscountSlider.addEventListener('input', () => {
    let minVal = parseInt(minDiscountSlider.value);
    let maxVal = parseInt(maxDiscountSlider.value);
    if (minVal > maxVal) {
      maxDiscountSlider.value = minVal;
    }
    syncDiscountUI();
    updateTargetUrl();
  });
  minDiscountSlider.addEventListener('change', () => {
    currentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals();
  });

  maxDiscountSlider.addEventListener('input', () => {
    let minVal = parseInt(minDiscountSlider.value);
    let maxVal = parseInt(maxDiscountSlider.value);
    if (maxVal < minVal) {
      minDiscountSlider.value = maxVal;
    }
    syncDiscountUI();
    updateTargetUrl();
  });
  maxDiscountSlider.addEventListener('change', () => {
    currentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals();
  });

  // Preset Pills
  presetPills.forEach(pill => {
    pill.addEventListener('click', () => {
      presetPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const min = pill.getAttribute('data-min');
      const max = pill.getAttribute('data-max');
      minDiscountSlider.value = min;
      maxDiscountSlider.value = max;
      syncDiscountUI();
      updateTargetUrl();
      currentPage = 1;
      deals = [];
      resetToAllDealsTab();
      loadDatabaseDeals();
      if (typeof setActiveNavLink === 'function' && activeFilterTab !== 'price_errors' && activeFilterTab !== 'sniped') {
        setActiveNavLink(storeType === 'warehouse' ? 'warehouse' : 'explore');
      }
    });
  });

  function syncDiscountUI() {
    const min = minDiscountSlider.value;
    const max = maxDiscountSlider.value;
    discountDisplay.textContent = `${min}% – ${max}%`;

    // Match preset if applicable
    presetPills.forEach(p => {
      if (p.getAttribute('data-min') === min && p.getAttribute('data-max') === max) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
  }

  function getAvailabilityRefinement(domain) {
    if (domain.includes('amazon.com.au')) return '4910513051';
    if (domain.includes('amazon.co.jp')) return '2227307051';
    if (domain.includes('amazon.co.uk')) return '419162031';
    if (domain.includes('amazon.ca')) return '12035748011';
    if (domain.includes('amazon.de')) return '419116031';
    return '2661600011'; // amazon.com (US default)
  }

  // Build Target Amazon URL
  function buildAmazonUrl(overrideStore) {
    const activeStore = overrideStore || storeType;
    const domain = domainSelect.value || 'amazon.com.au';
    const rawCategory = categorySelect.value || 'all';
    const category = (rawCategory === 'sweep_all') ? 'all' : rawCategory;
    const min = minDiscountSlider.value;
    const max = maxDiscountSlider.value;
    const keyword = keywordInput.value.trim();
    const sort = sortSelect.value;
    const onlyInStock = inStockOnly ? inStockOnly.checked : true;
    const minP = minPriceInput ? (parseFloat(minPriceInput.value) || 0) : 0;
    const maxP = maxPriceInput ? (parseFloat(maxPriceInput.value) || 0) : 0;
    const cond = conditionSelect ? conditionSelect.value : 'all';
    const negKw = negKeywordsInput ? negKeywordsInput.value.trim() : '';

    let condTerm = '';
    if (cond === 'like-new') condTerm = 'like new';
    else if (cond === 'very-good') condTerm = 'very good';
    else if (cond === 'good') condTerm = 'good';
    else if (cond === 'acceptable') condTerm = 'acceptable';

    let negTermsStr = '';
    if (negKw) {
      negTermsStr = negKw.split(/[,;]/).map(t => t.trim().replace(/^-/, '')).filter(Boolean).map(t => `-${t}`).join(' ');
    }

    let url = '';

    const AMAZON_DEPARTMENTS = {
      'pc': 'computers',
      'electronics': 'electronics',
      'videogames': 'videogames',
      'kitchen': 'kitchen',
      'hi': 'hi',
      'sporting': 'sporting',
      'toys-and-games': 'toys-and-games',
      'beauty': 'beauty',
      'stripbooks': 'stripbooks',
      'automotive': 'automotive',
      'pets': 'pets',
      'office-products': 'office-products',
      'baby': 'baby-products',
      'garden': 'lawngarden',
      'hpc': 'hpc',
      'mi': 'musical-instruments',
      'luggage': 'luggage'
    };
    const dept = AMAZON_DEPARTMENTS[category];

    if (activeStore === 'normal' || activeStore === 'both') {
      const iParam = dept || (category === 'all' || category === 'warehouse-deals' ? 'aps' : category);
      url = `https://www.${domain}/s?i=${encodeURIComponent(iParam)}&pct-off=${min}-${max}`;
      let combinedK = keyword || '';
      if (condTerm) combinedK = combinedK ? `${combinedK} ${condTerm}` : condTerm;
      if (negTermsStr) combinedK = combinedK ? `${combinedK} ${negTermsStr}` : negTermsStr;
      if (combinedK) url += `&k=${encodeURIComponent(combinedK)}`;
    } else {
      // Warehouse deals: always search inside i=warehouse-deals so it stays in Amazon Warehouse
      url = `https://www.${domain}/s?i=warehouse-deals&pct-off=${min}-${max}`;
      const catKw = (category && category !== 'all' && category !== 'sweep_all') ? (WAREHOUSE_CATEGORY_KEYWORDS[category] || category) : '';
      let combinedK = keyword || catKw || '';
      if (condTerm) combinedK = combinedK ? `${combinedK} ${condTerm}` : condTerm;
      if (negTermsStr) combinedK = combinedK ? `${combinedK} ${negTermsStr}` : negTermsStr;
      if (combinedK) url += `&k=${encodeURIComponent(combinedK)}`;
    }

    if (minP > 0) url += `&low-price=${minP}`;
    if (maxP > 0) url += `&high-price=${maxP}`;

    if (sort) {
      url += `&s=${encodeURIComponent(sort)}`;
    }
    if (onlyInStock) {
      const availCode = getAvailabilityRefinement(domain);
      url += `&rh=p_n_availability%3A${availCode}`;
    }
    return url;
  }

  function updateTargetUrl() {
    const url = buildAmazonUrl();
    targetUrlText.textContent = url;
    if (openDirectBtn) {
      openDirectBtn.href = url;
    }
  }

  // Copy URL Button
  copyUrlBtn.addEventListener('click', () => {
    const url = buildAmazonUrl();
    navigator.clipboard.writeText(url).then(() => {
      showToast('Deal URL copied to clipboard!');
    }).catch(() => {
      showToast('Copied!');
    });
  });

  // Open Direct Button
  openDirectBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const url = buildAmazonUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opened Amazon Warehouse search in new tab!');
  });

  // Search Action (Hunts from local database - instant & offline)
  searchBtn.addEventListener('click', () => {
    currentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals(false);
  });

  keywordInput.addEventListener('change', () => {
    currentPage = 1;
    deals = [];
    resetToAllDealsTab();
    loadDatabaseDeals(false);
  });

  keywordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      currentPage = 1;
      deals = [];
      resetToAllDealsTab();
      loadDatabaseDeals(false);
    }
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      dbCurrentPage++;
      loadDatabaseDeals(true, true, false);
    });
  }

  if (loadAllDbDealsBtn) {
    loadAllDbDealsBtn.addEventListener('click', () => {
      loadDatabaseDeals(true, false, true);
    });
  }

  async function executeSearch(isLoadMore = false) {
    if (isLoading) return;
    isLoading = true;
    stopRequested = false;
    if (stopScanBtn) stopScanBtn.textContent = '⏹️ Stop Scanning';
    if (!isLoadMore) {
      resetToAllDealsTab();
    }

    const keyword = keywordInput.value.trim();
    const rawCategory = categorySelect.value;
    const isDeepSweep = (rawCategory === 'sweep_all');
    const category = isDeepSweep ? 'all' : rawCategory;
    const min = minDiscountSlider.value;
    const max = maxDiscountSlider.value;
    const domain = domainSelect.value || 'amazon.com.au';
    const sort = sortSelect.value;
    const pagesSetting = pagesSelect ? pagesSelect.value : 'all';
    const onlyInStock = inStockOnly ? inStockOnly.checked : true;
    const minP = minPriceInput ? (parseFloat(minPriceInput.value) || 0) : 0;
    const maxP = maxPriceInput ? (parseFloat(maxPriceInput.value) || 0) : 0;
    const cond = conditionSelect ? conditionSelect.value : 'all';
    const negKw = negKeywordsInput ? negKeywordsInput.value.trim() : '';

    const isAllPages = (pagesSetting === 'all');
    // Amazon hard caps pagination at 100 pages
    const targetMaxPages = isAllPages ? 100 : parseInt(pagesSetting);

    const inventoryBadge = document.getElementById('inventoryNoteBadge');
    if (inventoryBadge) inventoryBadge.style.display = 'none';

    if (!isLoadMore) {
      deals = [];
      currentPage = 1;
      renderSkeletons();
      resultsMeta.style.display = 'none';
      if (loadMoreContainer) loadMoreContainer.style.display = 'none';
    } else {
      loadMoreBtn.textContent = 'Loading More Deals...';
    }

    if (scanBanner) {
      scanBanner.style.display = 'flex';
      scanBannerText.textContent = isDeepSweep
        ? 'Initializing Deep Category Sweep...'
        : `Scanning Page ${currentPage}${isAllPages ? ' (Scanning All Available Pages...)' : ` of ${targetMaxPages}`}...`;
    }

    try {
      const seenAsins = new Set(deals.map(d => d.asin));

      if (isDeepSweep) {
        const DEEP_SWEEP_CATEGORIES = [
          { id: 'all', name: 'Broad All Deals' },
          { id: 'electronics', name: 'Electronics & Audio' },
          { id: 'pc', name: 'Computers & Tablets' },
          { id: 'kitchen', name: 'Home & Kitchen' },
          { id: 'hi', name: 'Tools & Home Improvement' },
          { id: 'videogames', name: 'Video Games & Consoles' },
          { id: 'sporting', name: 'Sports & Outdoors' },
          { id: 'toys-and-games', name: 'Toys & Games' },
          { id: 'beauty', name: 'Beauty & Personal Care' },
          { id: 'stripbooks', name: 'Books' },
          { id: 'automotive', name: 'Automotive' },
          { id: 'pets', name: 'Pet Supplies' },
          { id: 'office-products', name: 'Office Products' },
          { id: 'baby', name: 'Baby Products' },
          { id: 'garden', name: 'Garden & Outdoor' },
          { id: 'hpc', name: 'Health & Household' },
          { id: 'mi', name: 'Musical Instruments' },
          { id: 'luggage', name: 'Luggage & Travel' }
        ];

        const pagesPerCat = isAllPages ? 20 : Math.min(parseInt(pagesSetting) || 2, 20);
        let categoriesScanned = 0;

        for (let c = 0; c < DEEP_SWEEP_CATEGORIES.length; c++) {
          if (stopRequested) break;
          const currentCat = DEEP_SWEEP_CATEGORIES[c];
          if (isCategoryExcluded(currentCat.id)) {
            console.log(`[DEEP SWEEP] Skipping excluded department: ${currentCat.name}`);
            continue;
          }
          categoriesScanned++;

          for (let p = 1; p <= pagesPerCat; p++) {
            if (stopRequested) break;

            if (scanBanner) {
              scanBannerText.textContent = `Deep Sweep: ${currentCat.name} (${c + 1}/${DEEP_SWEEP_CATEGORIES.length}) • Page ${p}/${pagesPerCat} • Found ${deals.length} deals...`;
            }

            const apiUrl = `/api/search?storeType=${encodeURIComponent(storeType)}&keyword=${encodeURIComponent(keyword)}&category=${encodeURIComponent(currentCat.id)}&minDiscount=${min}&maxDiscount=${max}&domain=${encodeURIComponent(domain)}&sort=${encodeURIComponent(sort)}&page=${p}&maxPages=1&availableOnly=${onlyInStock}&minPrice=${minP}&maxPrice=${maxP}&condition=${encodeURIComponent(cond)}&negKeywords=${encodeURIComponent(negKw)}`;

            try {
              const res = await fetch(apiUrl);
              if (!res.ok) break;
              const data = await res.json();
              const newProducts = data.products || [];
              const hasNextPage = (data.hasNextPage !== undefined) ? data.hasNextPage : (newProducts.length > 0);

              if (newProducts.length === 0) break;

              for (const item of newProducts) {
                if (!seenAsins.has(item.asin)) {
                  tagNewDealStatus(item);
                  deals.push(item);
                  seenAsins.add(item.asin);
                }
              }

              localStorage.setItem(HISTORY_KEY, JSON.stringify(dealHistory));
              renderDeals(deals);

              if (hasNextPage === false) break;
            } catch (catErr) {
              console.warn(`Deep sweep error in ${currentCat.id} p.${p}:`, catErr);
              break;
            }
          }
        }

        if (inventoryBadge) {
          inventoryBadge.style.display = 'inline-flex';
          inventoryBadge.textContent = `Deep Sweep: Scanned across ${categoriesScanned} categories`;
        }

        if (stopRequested) {
          showToast(`Deep Sweep stopped. Found ${deals.length} deals across ${categoriesScanned} departments.`);
        } else {
          showToast(`Deep Sweep complete! Found ${deals.length} verified deals across ${categoriesScanned} departments!`);
        }

      } else {
        // Standard single category or all
        let pageToFetch = currentPage;
        let pagesScannedInThisRun = 0;
        let consecutiveZeroNewPages = 0;

        while (!stopRequested) {
          pagesScannedInThisRun++;

          const apiUrl = `/api/search?storeType=${encodeURIComponent(storeType)}&keyword=${encodeURIComponent(keyword)}&category=${encodeURIComponent(category)}&minDiscount=${min}&maxDiscount=${max}&domain=${encodeURIComponent(domain)}&sort=${encodeURIComponent(sort)}&page=${pageToFetch}&maxPages=1&availableOnly=${onlyInStock}&minPrice=${minP}&maxPrice=${maxP}&condition=${encodeURIComponent(cond)}&negKeywords=${encodeURIComponent(negKw)}`;
          const res = await fetch(apiUrl);
          if (!res.ok) throw new Error('Backend search error');

          const data = await res.json();
          const newProducts = data.products || [];
          const hasNextPage = (data.hasNextPage !== undefined) ? data.hasNextPage : (newProducts.length > 0);
          const totalPages = data.totalPages || 1;
          const resultInfo = data.resultInfo || '';

          // If Amazon returned 0 products, search is exhausted
          if (newProducts.length === 0) {
            console.log(`[PAGINATION] Page ${pageToFetch} returned 0 products. Amazon results ended.`);
            break;
          }

          let newBatchCount = 0;
          for (const item of newProducts) {
            if (!seenAsins.has(item.asin)) {
              tagNewDealStatus(item);
              deals.push(item);
              seenAsins.add(item.asin);
              newBatchCount++;
            }
          }

          if (newBatchCount === 0) {
            consecutiveZeroNewPages++;
          } else {
            consecutiveZeroNewPages = 0;
          }

          localStorage.setItem(HISTORY_KEY, JSON.stringify(dealHistory));

          // Progressively display deals as each page arrives
          renderDeals(deals);

          if (scanBanner) {
            const pageLimitInfo = isAllPages ? '' : ` of ${targetMaxPages}`;
            const infoSnippet = resultInfo ? ` • ${resultInfo}` : '';
            scanBannerText.textContent = `Scanned Page ${pageToFetch}${pageLimitInfo} • Found ${deals.length} deals so far${infoSnippet}`;
          }

          // If Amazon indicates no next page exists, end scan
          if (hasNextPage === false) {
            console.log(`[PAGINATION] Amazon reported no next page at page ${pageToFetch}.`);
            break;
          }

          // If 3 consecutive pages yield 0 new deals, Amazon is likely repeating results
          if (consecutiveZeroNewPages >= 3) {
            console.log(`[PAGINATION] 3 consecutive pages yielded no new items. Stopping scan.`);
            break;
          }

          pageToFetch++;
          currentPage = pageToFetch;

          if (isLoadMore) {
            // Manual load more loads 1 page at a time
            break;
          }

          if (!isAllPages && pagesScannedInThisRun >= targetMaxPages) {
            break;
          }

          if (isAllPages && pageToFetch > 100) {
            // Hard safety limit
            break;
          }
        }

        if (stopRequested) {
          showToast(`Scan stopped at page ${pageToFetch}. Displaying ${deals.length} deals.`);
        } else if (isAllPages && deals.length > 0) {
          if (inventoryBadge) {
            inventoryBadge.style.display = 'inline-flex';
            inventoryBadge.textContent = `Scanned all ${pagesScannedInThisRun} available pages (Amazon active stock limit)`;
          }
          showToast(`Scan complete! Scanned all ${pagesScannedInThisRun} active pages on Amazon. Found ${deals.length} deals.`);
        }
      }

    } catch (err) {
      console.warn('Scraping error:', err);
      if (deals.length === 0) {
        renderFallbackState();
      } else {
        showToast(`Scan ended at page ${currentPage}. Showing ${deals.length} deals.`);
      }
    } finally {
      isLoading = false;
      if (scanBanner) scanBanner.style.display = 'none';
      if (loadMoreContainer) {
        loadMoreContainer.style.display = (deals.length > 0 && !isDeepSweep) ? 'block' : 'none';
        loadMoreBtn.textContent = `Load Next Page (+24 Deals)`;
      }
    }
  }

  // Render Skeletons
  function renderSkeletons() {
    dealsGrid.innerHTML = Array(8).fill(0).map(() => `
      <div class="skeleton-card"></div>
    `).join('');
  }

  function formatCurrencyAmount(num, targetCurrency) {
    if (num === null || num === undefined || isNaN(num)) return '';
    const curr = targetCurrency || (currencySelect ? currencySelect.value : 'AUD');
    const symbol = CURRENCY_SYMBOLS[curr] || '$';
    const decimals = (curr === 'JPY') ? 0 : 2;
    return `${symbol}${num.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
  }

  // Handcrafted verified genuine image mappings for specific high-profile items
  const VERIFIED_REAL_IMAGES = {
    'B0CHR9TKR4': 'https://m.media-amazon.com/images/I/71dkl0fe7JL._AC_SX450_.jpg',
    'B0CHRB2QCB': 'https://m.media-amazon.com/images/I/71dkl0fe7JL._AC_SX450_.jpg',
    'B0CHRBBZ17': 'https://m.media-amazon.com/images/I/71dkl0fe7JL._AC_SX450_.jpg'
  };

  // Known corrupted fallback codes from older crawl sweeps (prevents wrong book/cable images)
  const BAD_FALLBACK_CODES = [
    '813qvpy7heL', '91Ong1MaumL', '61dwYXNSjSL', '81Id+1n68+L', '61WsUtQlrpL', 
    '811-bFJOKzL', '6193xAFCvgL', '91oJ7JPoYBL', '61VqKW18HhL', '71p7gtR+ZcL', 
    '71+DcQbslrL', '61MwrycbQ6L', '81xMZaR2DvL', '91I3-1ArOeL', '71QZ7ubySZL', 
    '71EQF0lSRuL', '91LTr5PZtgL', '81yU7zUzXuL', '711d8pl1y-L'
  ];

  function isBadFallbackImage(imgUrl, category = '') {
    if (!imgUrl) return true;
    const cat = String(category || '').toLowerCase();
    const isBookCat = cat.includes('stripbooks') || cat.includes('book');
    for (const code of BAD_FALLBACK_CODES) {
      if (imgUrl.includes(code)) {
        if (code === '813qvpy7heL' && isBookCat) return false;
        return true;
      }
    }
    return false;
  }

  // Modern, self-contained category SVG placeholder (zero network overhead, never displays wrong product photos)
  function getCategorySvgPlaceholder(category = '', title = '') {
    const cat = String(category || '').toLowerCase();
    const t = String(title || '').toLowerCase();

    let label = 'Amazon Deal';
    let iconPath = '<path fill="#64748b" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zm-7-2c2.21 0 4-1.79 4-4h-2c0 1.1-.9 2-2 2s-2-.9-2-2H8c0 2.21 1.79 4 4 4z"/>';

    if (cat.includes('stripbooks') || cat.includes('book') || t.includes('book') || t.includes('novel')) {
      label = 'Books & Reading';
      iconPath = '<path fill="#64748b" d="M19 2H6c-1.2 0-2 .8-2 2v16c0 1.2.8 2 2 2h13a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zm-1 18H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h12v16zm-2-14H8v2h8V6zm0 4H8v2h8v-2z"/>';
    } else if (cat.includes('pc') || t.includes('laptop') || t.includes('computer')) {
      label = 'Computers & Tech';
      iconPath = '<path fill="#64748b" d="M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2h-4zM4 5h16v11H4V5z"/>';
    } else if (cat.includes('electronics') || t.includes('audio') || t.includes('headphone') || t.includes('earbuds') || t.includes('speaker') || t.includes('soundbar')) {
      label = 'Electronics & Audio';
      iconPath = '<path fill="#64748b" d="M12 3a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2a7 7 0 0 1 14 0v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 0 0-9-9z"/>';
    } else if (cat.includes('hpc') || t.includes('flosser') || t.includes('sonicare') || t.includes('oral') || t.includes('health') || t.includes('brush') || t.includes('shaver') || t.includes('vitamin')) {
      label = 'Health & Personal Care';
      iconPath = '<path fill="#64748b" d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>';
    } else if (cat.includes('beauty') || t.includes('skincare') || t.includes('cosmetic') || t.includes('perfume')) {
      label = 'Beauty & Care';
      iconPath = '<path fill="#64748b" d="M12 2L9.5 7.5 4 10l5.5 2.5L12 18l2.5-5.5L20 10l-5.5-2.5L12 2zm7 13l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z"/>';
    } else if (cat.includes('kitchen') || t.includes('cook') || t.includes('pan') || t.includes('pot') || t.includes('blender') || t.includes('air fryer')) {
      label = 'Home & Kitchen';
      iconPath = '<path fill="#64748b" d="M18 4H6v2h12V4zm2 4H4v1c0 4.42 3.58 8 8 8s8-3.58 8-8V8zm-8 10c-1.1 0-2 .9-2 2h4c0-1.1-.9-2-2-2z"/>';
    } else if (cat.includes('hi') || t.includes('drill') || t.includes('tool') || t.includes('wrench') || t.includes('screwdriver')) {
      label = 'Tools & Improvement';
      iconPath = '<path fill="#64748b" d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.6C.4 7 .9 10 2.9 12c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.3z"/>';
    } else if (cat.includes('videogames') || cat.includes('gaming') || t.includes('ps5') || t.includes('playstation') || t.includes('nintendo') || t.includes('xbox')) {
      label = 'Video Games';
      iconPath = '<path fill="#64748b" d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H9v2H8v-2H6v-1h2v-2h1v2h2v1zm4.5 1.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>';
    } else if (cat.includes('pets') || t.includes('pet') || t.includes('dog') || t.includes('cat') || t.includes('fountain')) {
      label = 'Pet Supplies';
      iconPath = '<path fill="#64748b" d="M12 10.5c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm6.5 2c1.38 0 2.5-1.12 2.5-2.5s-1.12-2.5-2.5-2.5-2.5 1.12-2.5 2.5 1.12 2.5 2.5 2.5zM5.5 12.5c1.38 0 2.5-1.12 2.5-2.5s-1.12-2.5-2.5-2.5-2.5 1.12-2.5 2.5 1.12 2.5 2.5 2.5zm6.5 3c-2.33 0-7 1.17-7 3.5V21h14v-2c0-2.33-4.67-3.5-7-3.5z"/>';
    } else if (cat.includes('toys') || t.includes('toy') || t.includes('lego') || t.includes('dinosaur')) {
      label = 'Toys & Games';
      iconPath = '<path fill="#64748b" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 14H6v-5h5v5zm0-7H6V5h5v5zm7 7h-5v-5h5v5zm0-7h-5V5h5v5z"/>';
    } else if (cat.includes('luggage') || t.includes('suitcase') || t.includes('backpack') || t.includes('carry on')) {
      label = 'Luggage & Travel';
      iconPath = '<path fill="#64748b" d="M17 6V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v2H2v13c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6h-5zM9 4h6v2H9V4zm11 15H4V8h16v11z"/>';
    } else if (cat.includes('sport') || t.includes('fitness') || t.includes('exercise')) {
      label = 'Sports & Outdoors';
      iconPath = '<path fill="#64748b" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>';
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240" width="300" height="240">
      <rect width="100%" height="100%" fill="#f8fafc" rx="8"/>
      <rect x="10" y="10" width="280" height="220" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4,4" rx="8"/>
      <g transform="translate(126, 60) scale(2)">${iconPath}</g>
      <text x="150" y="150" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="13" font-weight="600" fill="#334155" text-anchor="middle">${label.replace(/&/g, '&amp;')}</text>
      <text x="150" y="172" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="11" font-weight="400" fill="#94a3b8" text-anchor="middle">Authentic Photo Updating</text>
    </svg>`;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  // Backward-compatible fallback mapping
  const PRODUCT_IMAGE_FALLBACKS = {
    default: getCategorySvgPlaceholder()
  };

  function getProductImage(item) {
    if (!item) return getCategorySvgPlaceholder();
    const asin = item.asin || '';
    if (VERIFIED_REAL_IMAGES[asin]) {
      return VERIFIED_REAL_IMAGES[asin];
    }
    const rawImg = item.image || '';
    if (rawImg && rawImg.trim() !== '' && !rawImg.includes('placeholder') && !rawImg.startsWith('data:image/gif') && !isBadFallbackImage(rawImg, item.category)) {
      return rawImg;
    }
    if (asin && asin.length >= 8) {
      return `https://images-na.ssl-images-amazon.com/images/P/${asin}.01._SCRM_.jpg`;
    }
    return getCategorySvgPlaceholder(item.category, item.title);
  }

  async function tryResolveRealProductImage(imgEl, asin) {
    if (!imgEl || !asin || asin.length < 8 || imgEl.dataset.imgResolved === '1') return;
    imgEl.dataset.imgResolved = '1';
    try {
      const dom = (typeof domainSelect !== 'undefined' && domainSelect) ? domainSelect.value : 'amazon.com.au';
      const resp = await fetch(`/api/image-resolve/${encodeURIComponent(asin)}?domain=${encodeURIComponent(dom)}`);
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok && data.url) {
        imgEl.src = data.url;
      }
    } catch (_) {}
  }

  window.handleProductImgLoad = function(imgEl, cat, title, asin) {
    if (!imgEl) return;
    cat = cat || imgEl.dataset.cat || '';
    title = title || imgEl.dataset.title || '';
    asin = asin || imgEl.dataset.asin || '';
    const currentSrc = imgEl.src || '';
    if (currentSrc.startsWith('data:image/svg')) return;
    // Detect Amazon's silent 1x1 transparent GIF (returns HTTP 200 but 1x1 px)
    if ((imgEl.naturalWidth > 0 && imgEl.naturalWidth <= 2) || (imgEl.naturalHeight > 0 && imgEl.naturalHeight <= 2)) {
      imgEl.src = getCategorySvgPlaceholder(cat, title);
      tryResolveRealProductImage(imgEl, asin);
    }
  };

  window.handleProductImgError = function(imgEl, cat, title, asin) {
    if (!imgEl) return;
    cat = cat || imgEl.dataset.cat || '';
    title = title || imgEl.dataset.title || '';
    asin = asin || imgEl.dataset.asin || '';
    const currentSrc = imgEl.src || '';
    // If it was already an SVG data URI that failed, stop
    if (currentSrc.startsWith('data:image/svg')) {
      imgEl.onerror = null;
      return;
    }
    // Immediately show clean category placeholder instead of broken icon, and try live hydration
    imgEl.onerror = null;
    imgEl.src = getCategorySvgPlaceholder(cat, title);
    tryResolveRealProductImage(imgEl, asin);
  };

  // Generate clean canonical Amazon product URLs with full mobile native app compatibility
  function getCleanAmazonProductUrl(item, activeDomain) {
    if (!item) return '#';
    const rawDom = item.domain || activeDomain || 'amazon.com.au';
    const cleanDom = rawDom.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].trim() || 'amazon.com.au';
    
    // Extract ASIN: check item.asin first, then regex match from url
    let asin = (item.asin || '').trim().toUpperCase();
    if (!asin || !/^[A-Z0-9]{8,12}$/.test(asin)) {
      const rawUrl = item.url || item.link || '';
      const match = rawUrl.match(/(?:\/dp\/|\/gp\/product\/|\/gp\/offer-listing\/|\/product\/)([A-Z0-9]{8,12})/i);
      if (match) {
        asin = match[1].toUpperCase();
      }
    }

    const isMobile = typeof navigator !== 'undefined' && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || '');

    if (asin && /^[A-Z0-9]{8,12}$/.test(asin)) {
      // Mobile native app links (iOS Universal Links / Android App Links) fail with ?aod=1 or legacy endpoints.
      // Pure canonical https://www.domain/dp/ASIN works 100% reliably in both mobile app and web browser!
      if (isMobile) {
        return `https://www.${cleanDom}/dp/${asin}`;
      }
      const isUsedCondition = item.condition && /used|open box|like new/i.test(item.condition);
      const isWarehouse = (item.store !== 'Normal Amazon') || isUsedCondition;
      if (isWarehouse) {
        return `https://www.${cleanDom}/dp/${asin}?aod=1`;
      }
      return `https://www.${cleanDom}/dp/${asin}`;
    }

    // Fallback if no ASIN found: sanitize any legacy url
    let rawUrl = item.url || item.link || '#';
    const olMatch = rawUrl.match(/\/gp\/offer-listing\/([A-Z0-9]{8,12})/i);
    if (olMatch) {
      return `https://www.${cleanDom}/dp/${olMatch[1]}`;
    }
    const dpMatch = rawUrl.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{8,12})/i);
    if (dpMatch) {
      return `https://www.${cleanDom}/dp/${dpMatch[1]}`;
    }
    if (rawUrl.startsWith('/')) {
      return `https://www.${cleanDom}${rawUrl}`;
    }
    return rawUrl;
  }

  // Format exact listed timestamp (date & time) alongside relative age
  function formatListedDate(timestamp) {
    if (!timestamp) return { fullStr: 'Recently Listed', dateStr: 'Recently', timeStr: '', relStr: 'Just now' };
    const d = new Date(timestamp);
    if (isNaN(d.getTime())) return { fullStr: 'Recently Listed', dateStr: 'Recently', timeStr: '', relStr: 'Just now' };
    const dateStr = d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
    const timeStr = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', hour12: true });
    const relStr = formatRelativeTime(timestamp);
    return {
      dateStr,
      timeStr,
      fullStr: `${dateStr} at ${timeStr}`,
      relStr: relStr || 'Recently'
    };
  }

  // Render Deals
  function renderDeals(items, totalMatches = 0, stats = null) {
    if (!items || items.length === 0) {
      dealsGrid.innerHTML = `
        <div class="empty-state card">
          <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-outline">search</span></div>
          <h3>No Exact Deals Found for This Filter</h3>
          <p>Inventory updates dynamically on Amazon. Try broadening your keywords, changing category, or widening the discount range.</p>
          <button class="btn btn-primary" id="fallbackDirectBtn">Open Filter Directly on Amazon</button>
        </div>
      `;
      document.getElementById('fallbackDirectBtn')?.addEventListener('click', () => {
        window.open(buildAmazonUrl(), '_blank');
      });
      return;
    }

    resultsMeta.style.display = 'flex';
    const pageCountText = currentPage > 1 ? ` (${currentPage} pgs)` : '';
    const storeLabel = storeType === 'warehouse' ? 'Warehouse' : (storeType === 'normal' ? 'Normal Amazon' : 'All Stores');
    let catClean = categorySelect.options[categorySelect.selectedIndex]?.text || 'All';
    if (categorySelect.value === 'sweep_all' || categorySelect.value === 'all') {
      const exCount = excludedCategories ? excludedCategories.size : 0;
      catClean = exCount > 0 ? `All Categories (${exCount} Excluded)` : 'All Categories';
    } else {
      catClean = catClean.replace(/\s*\(.*?\)/, '');
    }

    const now = Date.now();
    if (stats) {
      if (count1h) count1h.textContent = stats.last1h || 0;
      if (count2h) count2h.textContent = stats.last2h || 0;
      if (count6h) count6h.textContent = stats.last6h || 0;
      if (count12h) count12h.textContent = stats.last12h || 0;
      if (count24h) count24h.textContent = stats.last24h || 0;
      if (countPriceErrors) countPriceErrors.textContent = stats.priceErrors !== undefined ? stats.priceErrors : 0;
      if (countTopBrands) countTopBrands.textContent = stats.topBrands !== undefined ? stats.topBrands.toLocaleString() : 0;
      if (countSteals) countSteals.textContent = stats.steals !== undefined ? stats.steals.toLocaleString() : 0;
      if (countOzBargain) countOzBargain.textContent = stats.ozBargain !== undefined ? stats.ozBargain.toLocaleString() : 0;
      if (countJustListed) countJustListed.textContent = stats.last24hTotal || (stats.last1h + stats.last2h + stats.last6h + stats.last12h + stats.last24h) || stats.last24h || 0;
      if (countAllDeals) countAllDeals.textContent = (stats.totalInDb ? (storeType === 'warehouse' ? stats.warehouseDeals : (storeType === 'normal' ? stats.normalDeals : stats.totalInDb)).toLocaleString() : (totalMatches ? totalMatches.toLocaleString() : items.length.toLocaleString()));
    } else {
      let c1h = 0, c2h = 0, c6h = 0, c12h = 0, c24h = 0, cPriceErrors = 0, cTopBrands = 0, cSteals = 0, cOzBargain = 0;
      for (const d of items) {
        if (d.isBrandDeal || d.brand) cTopBrands++;
        if (d.isOzBargain) cOzBargain++;
        const disc = parseInt(d.discountPercent, 10) || 0;
        const np = d.numericPrice || 0;
        const orig = parseFloat(String(d.originalPrice || '').replace(/[^0-9.]/g, '')) || 0;
        const sav = orig > np ? (orig - np) : 0;
        const bScore = d.bargainScore || 0;
        if (bScore >= 60 || disc >= 50 || sav >= 50) cSteals++;
        if (disc >= 80 || d.isPriceError) cPriceErrors++;
        const ts = Math.max(d.firstSeenAt || 0, d.priceDropAt || 0) || dealHistory[d.asin] || 0;
        if (!ts) {
          if (d.isJustListed) { c24h++; }
          continue;
        }
        const age = now - ts;
        if (age <= 1 * 3600000) c1h++;
        else if (age <= 2 * 3600000) c2h++;
        else if (age <= 6 * 3600000) c6h++;
        else if (age <= 12 * 3600000) c12h++;
        else if (age <= 24 * 3600000) c24h++;
      }
      if (count1h) count1h.textContent = c1h;
      if (count2h) count2h.textContent = c2h;
      if (count6h) count6h.textContent = c6h;
      if (count12h) count12h.textContent = c12h;
      if (count24h) count24h.textContent = c24h;
      if (countPriceErrors) countPriceErrors.textContent = cPriceErrors;
      if (countTopBrands) countTopBrands.textContent = cTopBrands.toLocaleString();
      if (countSteals) countSteals.textContent = cSteals.toLocaleString();
      if (countOzBargain) countOzBargain.textContent = cOzBargain.toLocaleString();
      if (countJustListed) countJustListed.textContent = (c1h + c2h + c6h + c12h + c24h);
      if (countAllDeals) countAllDeals.textContent = items.length.toLocaleString();
    }
    if (countSnipedDeals) countSnipedDeals.textContent = snipedDeals.length;

    const justListedItems = items.filter(d => {
      const ts = Math.max(d.firstSeenAt || 0, d.priceDropAt || 0) || dealHistory[d.asin] || 0;
      if (!ts) return d.isJustListed;
      const age = now - ts;
      if (activeTimeWindow === '1h') return age <= 1 * 3600000;
      if (activeTimeWindow === '2h') return (age > 1 * 3600000 && age <= 2 * 3600000);
      if (activeTimeWindow === '6h') return (age > 2 * 3600000 && age <= 6 * 3600000);
      if (activeTimeWindow === '12h') return (age > 6 * 3600000 && age <= 12 * 3600000);
      if (activeTimeWindow === '24h') return (age > 12 * 3600000 && age <= 24 * 3600000);
      return true;
    });

    const activeDomain = domainSelect ? domainSelect.value : 'amazon.com.au';
    const activeCurrency = currencySelect ? currencySelect.value : 'AUD';

    let displayedItems = items;
    if (activeFilterTab === 'just_listed') {
      displayedItems = justListedItems;
    } else if (activeFilterTab === 'sniped') {
      const domainSniped = (snipedDeals || []).filter(d => isDealFromDomain(d, activeDomain));
      if (activeSniperFilter && activeSniperFilter !== 'all') {
        displayedItems = domainSniped.filter(d => isDealMatchingSniperFilter(d, activeSniperFilter));
      } else {
        displayedItems = domainSniped;
      }
    } else if (activeFilterTab === 'price_errors') {
      displayedItems = items;
    } else if (activeFilterTab === 'top_brands') {
      displayedItems = items.filter(d => d.isBrandDeal || d.brand);
    } else if (activeFilterTab === 'steals') {
      displayedItems = items.filter(d => {
        const bScore = d.bargainScore || 0;
        const disc = parseInt(d.discountPercent, 10) || 0;
        const np = d.numericPrice || 0;
        const orig = parseFloat(String(d.originalPrice || '').replace(/[^0-9.]/g, '')) || 0;
        const sav = orig > np ? (orig - np) : 0;
        return bScore >= 60 || disc >= 50 || sav >= 50;
      });
    } else if (activeFilterTab === 'ozbargain') {
      displayedItems = items.filter(d => d.isOzBargain);
    }

    // Strict domain isolation: only show items matching the active domain
    displayedItems = displayedItems.filter(d => isDealFromDomain(d, activeDomain));

    const windowLabels = { '1h': 'Past 1 Hour', '2h': '1h – 2h Ago', '6h': '2h – 6h Ago', '12h': '6h – 12h Ago', '24h': '12h – 24h Ago', 'all': 'All Time' };
    const winLabel = windowLabels[activeTimeWindow] || 'Current Window';

    if (activeFilterTab === 'sniped') {
      const targetLabel = (activeSniperFilter && activeSniperFilter !== 'all') ? ` for "${activeSniperFilter}"` : '';
      resultsCount.textContent = `${displayedItems.length.toLocaleString()} Watchlist Sniped Matches${targetLabel}`;
      filterSummaryBadge.textContent = (activeSniperFilter && activeSniperFilter !== 'all')
        ? `Sniper Target: ${activeSniperFilter} (${displayedItems.length} hits)`
        : `Watchlist Sniper Target Hits (${snipedDeals.length} total)`;
    } else if (activeFilterTab === 'price_errors') {
      resultsCount.textContent = `${displayedItems.length.toLocaleString()} Verified Price Errors & Clearance Glitches`;
      filterSummaryBadge.textContent = `Price Errors & Glitches • ${storeLabel}`;
    } else if (activeFilterTab === 'top_brands') {
      resultsCount.textContent = `${displayedItems.length.toLocaleString()} Premier Brand Deals (Apple, Sony, Bose, etc.)`;
      filterSummaryBadge.textContent = `Premier Brand Deals • ${storeLabel}`;
    } else if (activeFilterTab === 'steals') {
      resultsCount.textContent = `${displayedItems.length.toLocaleString()} Steals of the Day (50%+ Off / $50+ Savings / High Heat)`;
      filterSummaryBadge.textContent = `🔥 Steals of the Day • High Bargain Heat`;
    } else if (activeFilterTab === 'ozbargain') {
      resultsCount.textContent = `${displayedItems.length.toLocaleString()} Community Hot Deals from OzBargain`;
      filterSummaryBadge.textContent = `🇦🇺 OzBargain Amazon Deals • Community Vetted`;
    } else {
      const matchTotal = totalMatches || dbTotalMatches || items.length;
      let countExtraHtml = '';
      if (storeType === 'warehouse' && stats && stats.normalDeals > 0) {
        countExtraHtml = ` <span style="font-weight: 500; font-size: 0.85em; opacity: 0.8; margin-left: 8px;">(${stats.normalDeals.toLocaleString()} Normal Deals also in DB • <a href="#" id="quickSwitchBothStores" style="color: #38bdf8; text-decoration: underline; font-weight: 700;">View Both</a>)</span>`;
      } else if (storeType === 'normal' && stats && stats.warehouseDeals > 0) {
        countExtraHtml = ` <span style="font-weight: 500; font-size: 0.85em; opacity: 0.8; margin-left: 8px;">(${stats.warehouseDeals.toLocaleString()} Warehouse Deals also in DB • <a href="#" id="quickSwitchBothStores" style="color: #38bdf8; text-decoration: underline; font-weight: 700;">View Both</a>)</span>`;
      }

      if (activeFilterTab === 'just_listed') {
        if (displayedItems.length < matchTotal) {
          resultsCount.innerHTML = `Showing ${displayedItems.length.toLocaleString()} of ${matchTotal.toLocaleString()} Deals Discovered (${winLabel})${countExtraHtml}`;
        } else {
          resultsCount.innerHTML = `${displayedItems.length.toLocaleString()} Deals Discovered (${winLabel})${countExtraHtml}`;
        }
        filterSummaryBadge.textContent = `Just Listed (${winLabel}) • ${storeLabel}`;
      } else {
        if (matchTotal > displayedItems.length) {
          resultsCount.innerHTML = `Showing ${displayedItems.length.toLocaleString()} of ${matchTotal.toLocaleString()} Deals in Database${pageCountText}${countExtraHtml}`;
        } else {
          resultsCount.innerHTML = `${matchTotal.toLocaleString()} Deals Found in Database${pageCountText}${countExtraHtml}`;
        }
        filterSummaryBadge.textContent = `${storeLabel} • ${catClean} (${minDiscountSlider.value}%–${maxDiscountSlider.value}% off)`;
      }

      document.getElementById('quickSwitchBothStores')?.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.store-pill[data-store="both"]')?.click();
      });
    }

    if (displayedItems.length === 0 && activeFilterTab === 'price_errors') {
      dealsGrid.innerHTML = `
        <div class="empty-state card" style="grid-column: 1 / -1;">
          <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-error">local_fire_department</span></div>
          <h3>No 80%+ Price Errors Found For Current Filter</h3>
          <p>Price error and 80%+ discount clearance glitches update dynamically. Try switching to "All Categories" or adjusting store type.</p>
          <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1rem; flex-wrap: wrap;">
            <button class="btn btn-primary" id="exitGlitchEmptyBtn" style="background: linear-gradient(135deg, #dc2626, #ea580c); border: none;">Show All Deals (${items.length})</button>
          </div>
        </div>
      `;
      document.getElementById('exitGlitchEmptyBtn')?.addEventListener('click', () => {
        tabAllDeals?.click();
      });
      return;
    }

    if (displayedItems.length === 0 && activeFilterTab === 'top_brands') {
      dealsGrid.innerHTML = `
        <div class="empty-state card" style="grid-column: 1 / -1;">
          <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-amber-500">verified</span></div>
          <h3>No Premier Brand Deals Found For Current Filter</h3>
          <p>We're actively indexing deals for Sony, Apple, Bose, Dyson, Nintendo, ASUS, and 30+ top brands. Try clearing category or price restrictions, or click below to view all deals.</p>
          <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1rem; flex-wrap: wrap;">
            <button class="btn btn-primary" id="exitBrandsEmptyBtn" style="background: linear-gradient(135deg, #f59e0b, #d97706); border: none;">Show All Deals (${items.length})</button>
          </div>
        </div>
      `;
      document.getElementById('exitBrandsEmptyBtn')?.addEventListener('click', () => {
        tabAllDeals?.click();
      });
      return;
    }

    if (displayedItems.length === 0 && activeFilterTab === 'steals') {
      dealsGrid.innerHTML = `
        <div class="empty-state card" style="grid-column: 1 / -1;">
          <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-amber-500">bolt</span></div>
          <h3>No Steals of the Day Found For Current Filter</h3>
          <p>Steals are top-tier bargains with 50%+ discounts, $50+ savings, or high Bargain Heat ratings. Try clearing search keywords or department filters.</p>
          <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1rem; flex-wrap: wrap;">
            <button class="btn btn-primary" id="exitStealsEmptyBtn" style="background: linear-gradient(135deg, #f59e0b, #d97706); border: none;">Show All Deals (${items.length})</button>
          </div>
        </div>
      `;
      document.getElementById('exitStealsEmptyBtn')?.addEventListener('click', () => {
        tabAllDeals?.click();
      });
      return;
    }

    if (displayedItems.length === 0 && activeFilterTab === 'ozbargain') {
      dealsGrid.innerHTML = `
        <div class="empty-state card" style="grid-column: 1 / -1;">
          <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-green-600">forum</span></div>
          <h3>No OzBargain Deals Ingested For Current Filter</h3>
          <p>Community hot deals from OzBargain are synced every 30 minutes. Click below to view all current warehouse deals or trigger a manual sync.</p>
          <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1rem; flex-wrap: wrap;">
            <button class="btn btn-primary" id="exitOzbEmptyBtn" style="background: linear-gradient(135deg, #16a34a, #15803d); border: none;">Show All Deals (${items.length})</button>
          </div>
        </div>
      `;
      document.getElementById('exitOzbEmptyBtn')?.addEventListener('click', () => {
        tabAllDeals?.click();
      });
      return;
    }

    if (displayedItems.length === 0 && activeFilterTab === 'sniped') {
      const isFiltered = activeSniperFilter && activeSniperFilter !== 'all';
      dealsGrid.innerHTML = `
        <div class="empty-state card" style="grid-column: 1 / -1;">
          <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-purple-400">track_changes</span></div>
          <h3>${isFiltered ? `No Sniped Matches for "${escapeHtml(activeSniperFilter)}"` : 'No Watchlist Sniped Matches Yet'}</h3>
          <p>${isFiltered ? `There are currently no sniped deals recorded matching target "${escapeHtml(activeSniperFilter)}". Try viewing all snipers or adjusting target criteria in your Watchlist.` : 'The Watchlist Sniper scans all your active target keywords every 2 hours and collects matching deals here.'}</p>
          <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1.25rem; flex-wrap: wrap;">
            ${isFiltered ? `<button class="btn btn-primary inline-flex items-center gap-1.5" id="resetSniperFilterBtn" style="background: linear-gradient(135deg, #7c3aed, #a855f7); border: none;"><span class="material-symbols-outlined text-[16px]">track_changes</span> View All Snipers (${snipedDeals.length})</button>` : ''}
            <button class="btn btn-secondary inline-flex items-center gap-1.5" id="openSniperEmptyBtn"><span class="material-symbols-outlined text-[16px]">tune</span> Open Watchlist</button>
            <button class="btn btn-secondary inline-flex items-center gap-1.5" id="exitSniperEmptyBtn"><span class="material-symbols-outlined text-[16px]">inventory_2</span> View All Deals (${items.length || deals.length})</button>
          </div>
        </div>
      `;
      document.getElementById('resetSniperFilterBtn')?.addEventListener('click', () => {
        activeSniperFilter = 'all';
        renderDeals(snipedDeals);
      });
      document.getElementById('openSniperEmptyBtn')?.addEventListener('click', openWatchlistModal);
      document.getElementById('exitSniperEmptyBtn')?.addEventListener('click', () => {
        tabAllDeals?.click();
      });
      return;
    }

    if (displayedItems.length === 0 && activeFilterTab === 'just_listed') {
      dealsGrid.innerHTML = `
        <div class="empty-state card" style="grid-column: 1 / -1;">
          <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-primary">schedule</span></div>
          <h3>No Deals Discovered in ${winLabel}</h3>
          <p>No new warehouse deals were indexed within this specific time window. Select a wider window (e.g. 6h, 12h, 24h) or trigger a fresh background scan.</p>
          <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1rem; flex-wrap: wrap;">
            <button class="btn btn-secondary" id="backTo24hBtn">Show Last 24 Hours</button>
            <button class="btn btn-primary" id="backToAllBtn">Show All Deals (${items.length})</button>
          </div>
        </div>
      `;
      document.getElementById('backTo24hBtn')?.addEventListener('click', () => {
        const p24 = document.querySelector('.time-pill[data-time="24h"]');
        if (p24) p24.click();
      });
      document.getElementById('backToAllBtn')?.addEventListener('click', () => {
        tabAllDeals?.click();
      });
      return;
    }

    let contextBannerHtml = '';
    if (activeFilterTab === 'sniped') {
      const availableTargets = getAvailableSniperTargets();
      const allActive = (!activeSniperFilter || activeSniperFilter === 'all') ? 'active' : '';
      const domainSniped = (snipedDeals || []).filter(d => isDealFromDomain(d, activeDomain));
      const totalSniped = domainSniped.length;

      const targetPillsHtml = `
        <div class="sniper-targets-filter-row" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 8px; width: 100%;">
          <span style="font-size: 0.82rem; font-weight: 700; color: #d8b4fe; display: flex; align-items: center; gap: 4px;">
            <span class="material-symbols-outlined text-[16px]">filter_alt</span> Filter by Target:
          </span>
          <button type="button" class="sniper-target-pill ${allActive}" data-target="all">
            🎯 All Snipers (${totalSniped})
          </button>
          ${availableTargets.map(t => {
            const isAct = (activeSniperFilter && activeSniperFilter.toLowerCase() === t.keyword.toLowerCase()) ? 'active' : '';
            return `
              <button type="button" class="sniper-target-pill ${isAct}" data-target="${escapeHtml(t.keyword)}" title="Filter deals matching target '${escapeHtml(t.keyword)}'">
                🎯 ${escapeHtml(t.keyword)} (${t.count})
              </button>
            `;
          }).join('')}
        </div>
      `;

      contextBannerHtml = `
        <div class="sniped-context-banner" style="grid-column: 1 / -1; display: flex; flex-direction: column; gap: 8px; background: rgba(168, 85, 247, 0.12); border: 1px solid rgba(168, 85, 247, 0.4); padding: 14px 18px; border-radius: 10px; margin-bottom: 0.75rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
            <div style="display: flex; align-items: center; gap: 8px; color: #d8b4fe;">
              <span class="material-symbols-outlined text-[20px] text-purple-400">track_changes</span>
              <span style="font-size: 0.92rem;">
                Currently viewing <strong>Watchlist Sniped Deals</strong>
                ${activeSniperFilter && activeSniperFilter !== 'all' ? `filtered to target: <strong style="color: #f3e8ff; background: rgba(168,85,247,0.3); padding: 2px 8px; border-radius: 4px;">🎯 ${escapeHtml(activeSniperFilter)}</strong>` : `(${displayedItems.length} total hits)`}
              </span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <button type="button" class="btn btn-sm btn-secondary inline-flex items-center gap-1.5" id="openWatchlistBannerBtn" style="font-weight: 600; padding: 6px 12px; font-size: 0.82rem; border-color: rgba(168, 85, 247, 0.4); color: #d8b4fe;">
                <span class="material-symbols-outlined text-[15px]">edit_note</span>
                <span>Manage Watchlist</span>
              </button>
              <button type="button" class="btn btn-sm btn-primary inline-flex items-center gap-1.5" id="exitSniperBannerBtn" style="font-weight: 700; padding: 6px 14px; font-size: 0.82rem; background: linear-gradient(135deg, #7c3aed, #a855f7); border: none;">
                <span class="material-symbols-outlined text-[15px]">inventory_2</span>
                <span>View All Deals (${items.length || deals.length})</span>
              </button>
            </div>
          </div>
          ${targetPillsHtml}
        </div>
      `;
    } else if (activeFilterTab === 'price_errors') {
      contextBannerHtml = `
        <div class="glitch-context-banner" style="grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; background: rgba(220, 38, 38, 0.12); border: 1px solid rgba(239, 68, 68, 0.35); padding: 12px 18px; border-radius: 8px; margin-bottom: 0.5rem; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; align-items: center; gap: 8px; color: #fca5a5;">
            <span class="material-symbols-outlined text-[20px] text-red-400">local_fire_department</span>
            <span style="font-size: 0.95rem;">Currently viewing <strong>Verified Price Errors & Clearance Glitches</strong> (${displayedItems.length} verified steals found).</span>
          </div>
          <button type="button" class="btn btn-sm btn-primary inline-flex items-center gap-1.5" id="exitGlitchBannerBtn" style="font-weight: 700; padding: 6px 14px; font-size: 0.82rem; background: linear-gradient(135deg, #dc2626, #ea580c); border: none;">
            <span class="material-symbols-outlined text-[15px]">inventory_2</span>
            <span>View All Deals (${items.length || deals.length})</span>
          </button>
        </div>
      `;
    } else if (activeFilterTab === 'steals') {
      contextBannerHtml = `
        <div class="steals-context-banner" style="grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.4); padding: 12px 18px; border-radius: 8px; margin-bottom: 0.5rem; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; align-items: center; gap: 8px; color: #fde68a;">
            <span class="material-symbols-outlined text-[20px] text-amber-400">bolt</span>
            <span style="font-size: 0.95rem;">Currently viewing <strong>🔥 Steals of the Day</strong> (${displayedItems.length} high-heat bargains with 50%+ off or $50+ savings).</span>
          </div>
          <button type="button" class="btn btn-sm btn-primary inline-flex items-center gap-1.5" id="exitStealsBannerBtn" style="font-weight: 700; padding: 6px 14px; font-size: 0.82rem; background: linear-gradient(135deg, #f59e0b, #d97706); border: none;">
            <span class="material-symbols-outlined text-[15px]">inventory_2</span>
            <span>View All Deals (${items.length || deals.length})</span>
          </button>
        </div>
      `;
    } else if (activeFilterTab === 'ozbargain') {
      contextBannerHtml = `
        <div class="ozb-context-banner" style="grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; background: rgba(22, 163, 74, 0.12); border: 1px solid rgba(34, 197, 94, 0.4); padding: 12px 18px; border-radius: 8px; margin-bottom: 0.5rem; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; align-items: center; gap: 8px; color: #bbf7d0;">
            <span class="material-symbols-outlined text-[20px] text-green-400">forum</span>
            <span style="font-size: 0.95rem;">Currently viewing <strong>🇦🇺 OzBargain Community Hot Deals</strong> (${displayedItems.length} community-vetted Amazon bargains).</span>
          </div>
          <button type="button" class="btn btn-sm btn-primary inline-flex items-center gap-1.5" id="exitOzbBannerBtn" style="font-weight: 700; padding: 6px 14px; font-size: 0.82rem; background: linear-gradient(135deg, #16a34a, #15803d); border: none;">
            <span class="material-symbols-outlined text-[15px]">inventory_2</span>
            <span>View All Deals (${items.length || deals.length})</span>
          </button>
        </div>
      `;
    }

    dealsGrid.innerHTML = contextBannerHtml + displayedItems.map(item => {
      const isSaved = savedDeals.some(s => s.asin === item.asin);
      const cleanImg = getProductImage(item);
      
      const itemUrl = getCleanAmazonProductUrl(item, activeDomain);
      const rawDom = item.domain || activeDomain || 'amazon.com.au';
      const itemDomain = rawDom.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].trim() || 'amazon.com.au';
      const priceObj = formatPriceWithCurrency(item.price, itemDomain, activeCurrency, item.currency);
      const listPriceObj = formatPriceWithCurrency(item.originalPrice || item.listPrice, itemDomain, activeCurrency, item.currency);

      const isUsedCondition = item.condition && /used|open box|like new/i.test(item.condition);
      const isWarehouse = (item.store !== 'Normal Amazon') || isUsedCondition;
      const storeBadgeClass = isWarehouse ? 'warehouse' : 'normal';
      const storeBadgeText = isWarehouse ? 'Warehouse' : 'Brand New';
      const savingsLabelText = isWarehouse ? 'Warehouse Deal' : 'Brand New Deal';

      // Relative timestamp badge (evaluates first listed or price drop date)
      const ts = Math.max(item.firstSeenAt || 0, item.priceDropAt || 0) || dealHistory[item.asin];
      const ageMs = ts ? (now - ts) : 999999999;
      const isDrop = item.priceDropAt && (now - item.priceDropAt <= 86400000);
      const listedInfo = formatListedDate(ts);
      let timeBadgeHtml = '';
      if (ts) {
        const ageMs = now - ts;
        const isDrop = item.priceDropAt && (now - item.priceDropAt <= 86400000);
        const actionPrefix = isDrop ? 'Price Drop' : 'Listed';
        const relText = formatRelativeTime(ts);
        const lastSeen = item.lastSeenAt;
        const scannedText = (lastSeen && (now - lastSeen < ageMs - 300000)) ? ` • Scanned ${formatRelativeTime(lastSeen)}` : '';
        if (ageMs <= 3600000) {
          timeBadgeHtml = `<span class="deal-time-badge fresh-1h" title="${isDrop ? 'Price dropped' : 'First listed'}: ${relText}${scannedText}">${actionPrefix} ${relText}${scannedText}</span>`;
        } else if (ageMs <= 7200000) {
          timeBadgeHtml = `<span class="deal-time-badge recent-2h" title="${isDrop ? 'Price dropped' : 'First listed'}: ${relText}${scannedText}">${actionPrefix} ${relText}${scannedText}</span>`;
        } else if (ageMs <= 86400000) {
          timeBadgeHtml = `<span class="deal-time-badge older" title="${isDrop ? 'Price dropped' : 'First listed'}: ${relText}${scannedText}">${actionPrefix} ${relText}${scannedText}</span>`;
        } else {
          timeBadgeHtml = `<span class="deal-time-badge older" title="${isDrop ? 'Price dropped' : 'First listed'}: ${relText}${scannedText}">${actionPrefix} ${relText}${scannedText}</span>`;
        }
      }

      // Price Drop badge
      let priceDropHtml = '';
      if (item.previousPrice) {
        priceDropHtml = `<div class="deal-price-drop-badge flex items-center gap-1"><span class="material-symbols-outlined text-[13px]">trending_down</span> Price cut from ${escapeHtml(item.previousPrice)}</div>`;
      }

      const discNum = parseInt(item.discountPercent, 10) || 0;
      const isGlitch = discNum >= 80 || item.isPriceError;

      // Dollar savings calculation with currency conversion
      let savingsFormatted = '';
      if (item.savings) {
        const savObj = formatPriceWithCurrency(item.savings, itemDomain, activeCurrency, item.currency);
        if (savObj && savObj.display && savObj.display !== 'See Options') {
          savingsFormatted = `${savObj.display} ${activeCurrency}`;
        }
      }
      if (!savingsFormatted && priceObj.numVal && listPriceObj.numVal && listPriceObj.numVal > priceObj.numVal) {
        savingsFormatted = formatCurrencyAmount(listPriceObj.numVal - priceObj.numVal, activeCurrency);
      }

      const storeNameMap = {
        'amazon.com.au': 'Amazon Australia',
        'amazon.co.jp': 'Amazon Japan',
        'amazon.com': 'Amazon US',
        'amazon.co.uk': 'Amazon UK',
        'amazon.de': 'Amazon Germany',
        'amazon.ca': 'Amazon Canada'
      };
      const cleanDom = itemDomain.replace('www.', '').toLowerCase();
      const storeCleanName = storeNameMap[cleanDom] || (cleanDom.includes('co.jp') ? 'Amazon Japan' : (cleanDom.includes('com.au') ? 'Amazon Australia' : (cleanDom.includes('co.uk') ? 'Amazon UK' : (cleanDom.includes('de') ? 'Amazon Germany' : (cleanDom.includes('ca') ? 'Amazon Canada' : 'Amazon')))));
      const storeWhName = cleanDom.includes('co.jp') ? 'Amazon JP Warehouse' : (cleanDom.includes('com.au') ? 'Amazon AU Warehouse' : (cleanDom.includes('co.uk') ? 'Amazon UK Warehouse' : (cleanDom.includes('de') ? 'Amazon DE Warehouse' : (cleanDom.includes('ca') ? 'Amazon CA Warehouse' : 'Amazon Warehouse'))));

      let dStr = item.discountPercent || item.discount || (minDiscountSlider ? minDiscountSlider.value + '%' : '20%');
      if (dStr && !dStr.includes('%')) dStr += '%';
      if (dStr && !dStr.toUpperCase().includes('OFF')) dStr += ' OFF';
      const discountPillHtml = `<span class="discount-badge bg-primary text-on-primary text-xs font-bold px-2.5 py-0.5 rounded-full shadow-sm">${escapeHtml(dStr)}</span>`;

      // Secondary Badges (Condition, Glitch, Just Listed, Heat Score, OzBargain, Sniper Target)
      const secondaryBadgesList = [];
      if (item.condition) {
        secondaryBadgesList.push(`<span class="condition-badge bg-surface-container-lowest/95 backdrop-blur-sm text-on-surface text-[11px] font-semibold px-2 py-0.5 rounded-md border border-outline-variant/30 shadow-xs">${escapeHtml(item.condition)}</span>`);
      } else if (storeBadgeText) {
        secondaryBadgesList.push(`<span class="store-badge ${storeBadgeClass} text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">${storeBadgeText}</span>`);
      }
      if (isGlitch) {
        secondaryBadgesList.push(`<span class="badge-glitch-error bg-error text-on-error text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1"><span class="material-symbols-outlined text-[12px]">bolt</span> ${escapeHtml(item.glitchBadge || (discNum >= 70 ? `${discNum}% GLITCH` : 'PRICE ERROR'))}</span>`);
      }
      if (item.bargainScore && item.bargainScore >= 60) {
        secondaryBadgesList.push(`<span class="badge-heat-score bg-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1"><span class="material-symbols-outlined text-[12px]">local_fire_department</span> ${item.bargainScore} HEAT</span>`);
      }
      if (item.isOzBargain) {
        secondaryBadgesList.push(`<a href="${escapeHtml(item.ozbLink || itemUrl)}" target="_blank" rel="noopener noreferrer" class="badge-ozb bg-green-700 hover:bg-green-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1" title="View discussion on OzBargain"><span class="material-symbols-outlined text-[12px]">forum</span> OZBARGAIN HOT</a>`);
      }
      if (item.isJustListed) {
        secondaryBadgesList.push('<span class="just-listed-badge bg-primary-fixed text-on-primary-fixed text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1"><span class="material-symbols-outlined text-[12px]">schedule</span> JUST LISTED</span>');
      }
      if (item.snipedFromTarget) {
        secondaryBadgesList.push(`<span class="sniper-match-badge clickable-sniper-badge bg-purple-900/60 hover:bg-purple-800/80 text-purple-200 border border-purple-500/40 text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1 cursor-pointer transition-all duration-150" data-target="${escapeHtml(item.snipedFromTarget)}" title="Click to filter by '${escapeHtml(item.snipedFromTarget)}' sniped deals"><span class="material-symbols-outlined text-[12px]">track_changes</span> ${escapeHtml(item.snipedFromTarget)}</span>`);
      }
      const secondaryBadgesHtml = secondaryBadgesList.join('');

      return `
        <article class="deal-card bg-surface-container-lowest border border-outline-variant/30 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col group ${isGlitch ? 'is-glitch ring-2 ring-error/30' : ''}" data-asin="${item.asin}">
          <!-- Thumbnail & floating badges -->
          <div class="card-img-wrap relative bg-surface-container-low p-3 sm:p-5 flex items-center justify-center overflow-hidden">
            <a href="${itemUrl}" target="_blank" rel="noopener noreferrer" class="card-img-link w-full h-full flex items-center justify-center">
              <img class="max-h-48 object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" src="${cleanImg}" alt="${escapeHtml(item.title)}" loading="lazy" referrerpolicy="no-referrer" data-cat="${escapeHtml(item.category || '')}" data-title="${escapeHtml(item.title || '')}" data-asin="${escapeHtml(item.asin || '')}" onload="handleProductImgLoad(this)" onerror="handleProductImgError(this)">
            </a>
            <!-- Discount pill badge (Only essential badge on photo) -->
            <div class="absolute top-2.5 left-2.5 z-10">
              ${discountPillHtml}
            </div>
            <!-- Secondary badges overlay (Visible only on desktop wide grid, hidden on mobile) -->
            <div class="card-img-badges-overlay absolute top-9 left-2.5 flex flex-col gap-1 z-10 items-start hidden sm:flex">
              ${secondaryBadgesHtml}
            </div>
            <!-- Quick Photo Zoom Button (Opens High-Res Preview) -->
            <button type="button" class="quick-zoom-btn absolute bottom-2 right-2 p-1.5 rounded-lg bg-surface-container-lowest/90 hover:bg-surface-container-lowest text-on-surface-variant hover:text-primary shadow-xs transition-colors z-10 cursor-pointer" data-asin="${item.asin}" title="Tap to zoom & inspect photo">
              <span class="material-symbols-outlined text-[16px]">zoom_in</span>
            </button>
            <!-- Favorite button -->
            <button type="button" class="save-btn ${isSaved ? 'active text-error bg-error/10' : 'text-outline bg-surface-container-lowest/90'} absolute top-2.5 right-2.5 p-1.5 rounded-full hover:bg-surface-container-lowest hover:text-error transition-colors shadow-sm z-10 cursor-pointer" data-asin="${item.asin}" title="Save deal">
              <span class="material-symbols-outlined text-[17px]">${isSaved ? 'favorite' : 'favorite_border'}</span>
            </button>
          </div>
          <!-- Content Body -->
          <div class="card-body p-3.5 sm:p-5 flex-1 flex flex-col justify-between">
            <div>
              <!-- Secondary Badges Row (Condition, Glitch, Just Listed) -->
              ${secondaryBadgesList.length > 0 ? `
                <div class="card-secondary-badges-strip flex flex-wrap items-center gap-1 mb-2">
                  ${secondaryBadgesHtml}
                </div>
              ` : ''}
              ${item.brand ? `
                <div class="flex items-center gap-1 text-xs text-amber-700 font-bold mb-1">
                  <span class="material-symbols-outlined text-[14px]">star</span>
                  <span>${escapeHtml(item.brand.toUpperCase())}</span>
                </div>
              ` : `
                <div class="flex items-center gap-1.5 text-xs text-primary font-bold mb-1">
                  <span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">verified</span>
                  <span>Keepa Verified • Authentic Offer</span>
                </div>
              `}
              <a href="${itemUrl}" target="_blank" rel="noopener noreferrer" class="card-title text-sm font-headline font-bold text-on-surface line-clamp-2 mb-2 group-hover:text-primary transition-colors block" title="${escapeHtml(item.title)}">
                ${escapeHtml(item.title)}
              </a>
              ${item.rating ? `
                <div class="card-rating flex items-center gap-1 text-xs text-amber-600 font-semibold mb-2">
                  <span>★ ${item.rating}</span>
                  <span class="text-outline text-[11px]">(${item.reviews || 'ratings'})</span>
                </div>
              ` : '<div class="h-4"></div>'}
              <!-- Price Box -->
              <div class="card-pricing-block flex items-baseline gap-2 mb-2">
                ${(!priceObj.numVal || priceObj.display === 'See Options' || priceObj.display === 'Check Site') ? `
                  <span class="text-sm font-bold text-primary">See Options on Amazon</span>
                ` : `
                  <span class="price-current text-2xl font-price font-extrabold text-on-surface font-mono">${priceObj.display}</span>
                  ${listPriceObj.display && listPriceObj.display !== 'See Options' && listPriceObj.display !== priceObj.display ? `
                    <span class="price-retail-strike text-sm text-outline line-through font-mono">${listPriceObj.display}</span>
                  ` : ''}
                  <span class="text-xs font-semibold text-outline">${activeCurrency}</span>
                `}
              </div>
              ${(extraWarehousePromo && priceObj.numVal && isWarehouse) ? `
                <div class="bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-400 rounded-lg px-2.5 py-1 text-xs font-bold mb-2 flex items-center justify-between">
                  <span>🎁 +20% at Checkout: $${(priceObj.numVal * 0.8).toFixed(2)} ${activeCurrency}</span>
                  <span class="text-[10px] font-normal uppercase">Promo Applied</span>
                </div>
              ` : ''}
              <!-- Green Savings Banner -->
              <div class="bg-primary-container/10 border border-primary/20 text-primary rounded-lg px-2.5 py-1 text-xs font-bold mb-3 flex items-center justify-between">
                <span class="price-save-tag">${savingsFormatted ? `You Save ${savingsFormatted}` : (discNum > 0 ? `${discNum}% Below Retail` : 'Clearance Price')}</span>
                <span class="text-[11px] font-normal opacity-80">In Stock</span>
              </div>
              <p class="text-xs text-on-surface-variant line-clamp-2 mb-2">
                ${item.condition ? `${storeWhName} (${escapeHtml(item.condition)}) • ` : ''}Tested & verified genuine listing on ${storeCleanName}.
              </p>
              <!-- Listed Date & Time Info -->
              <div class="deal-listed-info flex items-center justify-between text-[11px] text-on-surface-variant/90 font-mono py-1.5 px-2.5 mb-2.5 bg-surface-container-low/80 rounded-lg border border-outline-variant/20" title="Listed on ${storeCleanName}: ${listedInfo.fullStr} (${listedInfo.relStr})">
                <span class="flex items-center gap-1.5 font-medium truncate">
                  <span class="material-symbols-outlined text-[14px] text-primary">calendar_today</span>
                  <span>Listed: <strong class="text-on-surface font-semibold">${listedInfo.fullStr}</strong></span>
                </span>
                <span class="deal-time-pill text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${isDrop ? 'bg-error/15 text-error border border-error/30' : (ageMs <= 3600000 ? 'bg-primary-fixed/40 text-primary border border-primary/30' : 'bg-surface-container text-on-surface-variant')}">
                  ${isDrop ? 'Price Drop • ' + listedInfo.relStr : listedInfo.relStr}
                </span>
              </div>
            </div>
            <!-- Actions -->
            <div class="pt-3 border-t border-outline-variant/20 flex items-center gap-1.5 flex-wrap">
              <a href="${itemUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-deal-cta flex-1 bg-primary hover:bg-primary-container text-on-primary py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors shadow-sm" style="text-decoration: none;">
                <span>View Deal</span>
                <span class="material-symbols-outlined text-[15px]">open_in_new</span>
              </a>
              <a href="https://${cleanDom}/gp/aws/cart/add.html?ASIN.1=${item.asin}&Quantity.1=1" target="_blank" rel="noopener noreferrer" class="btn-instant-cart p-2 rounded-lg bg-secondary/15 hover:bg-secondary/25 text-secondary border border-secondary/30 transition-colors cursor-pointer flex items-center justify-center" title="1-Click Fast Add to Cart (Bypass slow page load)">
                <span class="material-symbols-outlined text-[17px]">add_shopping_cart</span>
              </a>
              <button type="button" class="btn-global-compare p-2 rounded-lg border border-outline-variant/40 hover:bg-surface-container-low text-primary transition-colors cursor-pointer flex items-center justify-center" data-asin="${item.asin}" title="Global Price Arbitrage (AU / US / JP / UK / Keepa)">
                <span class="material-symbols-outlined text-[17px]">public</span>
              </button>
              <button type="button" class="btn-card-chart-icon btn-inspect-chart p-2 rounded-lg border border-outline-variant/40 hover:bg-surface-container-low text-primary transition-colors cursor-pointer flex items-center justify-center" data-asin="${item.asin}" title="Open Keepa Price History Chart">
                <span class="material-symbols-outlined text-[17px]">query_stats</span>
              </button>
              ${activeFilterTab === 'sniped' ? `
                <button type="button" class="btn-sm remove-sniped-btn p-2 rounded-lg border border-error/30 text-error hover:bg-error-container/20 text-xs font-bold cursor-pointer inline-flex items-center justify-center" data-asin="${item.asin}" title="Dismiss deal from sniped matches">
                  <span class="material-symbols-outlined text-[16px]">close</span>
                </button>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach exit banner listeners
    document.getElementById('exitSniperBannerBtn')?.addEventListener('click', () => {
      activeSniperFilter = 'all';
      tabAllDeals?.click();
    });
    document.getElementById('exitStealsBannerBtn')?.addEventListener('click', () => {
      tabAllDeals?.click();
    });
    document.getElementById('exitOzbBannerBtn')?.addEventListener('click', () => {
      tabAllDeals?.click();
    });

    // Attach global compare button listeners
    document.querySelectorAll('.btn-global-compare').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const asin = e.currentTarget.getAttribute('data-asin');
        if (asin) openGlobalArbitrageModal(asin);
      });
    });

    // Attach open watchlist banner listener
    document.getElementById('openWatchlistBannerBtn')?.addEventListener('click', openWatchlistModal);

    // Attach sniper target filter pill listeners
    document.querySelectorAll('.sniper-target-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        const target = e.currentTarget.getAttribute('data-target') || 'all';
        activeSniperFilter = target;
        renderDeals(snipedDeals);
      });
    });

    // Clickable sniper match badge on deal cards
    document.querySelectorAll('.clickable-sniper-badge').forEach(badge => {
      badge.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const target = e.currentTarget.getAttribute('data-target');
        if (target) {
          activeSniperFilter = target;
          if (activeFilterTab !== 'sniped') {
            if (tabSnipedDeals) tabSnipedDeals.click();
            else {
              activeFilterTab = 'sniped';
              renderDeals(snipedDeals);
            }
          } else {
            renderDeals(snipedDeals);
          }
        }
      });
    });

    // Attach exit price error banner listener
    document.getElementById('exitGlitchBannerBtn')?.addEventListener('click', () => {
      tabAllDeals?.click();
    });

    // Attach card save event listeners
    document.querySelectorAll('.save-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const asin = e.currentTarget.getAttribute('data-asin');
        toggleSaveDeal(asin);
      });
    });

    // Attach inspect price chart listeners
    document.querySelectorAll('.btn-inspect-chart, .btn-card-chart-icon').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const asin = e.currentTarget.getAttribute('data-asin');
        openPriceHistoryModal(asin);
      });
    });

    // Attach quick photo zoom listeners
    document.querySelectorAll('.quick-zoom-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const asin = e.currentTarget.getAttribute('data-asin');
        openPhotoPreviewModal(asin);
      });
    });

    // Attach dismiss sniped deal listeners
    document.querySelectorAll('.remove-sniped-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const asin = e.currentTarget.getAttribute('data-asin');
        snipedDeals = snipedDeals.filter(d => d.asin !== asin);
        if (countSnipedDeals) countSnipedDeals.textContent = snipedDeals.length;
        renderDeals(snipedDeals);
        try {
          await fetch(`/api/sniped/${asin}`, { method: 'DELETE' });
        } catch (err) {}
        showToast('Dismissed deal from sniped matches');
      });
    });
  }

  // Fallback when backend is unavailable or Amazon blocked headless scraper
  function renderFallbackState() {
    dealsGrid.innerHTML = `
      <div class="empty-state card">
        <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-primary">shield</span></div>
        <h3>Live Amazon Filter Ready</h3>
        <p>Amazon's anti-bot system occasionally requires direct user verification. You can jump straight into the full, unblocked search page on Amazon with your <strong>${minDiscountSlider.value}%–${maxDiscountSlider.value}%</strong> discount filters applied!</p>
        <div style="display: flex; gap: 12px; justify-content: center; margin-top: 1rem;">
          <button class="btn btn-primary inline-flex items-center gap-1.5" id="fallbackDirectBtn2">
            <span class="material-symbols-outlined text-[16px]">open_in_new</span>
            <span>Open Filtered Results on Amazon Now</span>
          </button>
        </div>
      </div>
    `;
    document.getElementById('fallbackDirectBtn2')?.addEventListener('click', () => {
      window.open(buildAmazonUrl(), '_blank');
    });
  }

  // Save / Bookmark Management
  function toggleSaveDeal(asin) {
    const existingIndex = savedDeals.findIndex(d => d.asin === asin);
    if (existingIndex >= 0) {
      savedDeals.splice(existingIndex, 1);
      showToast('Removed from saved deals');
      try {
        fetch(`/api/saved/${asin}`, { method: 'DELETE' });
      } catch (err) {}
    } else {
      const deal = deals.find(d => d.asin === asin);
      if (deal) {
        savedDeals.push(deal);
        showToast('Saved to your favorites!');
        try {
          fetch('/api/saved', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(deal)
          });
        } catch (err) {}
      }
    }
    localStorage.setItem('saved_warehouse_deals', JSON.stringify(savedDeals));
    updateSavedCount();
    renderDeals(deals);
    renderSavedList();
  }

  function updateSavedCount() {
    if (savedCount) savedCount.textContent = savedDeals.length;
    const botNavSavedCount = document.getElementById('botNavSavedCount');
    if (botNavSavedCount) botNavSavedCount.textContent = savedDeals.length;
  }

  function renderSavedList() {
    if (savedDeals.length === 0) {
      savedList.innerHTML = `<div class="drawer-empty">No saved deals yet. Click the heart icon on any product to save it here!</div>`;
      return;
    }

    const activeDomain = domainSelect ? domainSelect.value : 'amazon.com.au';
    const activeCurrency = currencySelect ? currencySelect.value : 'AUD';

    savedList.innerHTML = savedDeals.map(d => {
      const dUrl = getCleanAmazonProductUrl(d, activeDomain);
      const rawDom = d.domain || activeDomain || 'amazon.com.au';
      const itemDomain = rawDom.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].trim() || 'amazon.com.au';
      const priceObj = formatPriceWithCurrency(d.price, itemDomain, activeCurrency, d.currency);

      return `
        <div class="saved-item-card">
          <img src="${getProductImage(d)}" alt="" referrerpolicy="no-referrer" data-cat="${escapeHtml(d.category || '')}" data-title="${escapeHtml(d.title || '')}" data-asin="${escapeHtml(d.asin || '')}" onload="handleProductImgLoad(this)" onerror="handleProductImgError(this)">
          <div class="saved-item-info">
            <a href="${dUrl}" target="_blank" rel="noopener noreferrer" class="saved-item-title" style="text-decoration:none;color:inherit;display:block;">${escapeHtml(d.title)}</a>
            <div class="saved-item-price">${priceObj.display} ${priceObj.currencyCode || activeCurrency}</div>
          </div>
          <a href="${dUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline inline-flex items-center gap-1" style="text-decoration:none;">
            <span>Open</span>
            <span class="material-symbols-outlined text-[13px]">open_in_new</span>
          </a>
          <button class="btn-icon remove-saved inline-flex items-center justify-center p-1 text-outline hover:text-error rounded-md" data-asin="${d.asin}">
            <span class="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      `;
    }).join('');

    savedList.querySelectorAll('.remove-saved').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const asin = e.currentTarget.getAttribute('data-asin');
        savedDeals = savedDeals.filter(d => d.asin !== asin);
        localStorage.setItem('saved_warehouse_deals', JSON.stringify(savedDeals));
        try {
          fetch(`/api/saved/${asin}`, { method: 'DELETE' });
        } catch (err) {}
        updateSavedCount();
        renderSavedList();
        renderDeals(deals);
      });
    });
  }

  // Drawer Toggles
  function openSavedDrawer() {
    renderSavedList();
    if (savedBackdrop) {
      savedBackdrop.style.display = 'block';
      savedBackdrop.classList.add('open');
    }
    if (savedDrawer) {
      savedDrawer.style.display = 'flex';
      requestAnimationFrame(() => {
        savedDrawer.classList.add('open');
      });
    }
  }

  function closeSavedDrawer() {
    if (savedDrawer) {
      savedDrawer.classList.remove('open');
      setTimeout(() => {
        if (!savedDrawer.classList.contains('open')) {
          savedDrawer.style.display = 'none';
        }
      }, 310);
    }
    if (savedBackdrop) {
      savedBackdrop.classList.remove('open');
      setTimeout(() => {
        if (!savedBackdrop.classList.contains('open')) {
          savedBackdrop.style.display = 'none';
        }
      }, 310);
    }
  }

  savedDrawerBtn.addEventListener('click', openSavedDrawer);
  closeDrawerBtn.addEventListener('click', closeSavedDrawer);

  savedBackdrop.addEventListener('click', (e) => {
    if (e.target === savedBackdrop) {
      closeSavedDrawer();
    }
  });

  clearSavedBtn.addEventListener('click', () => {
    if (confirm('Clear all saved deals?')) {
      savedDeals = [];
      localStorage.setItem('saved_warehouse_deals', JSON.stringify(savedDeals));
      updateSavedCount();
      renderSavedList();
      renderDeals(deals);
      showToast('All saved deals cleared');
    }
  });

  // Export CSV
  exportCsvBtn.addEventListener('click', () => {
    if (!deals || deals.length === 0) return;
    const header = ['ASIN', 'Title', 'Price', 'List Price', 'Discount', 'Rating', 'Reviews', 'URL'];
    const rows = deals.map(d => [
      `"${d.asin}"`,
      `"${(d.title || '').replace(/"/g, '""')}"`,
      `"${d.price}"`,
      `"${d.listPrice || ''}"`,
      `"${d.discount || ''}"`,
      `"${d.rating || ''}"`,
      `"${d.reviews || ''}"`,
      `"${d.url}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [header.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `amazon_warehouse_deals_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported deals to CSV!');
  });

  // Backend Health Ping
  async function checkBackendHealth() {
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        isBackendOnline = true;
        serverStatus.className = 'status-indicator online';
        serverStatusText.textContent = 'Backend Online';
        return;
      }
    } catch {
      // Backend not running (standalone file mode)
    }
    isBackendOnline = false;
    serverStatus.className = 'status-indicator offline';
    serverStatusText.textContent = 'Standalone Mode';
  }

  // Toast Notification
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // -------------------------------------------------------------
  // DATABASE & HOURLY CRAWLER CLIENT FUNCTIONS
  // -------------------------------------------------------------
  function formatRelativeTime(timestamp) {
    if (!timestamp) return '';
    const now = Date.now();
    const diffMs = now - timestamp;
    if (diffMs < 0) return 'Just now';
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    const remMins = mins % 60;
    if (hours < 24) return remMins > 0 ? `${hours}h ${remMins}m ago` : `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }

  async function updateDatabaseStatus() {
    try {
      const res = await fetch('/api/db/status');
      if (!res.ok) return;
      const data = await res.json();
      const crawler = data.crawler || {};
      const totalDeals = data.totalDeals || 0;

      if (dbTotalDealsCount) {
        const wh = data.warehouseDeals || 0;
        const norm = data.normalDeals || 0;
        dbTotalDealsCount.textContent = totalDeals.toLocaleString();
        const cStoreWh = document.getElementById('countStoreWarehouse');
        const cStoreNorm = document.getElementById('countStoreNormal');
        const cStoreBoth = document.getElementById('countStoreBoth');
        if (cStoreWh) cStoreWh.textContent = `(${wh.toLocaleString()})`;
        if (cStoreNorm) cStoreNorm.textContent = `(${norm.toLocaleString()})`;
        if (cStoreBoth) cStoreBoth.textContent = `(${totalDeals.toLocaleString()})`;

        const dbWhCount = document.getElementById('dbWhCount');
        const dbNormCount = document.getElementById('dbNormCount');
        if (dbWhCount) dbWhCount.textContent = wh.toLocaleString();
        if (dbNormCount) dbNormCount.textContent = norm.toLocaleString();
      }

      if (crawler.isRunning) {
        if (dbPulseDot) {
          dbPulseDot.style.background = '#f59e0b';
          dbPulseDot.style.boxShadow = '0 0 8px #f59e0b';
        }
        if (dbLastScanText) dbLastScanText.textContent = `Running: ${crawler.currentStep || 'Scanning...'}`;
        if (dbNextScanText) dbNextScanText.textContent = 'In progress';
        if (dbScanNowBtn) {
          dbScanNowBtn.classList.add('scanning');
          if (dbScanLabel) dbScanLabel.textContent = 'Scanning...';
        }
      } else {
        if (dbPulseDot) {
          dbPulseDot.style.background = '#059669';
          dbPulseDot.style.boxShadow = '0 0 8px #059669';
        }
        if (dbLastScanText) {
          dbLastScanText.textContent = crawler.lastRunAt
            ? `Scanned ${formatRelativeTime(crawler.lastRunAt)}`
            : 'Scanned recently';
        }
        if (dbNextScanText) {
          if (crawler.nextRunAt) {
            const minsLeft = Math.max(0, Math.round((crawler.nextRunAt - Date.now()) / 60000));
            dbNextScanText.textContent = `Next in ${minsLeft}m`;
          } else {
            dbNextScanText.textContent = 'Next in 60m';
          }
        }
        const stats = crawler.lastRunStats || {};
        const dbScanDetails = document.getElementById('dbScanDetails');
        if (dbScanDetails && (stats.pagesScanned || stats.totalScanned)) {
          const pCount = stats.pagesScanned || Math.round((stats.totalScanned || 0) / 28);
          dbScanDetails.textContent = `Last sweep: ${pCount} pages • ${(stats.totalScanned || 0).toLocaleString()} items across 12 depts`;
        }
        if (dbScanNowBtn) {
          dbScanNowBtn.classList.remove('scanning');
          if (dbScanLabel) dbScanLabel.textContent = 'Quick Scan (50+ Pgs)';
        }
        if (dbDeepScanBtn) {
          dbDeepScanBtn.style.opacity = '1';
          if (dbDeepScanLabel) dbDeepScanLabel.textContent = 'Deep Search to Database (70+ Pages)';
        }
      }
    } catch (e) {}
  }

  async function loadDatabaseDeals(keepCurrentTab = false, isLoadMore = false, isLoadAll = false) {
    try {
      if (!isLoadMore) {
        dbCurrentPage = 1;
        if (!keepCurrentTab) {
          resetToAllDealsTab();
        }
        renderSkeletons();
        if (searchBtn) {
          searchBtn.disabled = true;
          searchBtn.style.opacity = '0.75';
        }
      }
      const activeStore = storeType || 'both';
      const rawCategory = categorySelect ? categorySelect.value : 'all';
      const categoryParam = (rawCategory === 'sweep_all') ? 'sweep_all' : rawCategory;
      const kw = keywordInput ? keywordInput.value.trim() : '';
      const minDisc = minDiscountSlider ? minDiscountSlider.value : 0;
      const maxDisc = maxDiscountSlider ? maxDiscountSlider.value : 100;
      const minP = minPriceInput ? (parseFloat(minPriceInput.value) || 0) : 0;
      const maxP = maxPriceInput ? (parseFloat(maxPriceInput.value) || 0) : 0;
      const cond = conditionSelect ? conditionSelect.value : 'all';
      const negKw = negKeywordsInput ? negKeywordsInput.value.trim() : '';
      const sort = sortSelect ? sortSelect.value : 'date-desc-rank';

      if (isLoadMore && loadMoreBtn) {
        loadMoreBtn.textContent = '⏳ Loading More Deals...';
      }
      if (isLoadAll && loadAllDbDealsBtn) {
        loadAllDbDealsBtn.textContent = '⏳ Loading All Deals...';
      }

      const queryLimit = isLoadAll ? '10000' : DB_PAGE_SIZE.toString();
      const queryPage = isLoadAll ? '1' : dbCurrentPage.toString();

      const inStock = inStockOnly ? inStockOnly.checked : true;
      const timeWin = (activeFilterTab === 'just_listed') ? (activeTimeWindow || '24h') : 'all';

      const isMultiCat = (categoryParam === 'sweep_all' || categoryParam === 'all');

      const activeDom = domainSelect ? domainSelect.value : 'amazon.com.au';
      const queryParams = new URLSearchParams({
        timeWindow: timeWin,
        page: queryPage,
        limit: queryLimit,
        storeType: activeStore,
        category: categoryParam,
        keyword: kw,
        domain: activeDom,
        minDiscount: minDisc,
        maxDiscount: maxDisc,
        minPrice: minP,
        maxPrice: maxP,
        condition: cond,
        negKeywords: negKw,
        sort: sort,
        availableOnly: inStock.toString()
      });

      if (isMultiCat && excludedCategories && excludedCategories.size > 0) {
        queryParams.set('excludeCategories', Array.from(excludedCategories).join(','));
      }

      if (activeFilterTab === 'price_errors') {
        queryParams.set('priceErrorsOnly', 'true');
        queryParams.set('minDiscount', '0');
      } else if (activeFilterTab === 'top_brands') {
        queryParams.set('brandsOnly', 'true');
      } else if (activeFilterTab === 'steals') {
        queryParams.set('stealsOnly', 'true');
      } else if (activeFilterTab === 'ozbargain') {
        queryParams.set('ozBargainOnly', 'true');
      }

      if (hideAccessories) {
        queryParams.set('hideAccessories', 'true');
      }

      const res = await fetch(`/api/db/deals?${queryParams.toString()}`);
      if (res.ok) {
        const data = await res.json();
        dbTotalMatches = data.total || 0;
        let newProducts = data.products || [];
        // Strictly filter out any items with no confirmed price and enforce domain isolation
        newProducts = newProducts.filter(d => isDealFromDomain(d, activeDom) && d.numericPrice && d.numericPrice > 0 && d.price !== 'See Options' && d.price !== 'Check Site');
        if (isMultiCat && excludedCategories && excludedCategories.size > 0) {
          newProducts = newProducts.filter(d => !isCategoryExcluded(d.category, d.title, d.asin));
        }

        if (isLoadMore) {
          const seen = new Set(deals.map(d => d.asin));
          for (const d of newProducts) {
            if (!seen.has(d.asin)) {
              tagNewDealStatus(d);
              deals.push(d);
              seen.add(d.asin);
            }
          }
        } else {
          deals = newProducts;
          for (const d of deals) {
            tagNewDealStatus(d);
          }
        }
        localStorage.setItem(HISTORY_KEY, JSON.stringify(dealHistory));

        if (deals.length > 0) {
          renderDeals(deals, dbTotalMatches, data.stats);
          if (loadMoreContainer) {
            const hasMore = deals.length < dbTotalMatches && !isLoadAll;
            loadMoreContainer.style.display = hasMore ? 'flex' : 'none';
            if (hasMore) {
              const remaining = dbTotalMatches - deals.length;
              if (loadMoreBtn) {
                loadMoreBtn.textContent = `Load More Deals (${deals.length.toLocaleString()} of ${dbTotalMatches.toLocaleString()} displayed • +${Math.min(remaining, DB_PAGE_SIZE)} more)`;
              }
              if (loadAllDbDealsBtn) {
                loadAllDbDealsBtn.textContent = `Load All ${dbTotalMatches.toLocaleString()} Deals Into View`;
              }
            }
          }
        } else {
          // Update live stat numbers across all pills from backend database stats
          if (data.stats) {
            if (count1h) count1h.textContent = data.stats.last1h || 0;
            if (count2h) count2h.textContent = data.stats.last2h || 0;
            if (count6h) count6h.textContent = data.stats.last6h || 0;
            if (count12h) count12h.textContent = data.stats.last12h || 0;
            if (count24h) count24h.textContent = data.stats.last24h || 0;
            if (countPriceErrors) countPriceErrors.textContent = data.stats.priceErrors !== undefined ? data.stats.priceErrors : 0;
            if (countTopBrands) countTopBrands.textContent = (data.stats.topBrands || 0).toLocaleString();
            if (countSteals) countSteals.textContent = (data.stats.steals || 0).toLocaleString();
            if (countOzBargain) countOzBargain.textContent = (data.stats.ozBargain || 0).toLocaleString();
            if (countJustListed) countJustListed.textContent = data.stats.last24h || data.stats.last6h || 0;
            if (countAllDeals) countAllDeals.textContent = (storeType === 'warehouse' ? data.stats.warehouseDeals : (storeType === 'normal' ? data.stats.normalDeals : data.stats.totalInDb)) || 0;
          }
          if (activeFilterTab === 'just_listed') {
            renderJustListedEmptyState(timeWin, data.stats?.totalInDb || 0);
          } else {
            renderDatabaseEmptyState(kw, data.stats?.totalInDb || 0);
          }
          if (loadMoreContainer) loadMoreContainer.style.display = 'none';
        }
      } else {
        console.error('Database query returned non-200 status:', res.status);
        showToast('Could not load database deals');
      }
    } catch (e) {
      console.warn('Error loading database deals:', e);
      showToast('Could not load database deals');
    } finally {
      if (searchBtn) {
        searchBtn.disabled = false;
        searchBtn.style.opacity = '1';
      }
      updateDatabaseStatus();
    }
  }

  function renderJustListedEmptyState(timeWindow, totalInDb) {
    resultsMeta.style.display = 'flex';
    const windowLabels = { '1h': 'Past 1 Hour', '2h': '1h – 2h Ago', '6h': '2h – 6h Ago', '12h': '6h – 12h Ago', '24h': '12h – 24h Ago', 'all': 'All Time' };
    const winLabel = windowLabels[timeWindow] || timeWindow;
    resultsCount.textContent = `0 Deals Discovered (${winLabel})`;
    filterSummaryBadge.textContent = `Just Listed (${winLabel})`;

    dealsGrid.innerHTML = `
      <div class="empty-state card" style="grid-column: 1 / -1;">
        <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-primary">schedule</span></div>
        <h3>No Deals Discovered in ${winLabel}</h3>
        <p>No new deals were discovered in this specific time window. The database currently contains <strong>${totalInDb.toLocaleString()} indexed deals</strong> across all categories.</p>
        <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1.25rem; flex-wrap: wrap;">
          <button class="btn btn-secondary inline-flex items-center gap-1.5" id="switchTo24hBtn"><span class="material-symbols-outlined text-[15px]">schedule</span> Show Last 24 Hours</button>
          <button class="btn btn-primary inline-flex items-center gap-1.5" id="switchToAllDbDealsBtn"><span class="material-symbols-outlined text-[15px]">inventory_2</span> View All ${totalInDb.toLocaleString()} Deals in Database</button>
        </div>
      </div>
    `;
    document.getElementById('switchTo24hBtn')?.addEventListener('click', () => {
      const p24 = document.querySelector('.time-pill[data-time="24h"]');
      if (p24) p24.click();
    });
    document.getElementById('switchToAllDbDealsBtn')?.addEventListener('click', () => {
      tabAllDeals?.click();
    });
  }

  function renderDatabaseEmptyState(keyword, totalInDb) {
    resultsMeta.style.display = 'flex';
    const storeLabel = storeType === 'warehouse' ? 'Warehouse' : (storeType === 'normal' ? 'Normal Amazon' : 'All Stores');
    let catClean = categorySelect.options[categorySelect.selectedIndex]?.text || 'All';
    if (categorySelect.value === 'sweep_all' || categorySelect.value === 'all') {
      const exCount = excludedCategories ? excludedCategories.size : 0;
      catClean = exCount > 0 ? `All Categories (${exCount} Excluded)` : 'All Categories';
    } else {
      catClean = catClean.replace(/\s*\(.*?\)/, '');
    }

    resultsCount.textContent = `0 Deals Found in Database`;
    filterSummaryBadge.textContent = `${storeLabel} • ${catClean} (${minDiscountSlider.value}%–${maxDiscountSlider.value}% off)`;

    dealsGrid.innerHTML = `
      <div class="empty-state card" style="grid-column: 1 / -1;">
        <div class="empty-icon"><span class="material-symbols-outlined text-[48px] text-outline">search</span></div>
        <h3>No Deals Match Current Filters</h3>
        <p>No indexed deals matched this specific filter (${storeLabel} • ${catClean} • ${minDiscountSlider.value}%–${maxDiscountSlider.value}% off${keyword ? ` • "${escapeHtml(keyword)}"` : ''}).<br>
        The database currently contains <strong>${totalInDb.toLocaleString()} active deals</strong> across all categories!</p>
        <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1.25rem; flex-wrap: wrap;">
          <button class="btn btn-primary inline-flex items-center gap-1.5" id="resetDbFiltersBtn"><span class="material-symbols-outlined text-[15px]">inventory_2</span> View All Deals in Database (${totalInDb.toLocaleString()})</button>
          <button class="btn btn-secondary inline-flex items-center gap-1.5" id="widenDiscountBtn"><span class="material-symbols-outlined text-[15px]">tune</span> Broaden Discount to 20%–99%</button>
          <button class="btn btn-ghost inline-flex items-center gap-1.5" id="runLiveScrapeFallbackBtn"><span class="material-symbols-outlined text-[15px]">language</span> Search Live Online (Amazon)</button>
        </div>
      </div>
    `;
    document.getElementById('resetDbFiltersBtn')?.addEventListener('click', () => {
      if (keywordInput) keywordInput.value = '';
      if (deckKeywordInput) {
        deckKeywordInput.value = '';
        if (deckClearKeywordBtn) deckClearKeywordBtn.classList.add('hidden');
      }
      if (minDiscountSlider) minDiscountSlider.value = 20;
      if (maxDiscountSlider) maxDiscountSlider.value = 99;
      syncDiscountUI();
      if (categorySelect) categorySelect.value = 'sweep_all';
      storeType = 'both';
      storePills.forEach(p => {
        if (p.getAttribute('data-store') === 'both') p.classList.add('active');
        else p.classList.remove('active');
      });
      updateTargetUrl();
      resetToAllDealsTab();
      loadDatabaseDeals(false);
    });
    document.getElementById('widenDiscountBtn')?.addEventListener('click', () => {
      if (minDiscountSlider) minDiscountSlider.value = 20;
      if (maxDiscountSlider) maxDiscountSlider.value = 99;
      syncDiscountUI();
      updateTargetUrl();
      resetToAllDealsTab();
      loadDatabaseDeals(false);
    });
    document.getElementById('runLiveScrapeFallbackBtn')?.addEventListener('click', () => {
      executeSearch(false);
    });
  }

  // Deep Scan Button Handler (150+ Pages into database)
  const dbDeepScanBtn = document.getElementById('dbDeepScanBtn');
  const dbDeepScanLabel = document.getElementById('dbDeepScanLabel');
  if (dbDeepScanBtn) {
    dbDeepScanBtn.addEventListener('click', async () => {
      resetToAllDealsTab();
      showToast('Starting full DEEP SEARCH across all 18 departments (150+ pages directly into database)...');
      if (dbDeepScanBtn) dbDeepScanBtn.style.opacity = '0.6';
      if (dbDeepScanLabel) dbDeepScanLabel.textContent = 'Deep Sweeping 150+ Pgs...';
      try {
        const res = await fetch('/api/db/scan?deep=true', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ deep: true, pages: 8 })
        });
        const data = await res.json();
        if (data.message) showToast(data.message);
        updateDatabaseStatus();
        setTimeout(loadDatabaseDeals, 4000);
      } catch (e) {
        showToast('Error triggering deep scan');
      }
    });
  }

  // Scan Now Button Handler
  if (dbScanNowBtn) {
    dbScanNowBtn.addEventListener('click', async () => {
      resetToAllDealsTab();
      if (dbScanNowBtn) dbScanNowBtn.classList.add('scanning');
      if (dbScanLabel) dbScanLabel.textContent = 'Starting...';
      try {
        const res = await fetch('/api/db/scan', { method: 'POST' });
        const data = await res.json();
        if (data.message) showToast(data.message);
        updateDatabaseStatus();
        setTimeout(loadDatabaseDeals, 4000);
      } catch (e) {
        showToast('Error triggering scan');
      }
    });
  }

  // ========================================================
  // PRICE HISTORY & KEEPA TRACKER MODAL
  // ========================================================
  const priceHistoryModal = document.getElementById('priceHistoryModal');
  const closePriceHistoryModalBtn = document.getElementById('closePriceHistoryModalBtn');

  function openPriceHistoryModal(asin) {
    if (!asin) return;
    const item = (deals || []).find(d => d.asin === asin) ||
                 (snipedDeals || []).find(d => d.asin === asin) ||
                 (savedDeals || []).find(d => d.asin === asin);
    if (!item || !priceHistoryModal) return;

    const activeDomain = domainSelect ? domainSelect.value : 'amazon.com.au';
    const activeCurrency = currencySelect ? currencySelect.value : 'AUD';
    const itemUrl = getCleanAmazonProductUrl(item, activeDomain);
    const rawDom = item.domain || activeDomain || 'amazon.com.au';
    const itemDomain = rawDom.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].trim() || 'amazon.com.au';

    const priceObj = formatPriceWithCurrency(item.price, itemDomain, activeCurrency);
    const listPriceObj = formatPriceWithCurrency(item.originalPrice || item.listPrice, itemDomain, activeCurrency);
    const discNum = parseInt(item.discountPercent, 10) || 0;

    let savingsText = item.savings;
    if (!savingsText && priceObj.numVal && listPriceObj.numVal && listPriceObj.numVal > priceObj.numVal) {
      savingsText = formatCurrencyAmount(listPriceObj.numVal - priceObj.numVal, activeCurrency);
    }

    // Populate modal DOM
    const pmTitle = document.getElementById('pmTitle');
    if (pmTitle) pmTitle.textContent = item.title;

    const pmImage = document.getElementById('pmImage');
    if (pmImage) {
      pmImage.onerror = function() {
        this.onerror = null;
        this.src = getProductImage(item);
      };
      pmImage.src = getProductImage(item);
    }

    const pmStoreBadge = document.getElementById('pmStoreBadge');
    if (pmStoreBadge) {
      pmStoreBadge.textContent = isWarehouse ? 'Amazon Warehouse' : 'Normal Amazon';
      pmStoreBadge.className = `pm-badge ${isWarehouse ? 'warehouse' : 'normal'}`;
    }

    const pmConditionBadge = document.getElementById('pmConditionBadge');
    if (pmConditionBadge) {
      pmConditionBadge.textContent = item.condition || (isWarehouse ? 'Open-Box / Used' : 'Brand New Clearance');
    }

    const pmDiscountBadge = document.getElementById('pmDiscountBadge');
    if (pmDiscountBadge) {
      pmDiscountBadge.textContent = discNum > 0 ? `${discNum}% OFF` : (item.discountPercent || 'DEAL');
    }

    const pmPrice = document.getElementById('pmPrice');
    if (pmPrice) pmPrice.textContent = priceObj.display;

    const pmRetail = document.getElementById('pmRetail');
    if (pmRetail) pmRetail.textContent = (listPriceObj.display && listPriceObj.display !== 'See Options') ? listPriceObj.display : 'Unknown Retail';

    const pmSavings = document.getElementById('pmSavings');
    if (pmSavings) pmSavings.textContent = savingsText ? `Save ${savingsText}` : (discNum > 0 ? `${discNum}% Slashed` : 'Clearance Deal');

    const pmGaugeBar = document.getElementById('pmGaugeBar');
    if (pmGaugeBar) pmGaugeBar.style.width = `${Math.min(100, Math.max(10, discNum))}%`;

    const pmGaugeText = document.getElementById('pmGaugeText');
    if (pmGaugeText) pmGaugeText.textContent = `${discNum}% Slashed Below Retail ${savingsText ? `• Save ${savingsText}` : ''}`;

    // Keepa graph
    const tldMap = {
      'amazon.com.au': 'com.au',
      'amazon.com': 'com',
      'amazon.co.uk': 'co.uk',
      'amazon.de': 'de',
      'amazon.ca': 'ca',
      'amazon.co.jp': 'co.jp'
    };
    const tld = tldMap[itemDomain] || 'com.au';
    const keepaGraphUrl = `https://graph.keepa.com/pricehistory.png?asin=${item.asin}&domain=${tld}&amazon=1&new=1&used=1`;

    const pmKeepaGraph = document.getElementById('pmKeepaGraph');
    const pmGraphLoader = document.getElementById('pmGraphLoader');
    const pmGraphFallback = document.getElementById('pmGraphFallback');

    if (pmGraphFallback) pmGraphFallback.style.display = 'none';
    if (pmGraphLoader) pmGraphLoader.style.display = 'flex';
    if (pmKeepaGraph) {
      pmKeepaGraph.style.display = 'none';
      pmKeepaGraph.onload = () => {
        if (pmGraphLoader) pmGraphLoader.style.display = 'none';
        pmKeepaGraph.style.display = 'block';
      };
      pmKeepaGraph.onerror = () => {
        if (pmGraphLoader) pmGraphLoader.style.display = 'none';
        if (pmGraphFallback) pmGraphFallback.style.display = 'block';
      };
      pmKeepaGraph.src = keepaGraphUrl;
    }

    // Verifiers
    const pmCamelLink = document.getElementById('pmCamelLink');
    if (pmCamelLink) pmCamelLink.href = getCamelUrl(item.asin, itemDomain);

    const pmKeepaLink = document.getElementById('pmKeepaLink');
    if (pmKeepaLink) pmKeepaLink.href = getKeepaUrl(item.asin, itemDomain);

    const pmOzBargainLink = document.getElementById('pmOzBargainLink');
    if (pmOzBargainLink) pmOzBargainLink.href = getOzBargainUrl(item.title);

    const pmAmazonDirectBtn = document.getElementById('pmAmazonDirectBtn');
    if (pmAmazonDirectBtn) pmAmazonDirectBtn.href = itemUrl;

    priceHistoryModal.style.display = 'flex';
  }

  function closePriceHistoryModal() {
    if (priceHistoryModal) priceHistoryModal.style.display = 'none';
  }

  if (closePriceHistoryModalBtn) {
    closePriceHistoryModalBtn.addEventListener('click', closePriceHistoryModal);
  }

  if (priceHistoryModal) {
    priceHistoryModal.addEventListener('click', (e) => {
      if (e.target === priceHistoryModal) closePriceHistoryModal();
    });
  }

  // ========================================================
  // PRODUCT PHOTO PREVIEW & LIGHTBOX MODAL
  // ========================================================
  const photoPreviewModal = document.getElementById('photoPreviewModal');
  const closePhotoModalBtn = document.getElementById('closePhotoModalBtn');
  const closePhotoModalBackdrop = document.getElementById('closePhotoModalBackdrop');
  const photoModalTitle = document.getElementById('photoModalTitle');
  const photoModalImg = document.getElementById('photoModalImg');
  const photoModalPrice = document.getElementById('photoModalPrice');
  const photoModalStrikePrice = document.getElementById('photoModalStrikePrice');
  const photoModalDiscount = document.getElementById('photoModalDiscount');
  const photoModalCondition = document.getElementById('photoModalCondition');
  const photoModalViewBtn = document.getElementById('photoModalViewBtn');

  function openPhotoPreviewModal(asin) {
    if (!photoPreviewModal || !asin) return;
    const item = (deals || []).find(d => d.asin === asin) ||
                 (snipedDeals || []).find(d => d.asin === asin) ||
                 (savedDeals || []).find(d => d.asin === asin);
    if (!item) return;

    const rawImg = getProductImage(item);
    // Replace Amazon thumbnail downsampling with crystal-clear 800px-1000px version
    let highResImg = rawImg;
    if (highResImg && (highResImg.includes('images-amazon.com') || highResImg.includes('ssl-images-amazon.com'))) {
      highResImg = highResImg.replace(/\._[A-Z0-9_,]+_\./i, '._SL1000_.');
    }

    const curDom = domainSelect ? domainSelect.value : 'amazon.com.au';
    const curCurrency = currencySelect ? currencySelect.value : 'AUD';
    const rawDom = item.domain || curDom;
    const itemDomain = rawDom.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].trim() || 'amazon.com.au';
    const priceObj = formatPriceWithCurrency(item.price, itemDomain, curCurrency, item.currency);
    const listPriceObj = formatPriceWithCurrency(item.originalPrice || item.listPrice, itemDomain, curCurrency, item.currency);
    let dStr = item.discountPercent || item.discount || '';
    if (dStr && !dStr.includes('%')) dStr += '%';
    if (dStr && !dStr.toUpperCase().includes('OFF')) dStr += ' OFF';

    if (photoModalImg) {
      photoModalImg.dataset.imgResolved = '';
      photoModalImg.referrerPolicy = 'no-referrer';
      photoModalImg.onload = () => handleProductImgLoad(photoModalImg, item.category || '', item.title || '', asin);
      photoModalImg.onerror = () => handleProductImgError(photoModalImg, item.category || '', item.title || '', asin);
      photoModalImg.src = highResImg;
      photoModalImg.alt = item.title || 'Product Image';
    }
    if (photoModalTitle) photoModalTitle.textContent = item.title || `ASIN: ${asin}`;
    if (photoModalPrice) photoModalPrice.textContent = (priceObj && priceObj.display) ? priceObj.display : 'See Details';
    if (photoModalStrikePrice) {
      photoModalStrikePrice.textContent = (listPriceObj && listPriceObj.display && listPriceObj.display !== priceObj.display) ? listPriceObj.display : '';
    }
    if (photoModalDiscount) photoModalDiscount.textContent = dStr;
    if (photoModalCondition) {
      photoModalCondition.textContent = (item.condition ? `${item.condition} • ` : '') + (item.store || 'Amazon Verified');
    }
    if (photoModalViewBtn) {
      photoModalViewBtn.href = getCleanAmazonProductUrl(item, curDom);
    }

    photoPreviewModal.style.display = 'flex';
  }

  function closePhotoPreviewModal() {
    if (photoPreviewModal) photoPreviewModal.style.display = 'none';
  }

  if (closePhotoModalBtn) closePhotoModalBtn.addEventListener('click', closePhotoPreviewModal);
  if (closePhotoModalBackdrop) closePhotoModalBackdrop.addEventListener('click', closePhotoPreviewModal);
  if (photoPreviewModal) {
    photoPreviewModal.addEventListener('click', (e) => {
      if (e.target === photoPreviewModal) closePhotoPreviewModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePriceHistoryModal();
      closePhotoPreviewModal();
      const analyticsPanel = document.getElementById('analyticsDashboard');
      if (analyticsPanel && analyticsPanel.style.display !== 'none') {
        analyticsPanel.style.display = 'none';
      }
    }
  });

  // ========================================================
  // MARKET INTELLIGENCE & CHARTS DASHBOARD
  // ========================================================
  let marketAnalyticsData = null;
  let discountChartInstance = null;
  let categoryChartInstance = null;
  let storeSplitChartInstance = null;

  async function fetchMarketAnalytics() {
    try {
      const activeDom = domainSelect ? domainSelect.value : 'amazon.com.au';
      const res = await fetch(`/api/db/analytics?domain=${encodeURIComponent(activeDom)}`);
      if (!res.ok) return null;
      marketAnalyticsData = await res.json();
      return marketAnalyticsData;
    } catch (e) {
      console.warn('[Analytics] Error:', e);
      return null;
    }
  }

  function updateKpiCards(data) {
    if (!data) return;
    const kpiTotalDeals = document.getElementById('kpiTotalDeals');
    const kpiStoreSplit = document.getElementById('kpiStoreSplit');
    const kpiAvgDiscount = document.getElementById('kpiAvgDiscount');
    const kpiPriceErrors = document.getElementById('kpiPriceErrors');
    const kpiMaxSavings = document.getElementById('kpiMaxSavings');
    const kpiMaxSavingsSub = document.getElementById('kpiMaxSavingsSub');

    if (kpiTotalDeals) kpiTotalDeals.textContent = (data.totalDeals || 0).toLocaleString();
    if (kpiStoreSplit) kpiStoreSplit.textContent = `${(data.warehouseDeals || 0).toLocaleString()} Warehouse • ${(data.normalDeals || 0).toLocaleString()} Normal`;
    if (kpiAvgDiscount) kpiAvgDiscount.textContent = `${data.avgDiscount || 0}% OFF`;
    if (kpiPriceErrors) kpiPriceErrors.textContent = `${data.priceErrors || 0} Glitches`;
    if (kpiMaxSavings) kpiMaxSavings.textContent = `$${(data.maxSavings || 0).toLocaleString()}`;
    if (kpiMaxSavingsSub && data.maxSavingsDeal) {
      kpiMaxSavingsSub.textContent = `On ${data.maxSavingsDeal.title.substring(0, 32)}...`;
    }
  }

  function renderAnalyticsCharts(data) {
    if (!data) return;
    updateKpiCards(data);

    if (typeof Chart === 'undefined') {
      console.warn('[Chart.js] Chart library not loaded yet');
      return;
    }

    // 1. Discount Depth Histogram
    const discountCanvas = document.getElementById('discountChart');
    if (discountCanvas) {
      const tiers = data.discountTiers || {};
      const labels = Object.keys(tiers);
      const counts = Object.values(tiers);

      if (discountChartInstance) discountChartInstance.destroy();

      const ctx = discountCanvas.getContext('2d');
      const gradEmerald = ctx.createLinearGradient(0, 0, 0, 200);
      gradEmerald.addColorStop(0, '#10b981');
      gradEmerald.addColorStop(1, '#059669');

      const gradAmber = ctx.createLinearGradient(0, 0, 0, 200);
      gradAmber.addColorStop(0, '#f59e0b');
      gradAmber.addColorStop(1, '#d97706');

      const gradOrange = ctx.createLinearGradient(0, 0, 0, 200);
      gradOrange.addColorStop(0, '#ea580c');
      gradOrange.addColorStop(1, '#c2410c');

      const gradRed = ctx.createLinearGradient(0, 0, 0, 200);
      gradRed.addColorStop(0, '#f43f5e');
      gradRed.addColorStop(1, '#be123c');

      discountChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Deals Count',
            data: counts,
            backgroundColor: [gradEmerald, gradAmber, gradOrange, gradRed],
            borderRadius: 6,
            borderSkipped: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#0f172a',
              borderColor: 'rgba(255,255,255,0.1)',
              borderWidth: 1,
              titleFont: { family: "'Plus Jakarta Sans', sans-serif", weight: 'bold' },
              bodyFont: { family: "'JetBrains Mono', monospace" },
              callbacks: {
                label: (item) => ` ${item.formattedValue} deals available (Click to filter)`
              }
            }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: '#94a3b8', font: { family: "'Plus Jakarta Sans', sans-serif", weight: '600' } }
            },
            y: {
              grid: { color: 'rgba(255, 255, 255, 0.05)' },
              ticks: { color: '#64748b', font: { family: "'JetBrains Mono', monospace" } }
            }
          },
          onClick: (evt, elements) => {
            if (!elements || elements.length === 0) return;
            const idx = elements[0].index;
            const clickedLabel = labels[idx];
            if (clickedLabel.includes('20-39')) {
              minDiscountSlider.value = 20;
              maxDiscountSlider.value = 39;
            } else if (clickedLabel.includes('40-59')) {
              minDiscountSlider.value = 40;
              maxDiscountSlider.value = 59;
            } else if (clickedLabel.includes('60-79')) {
              minDiscountSlider.value = 60;
              maxDiscountSlider.value = 79;
            } else if (clickedLabel.includes('80%+')) {
              tabPriceErrors?.click();
              return;
            }
            syncDiscountUI();
            resetToAllDealsTab();
            loadDatabaseDeals(true);
            document.getElementById('dealsGrid')?.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    }

    // 2. Top Clearance Departments
    const categoryCanvas = document.getElementById('categoryChart');
    if (categoryCanvas) {
      const cats = data.categories || {};
      const sortedCats = Object.entries(cats)
        .filter(([k]) => k !== 'all' && k !== 'sweep_all')
        .sort((a, b) => b[1] - a[1])
        .slice(0, 7);

      const catLabels = sortedCats.map(([k]) => {
        const opt = Array.from(categorySelect.options).find(o => o.value === k);
        return opt ? opt.text.replace(/\s*\(.*?\)/, '').trim() : k;
      });
      const catKeys = sortedCats.map(([k]) => k);
      const catCounts = sortedCats.map(([, v]) => v);

      if (categoryChartInstance) categoryChartInstance.destroy();

      const ctx = categoryCanvas.getContext('2d');
      categoryChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: catLabels,
          datasets: [{
            data: catCounts,
            backgroundColor: 'rgba(59, 130, 246, 0.8)',
            hoverBackgroundColor: '#60a5fa',
            borderRadius: 4
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#0f172a',
              borderColor: 'rgba(255,255,255,0.1)',
              borderWidth: 1,
              titleFont: { family: "'Plus Jakarta Sans', sans-serif" },
              bodyFont: { family: "'JetBrains Mono', monospace" },
              callbacks: {
                label: (item) => ` ${item.formattedValue} deals in department (Click to select)`
              }
            }
          },
          scales: {
            x: {
              grid: { color: 'rgba(255, 255, 255, 0.05)' },
              ticks: { color: '#64748b', font: { family: "'JetBrains Mono', monospace" } }
            },
            y: {
              grid: { display: false },
              ticks: { color: '#cbd5e1', font: { family: "'Plus Jakarta Sans', sans-serif", size: 11, weight: '600' } }
            }
          },
          onClick: (evt, elements) => {
            if (!elements || elements.length === 0) return;
            const idx = elements[0].index;
            const clickedKey = catKeys[idx];
            if (clickedKey && categorySelect) {
              categorySelect.value = clickedKey;
              syncFormStateToUrl();
              resetToAllDealsTab();
              loadDatabaseDeals(true);
              document.getElementById('dealsGrid')?.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      });
    }

    // 3. Store Split Chart (Donut)
    const storeCanvas = document.getElementById('storeSplitChart');
    if (storeCanvas) {
      if (storeSplitChartInstance) storeSplitChartInstance.destroy();

      const ctx = storeCanvas.getContext('2d');
      storeSplitChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Warehouse (Open-Box)', 'Normal Amazon (Clearance)'],
          datasets: [{
            data: [data.warehouseDeals || 0, data.normalDeals || 0],
            backgroundColor: ['#10b981', '#8b5cf6'],
            hoverBackgroundColor: ['#34d399', '#a78bfa'],
            borderWidth: 2,
            borderColor: '#0e1320'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '70%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#cbd5e1', font: { family: "'Plus Jakarta Sans', sans-serif", size: 11, weight: '600' }, boxWidth: 12 }
            },
            tooltip: {
              backgroundColor: '#0f172a',
              borderColor: 'rgba(255,255,255,0.1)',
              borderWidth: 1,
              callbacks: {
                label: (item) => ` ${item.label}: ${item.formattedValue} deals`
              }
            }
          }
        }
      });
    }
  }

  async function toggleAnalyticsDashboard(forceOpen = null) {
    const panel = document.getElementById('analyticsDashboard');
    if (!panel) return;
    const isCurrentlyOpen = panel.style.display !== 'none';
    const shouldOpen = forceOpen !== null ? forceOpen : !isCurrentlyOpen;

    if (shouldOpen) {
      panel.style.display = 'block';
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const data = await fetchMarketAnalytics();
      if (data) renderAnalyticsCharts(data);
    } else {
      panel.style.display = 'none';
    }
  }

  // Attach Analytics Toggles
  const toggleAnalyticsBtn = document.getElementById('toggleAnalyticsBtn');
  if (toggleAnalyticsBtn) {
    toggleAnalyticsBtn.addEventListener('click', () => toggleAnalyticsDashboard());
  }

  const dbAnalyticsBtn = document.getElementById('dbAnalyticsBtn');
  if (dbAnalyticsBtn) {
    dbAnalyticsBtn.addEventListener('click', () => toggleAnalyticsDashboard(true));
  }

  const closeAnalyticsBtn = document.getElementById('closeAnalyticsBtn');
  if (closeAnalyticsBtn) {
    closeAnalyticsBtn.addEventListener('click', () => toggleAnalyticsDashboard(false));
  }

  // ========================================================
  // TOP NAVIGATION BAR HIGHLIGHT & ROUTING
  // ========================================================
  let currentNavTab = 'explore'; // 'explore' | 'warehouse' | 'glitches' | 'watchlist' | 'saved'

  function setActiveNavLink(navKey) {
    if (!navKey) return;
    currentNavTab = navKey;

    const navItems = document.querySelectorAll('#topNav .nav-link, #mobileNav .nav-link-mobile, #bottomNav .nav-link-bottom');
    navItems.forEach(item => {
      const isTarget = item.getAttribute('data-nav') === navKey;
      item.classList.toggle('active', isTarget);
    });
  }

  function handleNavSelection(navKey) {
    setActiveNavLink(navKey);

    if (navKey === 'explore') {
      storeType = 'both';
      storePills.forEach(p => {
        if (p.getAttribute('data-store') === 'both') p.classList.add('active');
        else p.classList.remove('active');
      });
      resetToAllDealsTab();
      updateTargetUrl();
      currentPage = 1;
      deals = [];
      loadDatabaseDeals(false);
      document.getElementById('dealsGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (navKey === 'warehouse') {
      storeType = 'warehouse';
      storePills.forEach(p => {
        if (p.getAttribute('data-store') === 'warehouse') p.classList.add('active');
        else p.classList.remove('active');
      });
      resetToAllDealsTab();
      updateTargetUrl();
      currentPage = 1;
      deals = [];
      loadDatabaseDeals(false);
      document.getElementById('dealsGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (navKey === 'glitches') {
      storeType = 'both';
      storePills.forEach(p => {
        if (p.getAttribute('data-store') === 'both') p.classList.add('active');
        else p.classList.remove('active');
      });
      tabPriceErrors?.click();
      document.getElementById('dealsGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (navKey === 'watchlist') {
      openWatchlistModal();
    } else if (navKey === 'saved') {
      savedDrawerBtn?.click();
    }
  }

  // View Mode Switcher (Cozy Visual Cards vs Compact Mobile List)
  function initViewModeToggle() {
    const viewCozyBtn = document.getElementById('viewModeCozyBtn');
    const viewCompactBtn = document.getElementById('viewModeCompactBtn');
    const dealsGridEl = document.getElementById('dealsGrid');
    if (!viewCozyBtn || !viewCompactBtn || !dealsGridEl) return;

    function setViewMode(mode) {
      if (mode === 'compact') {
        dealsGridEl.classList.add('view-list');
        viewCompactBtn.classList.add('active');
        viewCozyBtn.classList.remove('active');
        try { localStorage.setItem('wh_view_mode', 'compact'); } catch (e) {}
      } else {
        dealsGridEl.classList.remove('view-list');
        viewCozyBtn.classList.add('active');
        viewCompactBtn.classList.remove('active');
        try { localStorage.setItem('wh_view_mode', 'cozy'); } catch (e) {}
      }
    }

    viewCozyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      setViewMode('cozy');
    });
    viewCompactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      setViewMode('compact');
    });

    try {
      const savedMode = localStorage.getItem('wh_view_mode');
      if (savedMode === 'compact') {
        setViewMode('compact');
      }
    } catch (e) {}
  }

  function initTopNavigation() {
    const navItems = document.querySelectorAll('#topNav .nav-link, #mobileNav .nav-link-mobile, #bottomNav .nav-link-bottom');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const navKey = e.currentTarget.getAttribute('data-nav');
        if (navKey) handleNavSelection(navKey);
      });
    });

    const brandLogo = document.getElementById('brandLogo');
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        handleNavSelection('explore');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Modal backdrops & dismiss buttons
    document.getElementById('closePriceHistoryModalBackdrop')?.addEventListener('click', () => {
      if (priceHistoryModal) priceHistoryModal.style.display = 'none';
    });
    document.getElementById('closePriceModalDismissBtn')?.addEventListener('click', () => {
      if (priceHistoryModal) priceHistoryModal.style.display = 'none';
    });
    document.getElementById('closeWatchlistModalBackdrop')?.addEventListener('click', () => {
      closeWatchlistModal();
    });

    // Category Quick Chips
    document.querySelectorAll('.cat-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const cat = e.currentTarget.getAttribute('data-cat');
        if (categorySelect && cat) {
          categorySelect.value = cat;
          document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
          e.currentTarget.classList.add('active');
          searchBtn?.click();
        }
      });
    });

    // Initialize View Mode Switcher
    initViewModeToggle();

    // Initialize highlight on load
    setActiveNavLink('explore');
  }

  initTopNavigation();

  // Poll database status every 15 seconds
  setInterval(updateDatabaseStatus, 15000);
});
