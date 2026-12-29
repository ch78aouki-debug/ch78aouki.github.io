/* ============================================================
   RF Fashion — Red Luxury Catalog + All 69 Wilayas & 1,541 Communes
   + Live Color Variants + Smart Flood-Fill Try-On + Ad Pixels
   Persistent storage via IndexedDB (with localStorage fallback)
   ============================================================ */

const DB_NAME = 'ProvaStyleDB';
const DB_VERSION = 1;
const STORE_KEY = 'state';

const PRESET_COLORS = [
  { name: 'أسود', hex: '#1c1c1e' },
  { name: 'أبيض', hex: '#f7f7f7' },
  { name: 'أحمر', hex: '#c1121f' },
  { name: 'عنابي', hex: '#6f1d28' },
  { name: 'وردي', hex: '#e8799e' },
  { name: 'أزرق', hex: '#2563eb' },
  { name: 'كحلي', hex: '#1e3a5f' },
  { name: 'سماوي', hex: '#38bdf8' },
  { name: 'أخضر', hex: '#1b8a5a' },
  { name: 'زمردي', hex: '#065f46' },
  { name: 'بيج', hex: '#d8c3a5' },
  { name: 'بني', hex: '#6b4423' },
  { name: 'رمادي', hex: '#6b7280' },
  { name: 'أصفر', hex: '#eab308' },
  { name: 'بنفسجي', hex: '#7c3aed' },
  { name: 'برتقالي', hex: '#ea580c' },
];

const DEFAULT_CATEGORIES = [
  { id: 'cat-embroidered', name: 'أزياء نسائية مطرزة', icon: '✨' },
  { id: 'cat-dresses', name: 'فساتين ومناسبات', icon: '👗' },
  { id: 'cat-caftan', name: 'قفطان وجلابة', icon: '👘' },
  { id: 'cat-casual', name: 'ملابس يومية وكاجوال', icon: '👚' },
  { id: 'cat-abaya', name: 'عبايات وحجاب', icon: '🧕' },
  { id: 'cat-accessories', name: 'إكسسوارات وحقائب', icon: '👜' },
  { id: 'cat-shoes', name: 'أحذية', icon: '👠' },
];

// Official 69 Algerian Wilayas (01–58 + 11 new wilayas 59–69 added under Law 26-06)
const ALGERIA_WILAYAS = [
  { code: '01', name: 'أدرار' },
  { code: '02', name: 'الشلف' },
  { code: '03', name: 'الأغواط' },
  { code: '04', name: 'أم البواقي' },
  { code: '05', name: 'باتنة' },
  { code: '06', name: 'بجاية' },
  { code: '07', name: 'بسكرة' },
  { code: '08', name: 'بشار' },
  { code: '09', name: 'البليدة' },
  { code: '10', name: 'البويرة' },
  { code: '11', name: 'تمنراست' },
  { code: '12', name: 'تبسة' },
  { code: '13', name: 'تلمسان' },
  { code: '14', name: 'تيارت' },
  { code: '15', name: 'تيزي وزو' },
  { code: '16', name: 'الجزائر' },
  { code: '17', name: 'الجلفة' },
  { code: '18', name: 'جيجل' },
  { code: '19', name: 'سطيف' },
  { code: '20', name: 'سعيدة' },
  { code: '21', name: 'سكيكدة' },
  { code: '22', name: 'سيدي بلعباس' },
  { code: '23', name: 'عنابة' },
  { code: '24', name: 'قالمة' },
  { code: '25', name: 'قسنطينة' },
  { code: '26', name: 'المدية' },
  { code: '27', name: 'مستغانم' },
  { code: '28', name: 'المسيلة' },
  { code: '29', name: 'معسكر' },
  { code: '30', name: 'ورقلة' },
  { code: '31', name: 'وهران' },
  { code: '32', name: 'البيض' },
  { code: '33', name: 'إليزي' },
  { code: '34', name: 'برج بوعريريج' },
  { code: '35', name: 'بومرداس' },
  { code: '36', name: 'الطارف' },
  { code: '37', name: 'تندوف' },
  { code: '38', name: 'تيسمسيلت' },
  { code: '39', name: 'الوادي' },
  { code: '40', name: 'خنشلة' },
  { code: '41', name: 'سوق أهراس' },
  { code: '42', name: 'تيبازة' },
  { code: '43', name: 'ميلة' },
  { code: '44', name: 'عين الدفلى' },
  { code: '45', name: 'النعامة' },
  { code: '46', name: 'عين تموشنت' },
  { code: '47', name: 'غرداية' },
  { code: '48', name: 'غليزان' },
  { code: '49', name: 'تيميمون' },
  { code: '50', name: 'برج باجي مختار' },
  { code: '51', name: 'أولاد جلال' },
  { code: '52', name: 'بني عباس' },
  { code: '53', name: 'عين صالح' },
  { code: '54', name: 'عين قزام' },
  { code: '55', name: 'تقرت' },
  { code: '56', name: 'جانت' },
  { code: '57', name: 'المغير' },
  { code: '58', name: 'المنيعة' },
  { code: '59', name: 'أفلو' },
  { code: '60', name: 'بريكة' },
  { code: '61', name: 'القنطرة' },
  { code: '62', name: 'بئر العاتر' },
  { code: '63', name: 'العريشة' },
  { code: '64', name: 'قصر الشلالة' },
  { code: '65', name: 'عين وسارة' },
  { code: '66', name: 'مسعد' },
  { code: '67', name: 'قصر البخاري' },
  { code: '68', name: 'بوسعادة' },
  { code: '69', name: 'الأبيض سيدي الشيخ' },
];

const ORDER_STATUS_LABELS = {
  pending: '⏳ قيد الانتظار',
  confirmed: '✅ مؤكد',
  shipping: '🚚 قيد التوصيل',
  delivered: '🎉 تم التسليم',
  cancelled: '✕ ملغى',
};

const DEFAULT_STATE = {
  settings: {
    brandName: 'RF Fashion',
    brandTagline: 'جرّبها قبل ما تشراها',
    monogram: 'RF',
    logoImage: '',
    currency: 'د.ج',
    whatsapp: '',
    facebookUrl: '',
    instagramUrl: '',
    tiktokUrl: '',
    metaPixelId: '',
    tiktokPixelId: '',
    aiEndpoint: '',
    aiApiKey: '',
    emptySlotsCount: 6,
    deliveryHomeFee: 600,
    deliveryDeskFee: 400,
  },
  categories: structuredClone(DEFAULT_CATEGORIES),
  // Left intentionally EMPTY so the owner adds their own products!
  products: [],
  orders: [],
  wishlist: [],
};

// Runtime UI state
let state = structuredClone(DEFAULT_STATE);
let activeCategoryId = 'all';
let activeOrderStatusFilter = 'all';
let searchQuery = '';
let sortMode = 'newest';
let wishlistOnly = false;
let adminMode = true;
let pendingProductImage = '';
let pendingLogoImage = '';
let pendingColorVariants = [];
let pendingVariantUploadIdx = -1;
let cardSelectedColors = {}; // productId -> color index
let cameraStream = null;
let loadedMetaPixelId = '';
let loadedTikTokPixelId = '';
const recolorCache = new Map();

// Try-on studio runtime state
const tryOn = {
  mode: 'live', // 'live' | 'photo'
  clientImg: null,
  garmentImg: null,
  garmentProcessedCanvas: null,
  garmentNoBgCanvas: null, // cached bg-removed base garment before color tint
  warpCanvas: null, // single offscreen buffer to eliminate stacked layer seams
  activeProductId: '',
  activeColorIndex: -1, // -1 = original photo color
  activeColorHex: '',
  activeColorName: 'الأصلي',
  x: 360,
  y: 500,
  scale: 1,
  widthFactor: 1,
  heightFactor: 1,
  rotate: 0,
  opacity: 0.98,
  removeBg: true,
  bgTolerance: 42,
  neckBlend: 12,
  brightness: 100,
  contrast: 100,
  saturation: 100,
  glow: 0,
  compareBefore: false,
  dragging: false,
  dragOffsetX: 0,
  dragOffsetY: 0,
  // Live Video Mirror state
  liveStream: null,
  liveRunning: false,
  facingMode: 'user',
  mirrorFlip: true,
  showGuide: true,
  rafId: null,
  // Optional AI Pose Tracking (MediaPipe PoseLandmarker lazy-loaded on demand)
  autoTrack: true,
  bodyWarp: true,
  autoLightMatch: true,
  poseLandmarker: null,
  poseLoading: false,
  lastVideoTime: -1,
  smoothPose: null,
  ambientBrightness: 100,
  aiResultImg: null,
  aiGenerating: false,
};

/* ---------------- IndexedDB Persistence ---------------- */
function openDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('app')) {
        db.createObjectStore('app');
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadState() {
  try {
    const db = await openDB();
    const saved = await new Promise((resolve, reject) => {
      const tx = db.transaction('app', 'readonly');
      const req = tx.objectStore('app').get(STORE_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    if (saved && saved.categories && saved.settings) {
      state = {
        ...structuredClone(DEFAULT_STATE),
        ...saved,
        settings: { ...DEFAULT_STATE.settings, ...(saved.settings || {}) },
      };
      // Seamless brand migration from old default name to RF Fashion
      if (state.settings.brandName === 'بروفة ستايل' || state.settings.brandName === 'Prova Style') {
        state.settings.brandName = 'RF Fashion';
      }
      if (!state.settings.monogram || state.settings.monogram === 'YK') {
        state.settings.monogram = 'RF';
      }
      return;
    }
  } catch (_) {
    // Fallback to localStorage
    try {
      const raw = localStorage.getItem('provaStyleState');
      if (raw) {
        const parsed = JSON.parse(raw);
        state = {
          ...structuredClone(DEFAULT_STATE),
          ...parsed,
          settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
        };
      }
    } catch (__) { /* ignore */ }
  }
}

async function saveState() {
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('app', 'readwrite');
      const req = tx.objectStore('app').put(state, STORE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (_) {
    try {
      localStorage.setItem('provaStyleState', JSON.stringify(state));
    } catch (__) {
      showToast('تنبيه: الذاكرة ممتلئة، صدّر نسخة احتياطية أو صغّر حجم الصور.');
    }
  }
}

/* ---------------- Helpers ---------------- */
function $(id) {
  return document.getElementById(id);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function formatPrice(val) {
  const num = Number(val) || 0;
  return `${num.toLocaleString('fr-DZ')} ${state.settings.currency}`;
}

function getCategoryById(id) {
  return state.categories.find((c) => c.id === id);
}

let toastTimer;
function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function readFileAsDataURL(file, maxWidth = 1000, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/* ---------------- View Switching ---------------- */
function switchView(viewName) {
  document.querySelectorAll('.app-view').forEach((v) => v.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
  const viewEl = $(`view-${viewName}`);
  const tabBtn = document.querySelector(`.tab-btn[data-view="${viewName}"]`);
  if (viewEl) viewEl.classList.add('active');
  if (tabBtn) tabBtn.classList.add('active');
  if (viewName === 'tryon') {
    refreshTryOnProductSelect();
    renderLiveGarmentStrip();
    renderTryOnCanvas();
  } else {
    stopLiveCamera();
    stopCamera();
  }
  if (viewName === 'orders') renderOrdersView();
  if (viewName === 'categories') renderCategoriesManager();
  if (viewName === 'settings') populateSettingsForm();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------- Marketing Attribution & Pixels ---------------- */
function captureTrafficSource() {
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = (params.get('utm_source') || '').toLowerCase();
    const utmCampaign = params.get('utm_campaign') || '';
    const fbclid = params.get('fbclid');
    const ttclid = params.get('ttclid');
    const ref = (document.referrer || '').toLowerCase();

    let source = '';
    if (utmSource.includes('tiktok') || ttclid || ref.includes('tiktok.com')) source = 'tiktok';
    else if (utmSource.includes('insta') || utmSource === 'ig' || ref.includes('instagram.com')) source = 'instagram';
    else if (utmSource.includes('fb') || utmSource.includes('facebook') || fbclid || ref.includes('facebook.com') || ref.includes('fb.com')) source = 'facebook';
    else if (utmSource) source = utmSource;

    if (source) {
      sessionStorage.setItem('rf_source', source);
      if (utmCampaign) sessionStorage.setItem('rf_campaign', utmCampaign);
    }
  } catch (_) { /* ignore */ }
}

function getTrafficSource() {
  try {
    return {
      source: sessionStorage.getItem('rf_source') || 'direct',
      campaign: sessionStorage.getItem('rf_campaign') || '',
    };
  } catch (_) {
    return { source: 'direct', campaign: '' };
  }
}

function formatSourceBadge(source) {
  const map = {
    facebook: { label: '📘 فيسبوك', cls: 'facebook' },
    instagram: { label: '📸 إنستغرام', cls: 'instagram' },
    tiktok: { label: '🎵 تيك توك', cls: 'tiktok' },
    direct: { label: '🌐 مباشر', cls: '' },
  };
  const info = map[source] || { label: `📣 ${escapeHtml(source)}`, cls: '' };
  return `<span class="source-badge ${info.cls}">${info.label}</span>`;
}

function initAdPixels() {
  const metaId = (state.settings.metaPixelId || '').trim();
  const ttId = (state.settings.tiktokPixelId || '').trim();

  if (metaId && /^\d{6,20}$/.test(metaId) && loadedMetaPixelId !== metaId) {
    loadedMetaPixelId = metaId;
    try {
      if (!window.fbq) {
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
      }
      window.fbq('init', metaId);
      window.fbq('track', 'PageView');
    } catch (_) { /* ignore offline */ }
  }

  if (ttId && /^[A-Za-z0-9]{6,32}$/.test(ttId) && loadedTikTokPixelId !== ttId) {
    loadedTikTokPixelId = ttId;
    try {
      !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
      ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
      ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
      for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
      ttq.load=function(e){var n="https://analytics.tiktok.com/i18n/pixel/events.js";
      var o=d.createElement("script");o.async=!0;o.src=n+"?sdkid="+e+"&lib="+t;
      var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
      ttq.load(ttId);ttq.page();}(window,document,'ttq');
    } catch (_) { /* ignore offline */ }
  }
}

function trackAdEvent(eventName, payload = {}) {
  try {
    if (window.fbq && loadedMetaPixelId) {
      window.fbq('track', eventName, payload);
    }
    if (window.ttq && loadedTikTokPixelId) {
      const map = {
        ViewContent: 'ViewContent',
        InitiateCheckout: 'InitiateCheckout',
        Purchase: 'CompletePayment',
      };
      window.ttq.track(map[eventName] || eventName, payload);
    }
  } catch (_) { /* ignore */ }
}

/* ---------------- Color Variants & Live Fabric Recoloring ---------------- */
function colorNameToHex(name) {
  const clean = String(name || '').trim().toLowerCase();
  const hit = PRESET_COLORS.find((c) => c.name.toLowerCase() === clean);
  if (hit) return hit.hex;
  if (/^#[0-9a-f]{6}$/i.test(clean)) return clean;
  if (clean.includes('أحم') || clean.includes('احم') || clean.includes('red') || clean.includes('rouge')) return '#c1121f';
  if (clean.includes('أسو') || clean.includes('اسو') || clean.includes('black') || clean.includes('noir')) return '#1c1c1e';
  if (clean.includes('أبي') || clean.includes('ابي') || clean.includes('white') || clean.includes('blanc')) return '#f5f5f5';
  if (clean.includes('أزر') || clean.includes('ازر') || clean.includes('blue') || clean.includes('bleu')) return '#2563eb';
  if (clean.includes('كحل') || clean.includes('navy')) return '#1e3a5f';
  if (clean.includes('أخض') || clean.includes('اخض') || clean.includes('green') || clean.includes('vert')) return '#1b8a5a';
  if (clean.includes('ورد') || clean.includes('pink') || clean.includes('rose')) return '#e8799e';
  if (clean.includes('بيج') || clean.includes('beige')) return '#d8c3a5';
  if (clean.includes('رماد') || clean.includes('gris') || clean.includes('grey')) return '#6b7280';
  if (clean.includes('بنفس') || clean.includes('violet') || clean.includes('purple')) return '#7c3aed';
  if (clean.includes('أصف') || clean.includes('اصف') || clean.includes('yellow') || clean.includes('jaune')) return '#eab308';
  if (clean.includes('بن') || clean.includes('brown') || clean.includes('marron')) return '#6b4423';
  if (clean.includes('برتق') || clean.includes('orange')) return '#ea580c';
  if (clean.includes('عناب') || clean.includes('bordeaux') || clean.includes('grenat')) return '#6f1d28';
  return '#c1121f';
}

function getProductColors(p) {
  if (!p) return [];
  if (Array.isArray(p.colorVariants) && p.colorVariants.length > 0) {
    return p.colorVariants.map((v) => ({
      name: v.name || 'لون',
      hex: v.hex || colorNameToHex(v.name),
      image: v.image || '',
    }));
  }
  if (Array.isArray(p.colors) && p.colors.length > 0) {
    return p.colors.map((name) => ({
      name: String(name).trim(),
      hex: colorNameToHex(name),
      image: '',
    }));
  }
  return [];
}

function hexToRgb(hex) {
  const clean = (hex || '#c1121f').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function applyFabricTintToCanvas(srcCanvas, targetHex, bgRemovedOnly = false) {
  const w = srcCanvas.width;
  const h = srcCanvas.height;
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const octx = out.getContext('2d');
  octx.drawImage(srcCanvas, 0, 0);
  if (!targetHex) return out;

  const { r: tr, g: tg, b: tb } = hexToRgb(targetHex);
  const tLum = (0.299 * tr + 0.587 * tg + 0.114 * tb) / 255;

  const imgData = octx.getImageData(0, 0, w, h);
  const d = imgData.data;

  // Luminance-preserving colorization: keeps fabric folds, weave, highlights & shadows natural
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a < 10) continue;
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Skip near-white pixels ONLY when we didn't remove background yet (protects white backdrops on product cards)
    if (!bgRemovedOnly && lum > 0.94 && Math.abs(r - g) < 12 && Math.abs(g - b) < 12) continue;

    // Blend garment luminance smoothly with target fabric dye
    let nr;
    let ng;
    let nb;
    if (tLum < 0.16) {
      // Dark dyes (black / deep navy)
      const factor = 0.25 + lum * 0.62;
      nr = tr * 0.55 + (lum * 165) * 0.45 * factor;
      ng = tg * 0.55 + (lum * 165) * 0.45 * factor;
      nb = tb * 0.55 + (lum * 165) * 0.45 * factor;
    } else if (tLum > 0.88) {
      // Light dyes (white / cream)
      const lBoost = Math.min(255, Math.round(145 + lum * 110));
      nr = lBoost * 0.82 + tr * 0.18;
      ng = lBoost * 0.82 + tg * 0.18;
      nb = lBoost * 0.82 + tb * 0.18;
    } else {
      // Vibrant & mid-tone fabrics (multiply + soft screen for natural highlights)
      const fold = 0.35 + lum * 0.95;
      nr = Math.min(255, tr * fold);
      ng = Math.min(255, tg * fold);
      nb = Math.min(255, tb * fold);
    }

    d[i] = Math.round(r * 0.15 + nr * 0.85);
    d[i + 1] = Math.round(g * 0.15 + ng * 0.85);
    d[i + 2] = Math.round(b * 0.15 + nb * 0.85);
  }
  octx.putImageData(imgData, 0, 0);
  return out;
}

async function getRecoloredPreviewUrl(baseImageUrl, targetHex) {
  const key = `${baseImageUrl.slice(-48)}|${targetHex}`;
  if (recolorCache.has(key)) return recolorCache.get(key);
  const img = await loadImage(baseImageUrl);
  const maxDim = 560;
  const s = Math.min(1, maxDim / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(img.width * s));
  c.height = Math.max(1, Math.round(img.height * s));
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const tinted = applyFabricTintToCanvas(c, targetHex, false);
  const url = tinted.toDataURL('image/jpeg', 0.86);
  recolorCache.set(key, url);
  return url;
}

/* ---------------- Rendering ---------------- */
function renderSocialLinksRow(containerId) {
  const el = $(containerId);
  if (!el) return;
  const links = [];
  if (state.settings.facebookUrl) links.push({ url: state.settings.facebookUrl, label: '📘 فيسبوك' });
  if (state.settings.instagramUrl) links.push({ url: state.settings.instagramUrl, label: '📸 إنستغرام' });
  if (state.settings.tiktokUrl) links.push({ url: state.settings.tiktokUrl, label: '🎵 تيك توك' });
  if (links.length === 0) {
    el.classList.add('hidden');
    el.innerHTML = '';
    return;
  }
  el.classList.remove('hidden');
  el.innerHTML = links
    .map((l) => `<a class="social-pill" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${l.label}</a>`)
    .join('');
}

function renderBrandingAndStats() {
  $('brandTitle').textContent = state.settings.brandName;
  $('brandTagline').textContent = state.settings.brandTagline;
  const heroBrand = $('heroBrandName');
  if (heroBrand) heroBrand.textContent = state.settings.brandName;
  const footerBrand = $('footerBrand');
  if (footerBrand) footerBrand.textContent = state.settings.brandName;

  const logoSrc = state.settings.logoImage || 'rf-logo.jpg';
  const logoEl = $('brandMonogram');
  logoEl.innerHTML = `<img src="${logoSrc}" alt="${escapeHtml(state.settings.brandName)}" />`;
  const heroLogoImg = $('heroLogoImg');
  if (heroLogoImg) heroLogoImg.src = logoSrc;
  document.title = `${state.settings.brandName} | ${state.settings.brandTagline}`;

  $('statCategories').textContent = state.categories.length;
  $('statProducts').textContent = state.products.length;
  $('statCurrency').textContent = state.settings.currency;

  const badge = $('wishlistBadge');
  badge.textContent = state.wishlist.length;
  badge.classList.toggle('hidden', state.wishlist.length === 0);

  const pendingOrders = (state.orders || []).filter((o) => o.status === 'pending').length;
  const ordersBadge = $('ordersBadge');
  if (ordersBadge) {
    ordersBadge.textContent = pendingOrders;
    ordersBadge.classList.toggle('hidden', pendingOrders === 0);
  }

  $('tryOnEngineStatus').textContent = state.settings.aiEndpoint
    ? 'متصل بخادم AI خارجي'
    : (window.location.protocol.startsWith('http') ? 'جاهز: بروفة AI مجانية (IDM-VTON)' : 'الوضع المباشر المحلي نشط');

  renderSocialLinksRow('socialLinksHero');
  renderSocialLinksRow('socialLinksFooter');
}

function renderCategoriesStrip() {
  const strip = $('categoriesStrip');
  const counts = {};
  state.products.forEach((p) => {
    counts[p.categoryId] = (counts[p.categoryId] || 0) + 1;
  });

  const allActive = activeCategoryId === 'all' ? 'active' : '';
  let html = `
    <button class="cat-pill ${allActive}" data-cat="all" type="button">
      <span>🌟</span>
      <span>الكل</span>
      <span class="cat-count">${state.products.length}</span>
    </button>
  `;

  state.categories.forEach((cat) => {
    const active = activeCategoryId === cat.id ? 'active' : '';
    const count = counts[cat.id] || 0;
    html += `
      <button class="cat-pill ${active}" data-cat="${escapeHtml(cat.id)}" type="button">
        <span>${escapeHtml(cat.icon || '🏷️')}</span>
        <span>${escapeHtml(cat.name)}</span>
        <span class="cat-count">${count}</span>
      </button>
    `;
  });

  strip.innerHTML = html;

  const currentCat = activeCategoryId === 'all' ? null : getCategoryById(activeCategoryId);
  $('breadcrumbCurrent').textContent = wishlistOnly
    ? 'المفضلة'
    : currentCat
      ? currentCat.name
      : 'الكل';
}

function getFilteredProducts() {
  let list = [...state.products];

  if (wishlistOnly) {
    list = list.filter((p) => state.wishlist.includes(p.id));
  } else if (activeCategoryId !== 'all') {
    list = list.filter((p) => p.categoryId === activeCategoryId);
  }

  const q = searchQuery.trim().toLowerCase();
  if (q) {
    list = list.filter((p) => {
      const catName = getCategoryById(p.categoryId)?.name || '';
      return (
        (p.name || '').toLowerCase().includes(q) ||
        (p.desc || '').toLowerCase().includes(q) ||
        catName.toLowerCase().includes(q)
      );
    });
  }

  if (sortMode === 'price-asc') list.sort((a, b) => (a.price || 0) - (b.price || 0));
  else if (sortMode === 'price-desc') list.sort((a, b) => (b.price || 0) - (a.price || 0));
  else if (sortMode === 'name') list.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar'));
  else list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  return list;
}

function renderProductsGrid() {
  const grid = $('productsGrid');
  const list = getFilteredProducts();
  $('wishlistFilterBanner').classList.toggle('hidden', !wishlistOnly);

  let html = '';

  list.forEach((p) => {
    const cat = getCategoryById(p.categoryId);
    const wished = state.wishlist.includes(p.id);
    const hasDiscount = p.oldPrice && Number(p.oldPrice) > Number(p.price);
    const pct = hasDiscount ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
    const stockMap = { available: '', limited: 'كمية محدودة', out: 'نفدت الكمية' };
    const stockLabel = stockMap[p.stock] || '';
    const colors = getProductColors(p);
    const activeIdx = cardSelectedColors[p.id] ?? -1;
    const chosenColor = activeIdx >= 0 ? colors[activeIdx] : null;
    const displayImg = chosenColor?.image || p.image;

    html += `
      <article class="product-card" data-id="${escapeHtml(p.id)}">
        <div class="product-media" data-action="detail" data-id="${escapeHtml(p.id)}">
          ${
            displayImg
              ? `<img src="${displayImg}" alt="${escapeHtml(p.name)}" loading="lazy" data-card-img="${escapeHtml(p.id)}" />`
              : `<div class="no-img-box">${escapeHtml(cat?.icon || '👗')}</div>`
          }
          ${hasDiscount ? `<span class="discount-badge">-${pct}%</span>` : ''}
          ${stockLabel ? `<span class="stock-badge">${stockLabel}</span>` : ''}
          <button class="wish-btn" type="button" data-action="wish" data-id="${escapeHtml(p.id)}" aria-label="إضافة للمفضلة">
            ${wished ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="product-body">
          <div class="product-cat-label">${escapeHtml(cat?.icon || '')} ${escapeHtml(cat?.name || 'غير مصنّف')}</div>
          <h3 class="product-title" data-action="detail" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
          ${
            colors.length
              ? `<div class="color-swatch-row">
                  ${colors
                    .map(
                      (c, idx) =>
                        `<button type="button" class="color-swatch-dot sm ${activeIdx === idx ? 'active' : ''}" style="background:${escapeHtml(c.hex)}" data-action="pick-card-color" data-id="${escapeHtml(p.id)}" data-cidx="${idx}" title="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}"></button>`
                    )
                    .join('')}
                </div>`
              : ''
          }
          <div class="price-row">
            <span class="price-current">${formatPrice(p.price)}</span>
            ${hasDiscount ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
          </div>
          <div class="product-actions">
            <button class="btn btn-buy" type="button" data-action="buy" data-id="${escapeHtml(p.id)}">
              🛒 اشتري
            </button>
            <button class="btn btn-accent" type="button" data-action="tryon" data-id="${escapeHtml(p.id)}">
              🪞 جرّبها
            </button>
          </div>
          <div class="product-actions">
            <button class="btn btn-soft" type="button" data-action="detail" data-id="${escapeHtml(p.id)}">
              التفاصيل الكاملة
            </button>
          </div>
          <div class="admin-card-actions admin-only">
            <button class="btn btn-ghost" type="button" data-action="edit" data-id="${escapeHtml(p.id)}">✏️ تعديل</button>
            <button class="btn btn-danger" type="button" data-action="delete" data-id="${escapeHtml(p.id)}">🗑️ حذف</button>
          </div>
        </div>
      </article>
    `;
  });

  // Render EMPTY product slots in Admin Mode (so the user sees ready empty places to add items!)
  if (adminMode && !wishlistOnly && !searchQuery.trim()) {
    const targetSlots = Number(state.settings.emptySlotsCount) || 6;
    const emptyCount = list.length === 0 ? targetSlots : 1;
    const currentCat = activeCategoryId === 'all' ? null : getCategoryById(activeCategoryId);
    const labelCat = currentCat ? `في «${currentCat.name}»` : 'في الكتالوج';

    for (let i = 0; i < emptyCount; i++) {
      const slotNumber = list.length + i + 1;
      html += `
        <div class="empty-slot-card" role="button" tabindex="0" data-action="add-slot" data-cat="${escapeHtml(activeCategoryId)}">
          <div class="slot-plus">＋</div>
          <h4>${list.length === 0 ? `مكان منتج فارغ #${slotNumber}` : 'أضف منتجاً آخر'}</h4>
          <span>اضغط لإضافة منتج ${escapeHtml(labelCat)}</span>
        </div>
      `;
    }
  }

  // Empty state for Customer View
  if (list.length === 0 && (!adminMode || wishlistOnly || searchQuery.trim())) {
    html = `
      <div class="customer-empty-state">
        <div class="empty-emoji">${wishlistOnly ? '❤️' : '🛍️'}</div>
        <h3>${wishlistOnly ? 'قائمة المفضلة فارغة حالياً' : 'لا توجد منتجات في هذا القسم بعد'}</h3>
        <p class="muted">${
          wishlistOnly
            ? 'اضغط على القلب فوق أي منتج لحفظه هنا.'
            : 'هذا الصنف جاهز ومخصّص — سيتم إضافة المنتجات قريباً.'
        }</p>
      </div>
    `;
  }

  grid.innerHTML = html;
}

function renderCategoriesManager() {
  const container = $('categoriesManagerGrid');
  if (state.categories.length === 0) {
    container.innerHTML = '<div class="card"><p class="muted">لا توجد أصناف حالياً. أضف أول صنف من الأعلى.</p></div>';
    return;
  }

  container.innerHTML = state.categories
    .map((cat) => {
      const count = state.products.filter((p) => p.categoryId === cat.id).length;
      return `
        <div class="cat-manager-card">
          <div class="cat-manager-info">
            <div class="cat-manager-icon">${escapeHtml(cat.icon || '🏷️')}</div>
            <div>
              <strong>${escapeHtml(cat.name)}</strong>
              <div class="muted">${count} منتج مضاف</div>
            </div>
          </div>
          <div class="cat-manager-actions">
            <button class="btn btn-soft btn-sm" type="button" data-cat-action="rename" data-id="${escapeHtml(cat.id)}">✏️</button>
            <button class="btn btn-danger btn-sm" type="button" data-cat-action="delete" data-id="${escapeHtml(cat.id)}">🗑️</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderAll() {
  document.body.classList.toggle('customer-mode', !adminMode);
  $('modeIcon').textContent = adminMode ? '🛠️' : '👀';
  $('modeLabel').textContent = adminMode ? 'وضع الإدارة' : 'معاينة الزبون';
  renderBrandingAndStats();
  renderCategoriesStrip();
  renderProductsGrid();
  refreshTryOnProductSelect();
}

/* ---------------- Product Modal ---------------- */
function fillCategorySelect(selectEl, selectedId) {
  selectEl.innerHTML = state.categories
    .map(
      (c) =>
        `<option value="${escapeHtml(c.id)}" ${c.id === selectedId ? 'selected' : ''}>${escapeHtml(c.icon || '')} ${escapeHtml(c.name)}</option>`
    )
    .join('');
}

function renderColorPresets() {
  const container = $('colorPresetsGrid');
  if (!container) return;
  container.innerHTML = PRESET_COLORS.map(
    (c) => `
      <button type="button" class="color-preset-btn" data-preset-name="${escapeHtml(c.name)}" data-preset-hex="${escapeHtml(c.hex)}">
        <span class="color-preset-dot" style="background:${escapeHtml(c.hex)}"></span>
        <span>${escapeHtml(c.name)}</span>
      </button>
    `
  ).join('');
}

function renderColorBuilderList() {
  const list = $('prodColorsList');
  if (!list) return;
  if (pendingColorVariants.length === 0) {
    list.innerHTML = `<span class="hint" style="margin:0;">لم تُضف ألوان بعد — اضغط أي لون من الأعلى لإضافته فوراً.</span>`;
    return;
  }
  list.innerHTML = pendingColorVariants
    .map(
      (v, idx) => `
        <div class="color-variant-chip">
          <div class="color-variant-info">
            <span class="color-preset-dot" style="background:${escapeHtml(v.hex)};width:18px;height:18px;"></span>
            ${v.image ? `<img class="color-variant-thumb" src="${v.image}" alt="${escapeHtml(v.name)}" />` : ''}
            <span>${escapeHtml(v.name)}</span>
          </div>
          <div class="color-variant-actions">
            <button type="button" class="btn btn-soft btn-sm" data-var-action="upload" data-vidx="${idx}" title="صورة خاصة بهذا اللون (اختياري)">
              ${v.image ? '🔄 تغيير الصورة' : '📷 صورة خاصة'}
            </button>
            <button type="button" class="btn btn-danger btn-sm" data-var-action="remove" data-vidx="${idx}" title="حذف اللون">✕</button>
          </div>
        </div>
      `
    )
    .join('');
}

function openProductModal({ product = null, defaultCategoryId = null } = {}) {
  if (state.categories.length === 0) {
    showToast('أضف صنفاً واحداً على الأقل أولاً.');
    switchView('categories');
    return;
  }

  $('productModalTitle').textContent = product ? 'تعديل المنتج' : 'إضافة منتج جديد';
  $('prodId').value = product?.id || '';
  $('prodName').value = product?.name || '';
  $('prodPrice').value = product?.price ?? '';
  $('prodOldPrice').value = product?.oldPrice ?? '';
  $('prodStock').value = product?.stock || 'available';
  $('prodSizes').value = (product?.sizes || []).join(', ');
  $('prodDesc').value = product?.desc || '';

  pendingColorVariants = product ? getProductColors(product).map((v) => ({ ...v })) : [];
  renderColorPresets();
  renderColorBuilderList();

  const fallbackCat =
    defaultCategoryId && defaultCategoryId !== 'all'
      ? defaultCategoryId
      : activeCategoryId !== 'all'
        ? activeCategoryId
        : state.categories[0].id;
  fillCategorySelect($('prodCategory'), product?.categoryId || fallbackCat);

  pendingProductImage = product?.image || '';
  updateProductImagePreview();
  $('productModal').classList.remove('hidden');
  setTimeout(() => $('prodName').focus(), 50);
}

function updateProductImagePreview() {
  const img = $('prodImagePreview');
  const ph = $('prodImagePlaceholder');
  if (pendingProductImage) {
    img.src = pendingProductImage;
    img.classList.remove('hidden');
    ph.classList.add('hidden');
  } else {
    img.src = '';
    img.classList.add('hidden');
    ph.classList.remove('hidden');
  }
}

function openProductDetail(productId) {
  const p = state.products.find((item) => item.id === productId);
  if (!p) return;
  const cat = getCategoryById(p.categoryId);
  const hasDiscount = p.oldPrice && Number(p.oldPrice) > Number(p.price);
  const colors = getProductColors(p);
  let selectedIdx = cardSelectedColors[p.id] ?? -1;

  trackAdEvent('ViewContent', {
    content_name: p.name,
    content_ids: [p.id],
    content_type: 'product',
    value: Number(p.price) || 0,
    currency: state.settings.currency === 'د.ج' ? 'DZD' : state.settings.currency,
  });

  $('detailCategoryLabel').textContent = `${cat?.icon || ''} ${cat?.name || 'تفاصيل المنتج'}`;

  const waText = encodeURIComponent(`مرحباً، أرغب بالطلب من ${state.settings.brandName}:\nالمنتج: ${p.name}\nالسعر: ${formatPrice(p.price)}`);
  const waBtn = state.settings.whatsapp
    ? `<a class="btn btn-primary" href="https://wa.me/${state.settings.whatsapp.replace(/[^\d]/g, '')}?text=${waText}" target="_blank" rel="noopener">💬 اطلب عبر واتساب</a>`
    : '';

  $('detailBody').innerHTML = `
    <div class="detail-img-wrap">
      ${p.image ? `<img id="detailPreviewImg" src="${p.image}" alt="${escapeHtml(p.name)}" />` : `<div class="no-img-box">${escapeHtml(cat?.icon || '👗')}</div>`}
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      <h2 style="font-size:1.5rem;">${escapeHtml(p.name)}</h2>
      <div class="price-row">
        <span class="price-current" style="font-size:1.45rem;">${formatPrice(p.price)}</span>
        ${hasDiscount ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
      </div>
      ${p.desc ? `<p class="muted">${escapeHtml(p.desc)}</p>` : ''}
      ${
        p.sizes?.length
          ? `<div><strong>المقاسات المتوفرة:</strong><div class="chip-list">${p.sizes.map((s) => `<span class="mini-chip">${escapeHtml(s)}</span>`).join('')}</div></div>`
          : ''
      }
      ${
        colors.length
          ? `<div>
              <strong>الألوان المتوفرة: <span id="detailColorLabel" style="color:var(--brand);">${selectedIdx >= 0 ? escapeHtml(colors[selectedIdx]?.name || 'الأصلي') : 'اللون المعروض'}</span></strong>
              <div class="color-swatch-row" id="detailColorSwatches">
                <button type="button" class="mini-chip ${selectedIdx === -1 ? 'active' : ''}" data-detail-cidx="-1" style="cursor:pointer;">الأصلي</button>
                ${colors
                  .map(
                    (c, idx) =>
                      `<button type="button" class="color-swatch-dot ${selectedIdx === idx ? 'active' : ''}" style="background:${escapeHtml(c.hex)}" data-detail-cidx="${idx}" title="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}"></button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
      <div class="stack-btns" style="margin-top:auto;">
        <button class="btn btn-buy btn-lg" type="button" id="detailBuyBtn">🛒 اشتري الآن (توصيل لـ 69 ولاية)</button>
        <button class="btn btn-accent btn-lg" type="button" id="detailTryOnBtn">🪞 جرّبه في غرفة البروفة الآن</button>
        ${waBtn}
      </div>
    </div>
  `;

  const applyDetailColor = async (idx) => {
    selectedIdx = idx;
    cardSelectedColors[p.id] = idx;
    const label = $('detailColorLabel');
    const imgEl = $('detailPreviewImg');
    $('detailColorSwatches')?.querySelectorAll('[data-detail-cidx]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.detailCidx) === idx);
    });
    if (idx === -1) {
      if (label) label.textContent = 'اللون المعروض';
      if (imgEl && p.image) imgEl.src = p.image;
      return;
    }
    const c = colors[idx];
    if (!c) return;
    if (label) label.textContent = c.name;
    if (imgEl) {
      if (c.image) imgEl.src = c.image;
      else if (p.image) imgEl.src = await getRecoloredPreviewUrl(p.image, c.hex);
    }
  };

  $('detailColorSwatches')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-detail-cidx]');
    if (!btn) return;
    applyDetailColor(Number(btn.dataset.detailCidx));
  });
  if (selectedIdx >= 0) applyDetailColor(selectedIdx);

  $('detailBuyBtn').onclick = () => {
    $('detailModal').classList.add('hidden');
    openOrderModal(p.id, selectedIdx);
  };
  $('detailTryOnBtn').onclick = () => {
    $('detailModal').classList.add('hidden');
    sendProductToTryOn(p.id, selectedIdx);
  };
  $('detailModal').classList.remove('hidden');
}

/* ---------------- Try-On Studio ---------------- */
function refreshTryOnProductSelect() {
  const sel = $('tryOnProductSelect');
  const prev = sel.value;
  sel.innerHTML =
    `<option value="">-- اختر منتجاً من الكتالوج (${state.products.length}) --</option>` +
    state.products
      .map(
        (p) =>
          `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${formatPrice(p.price)}</option>`
      )
      .join('');
  if (prev && state.products.some((p) => p.id === prev)) {
    sel.value = prev;
  }
  renderLiveGarmentStrip();
}

function renderLiveGarmentStrip() {
  const strip = $('liveGarmentStrip');
  if (!strip) return;
  const withImgs = state.products.filter((p) => p.image);
  if (withImgs.length === 0) {
    strip.innerHTML = `<span class="muted" style="font-size:0.82rem;">لا توجد منتجات بصور بعد — أضف منتجات في الكتالوج أو ارفع صورة قطعة مباشرة من اليمين لتجربتها لايف فوق الفيديو.</span>`;
    return;
  }
  strip.innerHTML = withImgs
    .map(
      (p) => `
        <button class="live-garment-thumb ${tryOn.activeProductId === p.id ? 'active' : ''}" type="button" data-live-prod="${escapeHtml(p.id)}" title="${escapeHtml(p.name)}">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" />
          <span>${escapeHtml(p.name)}</span>
        </button>
      `
    )
    .join('');
}

function renderTryOnColorSwatches(product) {
  const box = $('tryOnColorBox');
  const row = $('tryOnColorSwatches');
  const nameEl = $('tryOnColorName');
  if (!box || !row) return;
  const colors = getProductColors(product);
  if (!product || colors.length === 0) {
    box.classList.add('hidden');
    row.innerHTML = '';
    return;
  }
  box.classList.remove('hidden');
  nameEl.textContent = tryOn.activeColorName || 'الأصلي';
  row.innerHTML =
    `<button type="button" class="color-swatch-dot sm ${tryOn.activeColorIndex === -1 ? 'active' : ''}" style="background:conic-gradient(#c1121f,#1b8a5a,#2563eb,#eab308,#c1121f)" data-tryon-cidx="-1" title="اللون الأصلي"></button>` +
    colors
      .map(
        (c, idx) =>
          `<button type="button" class="color-swatch-dot sm ${tryOn.activeColorIndex === idx ? 'active' : ''}" style="background:${escapeHtml(c.hex)}" data-tryon-cidx="${idx}" title="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}"></button>`
      )
      .join('');
}

async function applyTryOnColorSelection(colorIdx) {
  const p = state.products.find((item) => item.id === tryOn.activeProductId);
  if (!p) return;
  const colors = getProductColors(p);
  tryOn.activeColorIndex = colorIdx;

  if (colorIdx === -1 || !colors[colorIdx]) {
    tryOn.activeColorHex = '';
    tryOn.activeColorName = 'الأصلي';
    if (p.image) {
      tryOn.garmentImg = await loadImage(p.image);
      buildProcessedGarment(true);
    }
  } else {
    const c = colors[colorIdx];
    tryOn.activeColorName = c.name;
    if (c.image) {
      tryOn.activeColorHex = '';
      tryOn.garmentImg = await loadImage(c.image);
      buildProcessedGarment(true);
    } else {
      tryOn.activeColorHex = c.hex;
      if (p.image && !tryOn.garmentNoBgCanvas) {
        tryOn.garmentImg = await loadImage(p.image);
        buildProcessedGarment(true);
      } else {
        buildProcessedGarment(false);
      }
    }
  }
  renderTryOnColorSwatches(p);
  renderTryOnCanvas();
}

async function sendProductToTryOn(productId, initialColorIdx = -1) {
  const p = state.products.find((item) => item.id === productId);
  switchView('tryon');
  if (!p) return;
  tryOn.activeProductId = p.id;
  tryOn.activeColorIndex = initialColorIdx;
  $('tryOnProductSelect').value = p.id;
  renderLiveGarmentStrip();

  trackAdEvent('ViewContent', {
    content_name: p.name,
    content_ids: [p.id],
    content_type: 'product_tryon',
    value: Number(p.price) || 0,
    currency: state.settings.currency === 'د.ج' ? 'DZD' : state.settings.currency,
  });

  if (!p.image) {
    renderTryOnColorSwatches(p);
    showToast('هذا المنتج بدون صورة بعد. يمكنك رفع صورة القطعة مباشرة.');
    return;
  }
  try {
    const colors = getProductColors(p);
    const chosen = initialColorIdx >= 0 ? colors[initialColorIdx] : null;
    tryOn.activeColorName = chosen?.name || 'الأصلي';
    tryOn.activeColorHex = chosen && !chosen.image ? chosen.hex : '';
    tryOn.garmentImg = await loadImage(chosen?.image || p.image);
    buildProcessedGarment(true);
    renderTryOnColorSwatches(p);
    centerGarment();
    renderTryOnCanvas();
    showToast(`تم تحميل «${p.name}» مع إزالة الخلفية تلقائياً.`);
  } catch (_) {
    showToast('تعذر تحميل صورة المنتج.');
  }
}

function centerGarment() {
  const canvas = $('tryOnCanvas');
  tryOn.x = canvas.width / 2;
  tryOn.y = canvas.height * 0.56;
}

// Smart Border Flood-Fill Background Removal (keeps internal white logos/stripes intact!)
function removeBackgroundFloodFill(canvas, tolerance = 42) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  // 1) Collect border pixel samples into simple color clusters
  const bgSamples = [];
  const samplePixel = (x, y) => {
    const i = (y * w + x) * 4;
    if (d[i + 3] < 20) return;
    const r = d[i], g = d[i + 1], b = d[i + 2];
    for (let k = 0; k < bgSamples.length; k++) {
      const s = bgSamples[k];
      if (Math.abs(r - s[0]) + Math.abs(g - s[1]) + Math.abs(b - s[2]) < 36) {
        return;
      }
    }
    if (bgSamples.length < 18) bgSamples.push([r, g, b]);
  };
  const stepX = Math.max(1, Math.floor(w / 24));
  const stepY = Math.max(1, Math.floor(h / 24));
  for (let x = 0; x < w; x += stepX) {
    samplePixel(x, 0);
    samplePixel(x, h - 1);
  }
  for (let y = 0; y < h; y += stepY) {
    samplePixel(0, y);
    samplePixel(w - 1, y);
  }

  const isBgColor = (r, g, b) => {
    const lum = (r + g + b) / 3;
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    // Neutral bright studio background (white / light grey)
    if (lum > 236 && sat < 22 && tolerance >= 24) return true;
    const thresh = tolerance * 1.15;
    for (let k = 0; k < bgSamples.length; k++) {
      const s = bgSamples[k];
      const dist = Math.hypot(r - s[0], g - s[1], b - s[2]);
      if (dist <= thresh) return true;
    }
    return false;
  };

  // 2) Flood-fill inward strictly from all 4 image edges
  const visited = new Uint8Array(w * h);
  const bgMask = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const tryPush = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const pos = y * w + x;
    if (visited[pos]) return;
    const i = pos * 4;
    if (d[i + 3] < 15 || isBgColor(d[i], d[i + 1], d[i + 2])) {
      visited[pos] = 1;
      bgMask[pos] = 1;
      queue[tail++] = pos;
    }
  };

  for (let x = 0; x < w; x++) {
    tryPush(x, 0);
    tryPush(x, h - 1);
  }
  for (let y = 1; y < h - 1; y++) {
    tryPush(0, y);
    tryPush(w - 1, y);
  }

  while (head < tail) {
    const pos = queue[head++];
    const x = pos % w;
    const y = (pos - x) / w;
    if (x > 0) tryPush(x - 1, y);
    if (x + 1 < w) tryPush(x + 1, y);
    if (y > 0) tryPush(x, y - 1);
    if (y + 1 < h) tryPush(x, y + 1);
  }

  // 3) Clear background mask + soft 1px anti-halo edge feather
  for (let pos = 0; pos < w * h; pos++) {
    if (bgMask[pos]) {
      d[pos * 4 + 3] = 0;
    }
  }
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const pos = y * w + x;
      if (bgMask[pos]) continue;
      let bgNeighbors = 0;
      if (bgMask[pos - 1]) bgNeighbors++;
      if (bgMask[pos + 1]) bgNeighbors++;
      if (bgMask[pos - w]) bgNeighbors++;
      if (bgMask[pos + w]) bgNeighbors++;
      if (bgNeighbors > 0) {
        const i = pos * 4;
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const lum = (r + g + b) / 3;
        const alphaScale = bgNeighbors >= 3 ? 0.15 : bgNeighbors === 2 ? 0.48 : 0.78;
        // Trim lingering bright white halo pixels on garment rim
        d[i + 3] = lum > 220 && bgNeighbors >= 2 ? Math.round(d[i + 3] * 0.2) : Math.round(d[i + 3] * alphaScale);
      }
    }
  }

  // 4) Auto-crop transparent padding so shoulders/torso align tight!
  ctx.putImageData(imgData, 0, 0);
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 35) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX > minX + 16 && maxY > minY + 16) {
    const pad = 4;
    minX = Math.max(0, minX - pad);
    minY = Math.max(0, minY - pad);
    maxX = Math.min(w - 1, maxX + pad);
    maxY = Math.min(h - 1, maxY + pad);
    const cw = maxX - minX + 1;
    const ch = maxY - minY + 1;
    const cropped = document.createElement('canvas');
    cropped.width = cw;
    cropped.height = ch;
    cropped.getContext('2d').drawImage(canvas, minX, minY, cw, ch, 0, 0, cw, ch);
    return cropped;
  }
  return canvas;
}

function buildProcessedGarment(recomputeBg = true) {
  if (!tryOn.garmentImg) {
    tryOn.garmentNoBgCanvas = null;
    tryOn.garmentProcessedCanvas = null;
    return;
  }
  if (recomputeBg || !tryOn.garmentNoBgCanvas) {
    const img = tryOn.garmentImg;
    const maxDim = 620;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));
    let off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d');
    octx.drawImage(img, 0, 0, w, h);

    if (tryOn.removeBg) {
      off = removeBackgroundFloodFill(off, tryOn.bgTolerance);
    }
    tryOn.garmentNoBgCanvas = off;
  }

  // Apply live color variant tint if a color swatch was picked
  if (tryOn.activeColorHex) {
    tryOn.garmentProcessedCanvas = applyFabricTintToCanvas(
      tryOn.garmentNoBgCanvas,
      tryOn.activeColorHex,
      tryOn.removeBg
    );
  } else {
    tryOn.garmentProcessedCanvas = tryOn.garmentNoBgCanvas;
  }
}

function setTryOnMode(mode) {
  tryOn.mode = mode;
  $('tryOnModeLiveBtn').classList.toggle('active', mode === 'live');
  $('tryOnModePhotoBtn').classList.toggle('active', mode === 'photo');
  $('liveModeControls').classList.toggle('hidden', mode !== 'live');
  $('photoModeControls').classList.toggle('hidden', mode !== 'photo');

  if (mode === 'photo') {
    stopLiveCamera();
  } else {
    stopCamera();
  }
  renderTryOnCanvas();
}

function setTrackingStatus(msg, isWarn = false) {
  const el = $('trackingStatus');
  if (!el) return;
  if (!msg) {
    el.classList.add('hidden');
    return;
  }
  el.textContent = msg;
  el.classList.toggle('warn', isWarn);
  el.classList.remove('hidden');
}

async function startLiveCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('المتصفح لا يدعم تشغيل الكاميرا المباشرة.');
    return;
  }
  stopLiveCamera();
  try {
    tryOn.liveStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: tryOn.facingMode,
        width: { ideal: 1280 },
        height: { ideal: 960 },
      },
      audio: false,
    });
    const video = $('liveCameraVideo');
    video.srcObject = tryOn.liveStream;
    await video.play();

    tryOn.liveRunning = true;
    tryOn.lastVideoTime = -1;
    tryOn.smoothPose = null;

    $('toggleLiveCamBtn').textContent = '⏹ إيقاف الكاميرا المباشرة';
    $('switchCameraBtn').classList.remove('hidden');
    $('liveIndicator').classList.remove('hidden');

    if (tryOn.autoTrack && !tryOn.poseLandmarker && !tryOn.poseLoading) {
      initPoseTracking();
    }

    startLiveRenderLoop();
    showToast('تم تشغيل المرآة الحية! قف أمام الكاميرا وجرّب القطع.');
  } catch (_) {
    showToast('تعذر فتح الكاميرا — تأكد من منح الصلاحية للمتصفح.');
  }
}

function stopLiveCamera() {
  if (tryOn.rafId) {
    cancelAnimationFrame(tryOn.rafId);
    tryOn.rafId = null;
  }
  if (tryOn.liveStream) {
    tryOn.liveStream.getTracks().forEach((t) => t.stop());
    tryOn.liveStream = null;
  }
  const video = $('liveCameraVideo');
  if (video) video.srcObject = null;
  tryOn.liveRunning = false;
  tryOn.smoothPose = null;

  const btn = $('toggleLiveCamBtn');
  if (btn) btn.textContent = '▶ تشغيل الكاميرا المباشرة';
  $('switchCameraBtn')?.classList.add('hidden');
  $('liveIndicator')?.classList.add('hidden');
}

async function initPoseTracking() {
  if (tryOn.poseLandmarker || tryOn.poseLoading) return;
  tryOn.poseLoading = true;
  setTrackingStatus('جاري تحميل نموذج تتبع الكتفين (AR)...');
  try {
    const vision = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');
    const filesetResolver = await vision.FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
    );
    tryOn.poseLandmarker = await vision.PoseLandmarker.createFromOptions(filesetResolver, {
      baseOptions: {
        modelAssetPath:
          'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
        delegate: 'GPU',
      },
      runningMode: 'VIDEO',
      numPoses: 1,
    });
    setTrackingStatus('🎯 تتبع الكتفين والجسم نشط الآن!');
    showToast('تم تفعيل تتبع الكتفين التلقائي في الفيديو المباشر!');
  } catch (_) {
    tryOn.autoTrack = false;
    $('autoTrackToggle').checked = false;
    setTrackingStatus('تعذر تحميل التتبع (يحتاج إنترنت) — يعمل الوضع اليدوي المباشر.', true);
    showToast('تعذر تحميل نموذج التتبع — يمكنك مواصلة التحريك اليدوي مباشرة.');
  } finally {
    tryOn.poseLoading = false;
  }
}

function getCoverMapping(srcW, srcH, dstW, dstH) {
  const ratio = Math.max(dstW / srcW, dstH / srcH);
  const drawW = srcW * ratio;
  const drawH = srcH * ratio;
  return {
    drawW,
    drawH,
    dx: (dstW - drawW) / 2,
    dy: (dstH - drawH) / 2,
  };
}

function drawMirrorGuide(ctx, w, h) {
  ctx.save();
  ctx.strokeStyle = 'rgba(224, 189, 98, 0.72)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 9]);
  // Shoulders & torso guide
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 0.24, w * 0.11, h * 0.1, 0, 0, Math.PI * 2);
  ctx.moveTo(w * 0.24, h * 0.9);
  ctx.quadraticCurveTo(w * 0.24, h * 0.36, w * 0.5, h * 0.36);
  ctx.quadraticCurveTo(w * 0.76, h * 0.36, w * 0.76, h * 0.9);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(20, 17, 13, 0.58)';
  ctx.fillRect(w / 2 - 155, 18, 310, 36);
  ctx.fillStyle = '#f8e6b4';
  ctx.font = 'bold 17px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('قف داخل الإطار لقياس مضبوط', w / 2, 36);
  ctx.restore();
}

function detectPoseOnFrame(video, canvas) {
  if (!tryOn.autoTrack || !tryOn.poseLandmarker || video.readyState < 2) return null;
  if (video.currentTime === tryOn.lastVideoTime) return tryOn.smoothPose;
  tryOn.lastVideoTime = video.currentTime;

  try {
    const result = tryOn.poseLandmarker.detectForVideo(video, performance.now());
    const lm = result?.landmarks?.[0];
    if (!lm) return tryOn.smoothPose;

    const lSh = lm[11];
    const rSh = lm[12];
    const lHip = lm[23];
    const rHip = lm[24];
    const lMouth = lm[9];
    const rMouth = lm[10];
    const nose = lm[0];
    if (!lSh || !rSh || (lSh.visibility ?? 1) < 0.35 || (rSh.visibility ?? 1) < 0.35) {
      return tryOn.smoothPose;
    }

    const { drawW, drawH, dx, dy } = getCoverMapping(video.videoWidth, video.videoHeight, canvas.width, canvas.height);
    const mapX = (nx) => {
      const xRaw = dx + nx * drawW;
      return tryOn.mirrorFlip ? canvas.width - xRaw : xRaw;
    };
    const mapY = (ny) => dy + ny * drawH;

    const lsx = mapX(lSh.x);
    const lsy = mapY(lSh.y);
    const rsx = mapX(rSh.x);
    const rsy = mapY(rSh.y);

    const shoulderWidth = Math.hypot(lsx - rsx, lsy - rsy);
    const centerShX = (lsx + rsx) / 2;
    const centerShY = (lsy + rsy) / 2;

    // Anchor neckline cleanly below chin/mouth so garment never climbs onto the face
    let neckTopY = centerShY - shoulderWidth * 0.11;
    if (lMouth && rMouth && (lMouth.visibility ?? 0) > 0.3 && (rMouth.visibility ?? 0) > 0.3) {
      const mouthY = (mapY(lMouth.y) + mapY(rMouth.y)) / 2;
      neckTopY = Math.max(mouthY + (centerShY - mouthY) * 0.42, centerShY - shoulderWidth * 0.12);
    } else if (nose && (nose.visibility ?? 0) > 0.4) {
      const noseY = mapY(nose.y);
      neckTopY = Math.max(noseY + (centerShY - noseY) * 0.56, centerShY - shoulderWidth * 0.12);
    }

    let hipWidth = shoulderWidth * 0.92;
    let torsoH = shoulderWidth * 1.42;
    let garmentH = Math.max(torsoH * 1.38, shoulderWidth * 1.5);
    if (lHip && rHip && (lHip.visibility ?? 0) > 0.3 && (rHip.visibility ?? 0) > 0.3) {
      const lhx = mapX(lHip.x);
      const lhy = mapY(lHip.y);
      const rhx = mapX(rHip.x);
      const rhy = mapY(rHip.y);
      const centerHipY = (lhy + rhy) / 2;
      hipWidth = Math.max(shoulderWidth * 0.72, Math.hypot(lhx - rhx, lhy - rhy) * 1.38);
      torsoH = Math.max(shoulderWidth * 1.0, centerHipY - centerShY);
      garmentH = torsoH * 1.36;
    }

    // Approximate yaw perspective compression when turning left/right
    const zDiff = Math.abs((lSh.z ?? 0) - (rSh.z ?? 0));
    const yawScale = Math.max(0.68, 1 - zDiff * 0.45);

    // Angle between shoulders (keep garment upright even when mirrored)
    const dxSh = lsx - rsx;
    const dySh = lsy - rsy;
    let angle = Math.atan2(dySh, dxSh);
    if (angle > Math.PI / 2) angle -= Math.PI;
    if (angle < -Math.PI / 2) angle += Math.PI;

    const target = {
      x: centerShX,
      y: neckTopY + garmentH / 2,
      neckTopY,
      width: shoulderWidth * 1.62 * yawScale,
      hipWidth: hipWidth * 1.32 * yawScale,
      height: garmentH,
      angle,
    };

    if (!tryOn.smoothPose) {
      tryOn.smoothPose = target;
    } else {
      const a = 0.28; // smoothing factor to avoid jitter
      tryOn.smoothPose = {
        x: tryOn.smoothPose.x + (target.x - tryOn.smoothPose.x) * a,
        y: tryOn.smoothPose.y + (target.y - tryOn.smoothPose.y) * a,
        width: tryOn.smoothPose.width + (target.width - tryOn.smoothPose.width) * a,
        hipWidth: tryOn.smoothPose.hipWidth + (target.hipWidth - tryOn.smoothPose.hipWidth) * a,
        height: tryOn.smoothPose.height + (target.height - tryOn.smoothPose.height) * a,
        angle: tryOn.smoothPose.angle + (target.angle - tryOn.smoothPose.angle) * a,
      };
    }
    return tryOn.smoothPose;
  } catch (_) {
    return tryOn.smoothPose;
  }
}

function startLiveRenderLoop() {
  if (tryOn.rafId) cancelAnimationFrame(tryOn.rafId);
  const tick = () => {
    if (!tryOn.liveRunning) return;
    renderTryOnCanvas();
    tryOn.rafId = requestAnimationFrame(tick);
  };
  tryOn.rafId = requestAnimationFrame(tick);
}

function sampleAmbientBrightness(ctx, cx, cy, size = 120) {
  try {
    const sx = Math.max(0, Math.round(cx - size / 2));
    const sy = Math.max(0, Math.round(cy - size / 2));
    const sw = Math.min(ctx.canvas.width - sx, size);
    const sh = Math.min(ctx.canvas.height - sy, size);
    if (sw <= 4 || sh <= 4) return 100;
    const data = ctx.getImageData(sx, sy, sw, sh).data;
    let sum = 0;
    let count = 0;
    for (let i = 0; i < data.length; i += 64) {
      sum += data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
      count++;
    }
    const avg = count ? sum / count : 128;
    // Map average scene luminance gently into brightness factor [78..118]
    const target = Math.max(78, Math.min(118, Math.round(78 + (avg / 255) * 40)));
    tryOn.ambientBrightness = tryOn.ambientBrightness * 0.85 + target * 0.15;
    return tryOn.ambientBrightness;
  } catch (_) {
    return 100;
  }
}

// Single-pass seamless warp buffer (NO per-strip shadows = ZERO stacked layers!)
function drawWarpedGarment(ctx, g, topW, bottomW, drawH) {
  const maxW = Math.ceil(Math.max(topW, bottomW) * 1.05) + 8;
  const bufH = Math.ceil(drawH) + 8;
  if (!tryOn.warpCanvas) tryOn.warpCanvas = document.createElement('canvas');
  const buf = tryOn.warpCanvas;
  if (buf.width !== maxW || buf.height !== bufH) {
    buf.width = maxW;
    buf.height = bufH;
  }
  const bctx = buf.getContext('2d');
  bctx.clearRect(0, 0, maxW, bufH);

  const strips = 24;
  const srcStripH = g.height / strips;
  const dstStripH = drawH / strips;
  const cx = maxW / 2;
  const topY = (bufH - drawH) / 2;

  bctx.imageSmoothingEnabled = true;
  bctx.imageSmoothingQuality = 'high';

  for (let i = 0; i < strips; i++) {
    const t = i / (strips - 1);
    // Smooth torso contour without sudden steps
    const curve = Math.sin(t * Math.PI) * -0.045;
    const stripW = (topW * (1 - t) + bottomW * t) * (1 + curve);
    const dy = topY + i * dstStripH;
    // Overlap +1.5px with NO shadow and NO per-strip alpha change = seamless cloth surface!
    bctx.drawImage(
      g,
      0,
      i * srcStripH,
      g.width,
      Math.min(g.height - i * srcStripH, srcStripH + 1.5),
      cx - stripW / 2,
      dy,
      stripW,
      dstStripH + 1.5
    );
  }

  // Smoothly feather the very top neckline/collar edge so it blends below the chin
  const neckPct = Math.max(0, Math.min(0.3, (tryOn.neckBlend ?? 12) / 100));
  if (neckPct > 0.01) {
    bctx.save();
    bctx.globalCompositeOperation = 'destination-out';
    const fadeH = Math.max(6, drawH * neckPct);
    const grad = bctx.createLinearGradient(0, topY, 0, topY + fadeH);
    grad.addColorStop(0, 'rgba(0,0,0,0.92)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.28)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    bctx.fillStyle = grad;
    bctx.fillRect(0, 0, maxW, topY + fadeH);
    bctx.restore();
  }

  // Draw the single finished garment ONCE with one gentle contact shadow
  ctx.drawImage(buf, -maxW / 2, -bufH / 2, maxW, bufH);
}

function captureCleanFrameDataURL() {
  const canvas = $('tryOnCanvas');
  const video = $('liveCameraVideo');
  const temp = document.createElement('canvas');
  temp.width = canvas.width;
  temp.height = canvas.height;
  const tctx = temp.getContext('2d');

  if (tryOn.mode === 'live' && tryOn.liveRunning && video && video.readyState >= 2) {
    const { drawW, drawH, dx, dy } = getCoverMapping(video.videoWidth, video.videoHeight, temp.width, temp.height);
    if (tryOn.mirrorFlip) {
      tctx.translate(temp.width, 0);
      tctx.scale(-1, 1);
    }
    tctx.drawImage(video, dx, dy, drawW, drawH);
  } else if (tryOn.clientImg) {
    const { drawW, drawH, dx, dy } = getCoverMapping(tryOn.clientImg.width, tryOn.clientImg.height, temp.width, temp.height);
    tctx.drawImage(tryOn.clientImg, dx, dy, drawW, drawH);
  } else {
    return null;
  }
  return temp.toDataURL('image/jpeg', 0.9);
}

async function generateRealAiTryOn() {
  if (tryOn.aiGenerating) return;
  const endpoint = (state.settings.aiEndpoint || '').trim() ||
    (window.location.protocol.startsWith('http') ? `${window.location.origin}/api/try-on` : '');
  if (!endpoint) {
    showToast('شغّل start-prova-style.bat أو أضف رابط خادم AI في الإعدادات أولاً.');
    switchView('settings');
    $('settingAiEndpoint').focus();
    return;
  }
  const humanImage = captureCleanFrameDataURL();
  if (!humanImage) {
    showToast('شغّل الكاميرا أو ارفع صورة الزبون أولاً.');
    return;
  }
  if (!tryOn.garmentImg) {
    showToast('اختر منتجاً أو ارفع صورة قطعة أولاً.');
    return;
  }

  const gCanvas = document.createElement('canvas');
  const gSrc = tryOn.garmentProcessedCanvas || tryOn.garmentImg;
  gCanvas.width = gSrc.width;
  gCanvas.height = gSrc.height;
  const gCtx = gCanvas.getContext('2d');
  gCtx.fillStyle = '#ffffff';
  gCtx.fillRect(0, 0, gCanvas.width, gCanvas.height);
  gCtx.drawImage(gSrc, 0, 0);
  const garmentImage = gCanvas.toDataURL('image/jpeg', 0.92);

  const activeProd = state.products.find((p) => p.id === tryOn.activeProductId);
  const garmentDesc = [
    activeProd?.name || 'Stylish garment',
    tryOn.activeColorName && tryOn.activeColorName !== 'الأصلي' ? tryOn.activeColorName : '',
  ].filter(Boolean).join(' ');

  const btn = $('generateAiTryOnBtn');
  tryOn.aiGenerating = true;
  btn.disabled = true;
  btn.textContent = '⏳ جاري التوليد بالـ AI...';

  try {
    const headers = { 'Content-Type': 'application/json' };
    if (state.settings.aiApiKey) {
      headers.Authorization = state.settings.aiApiKey.startsWith('Bearer ')
        ? state.settings.aiApiKey
        : `Bearer ${state.settings.aiApiKey}`;
    }
    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        human_image: humanImage,
        garment_image: garmentImage,
        category: 'tops',
        description: garmentDesc,
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const outUrl = data.output_url || data.result || data.image || data.output?.[0];
    if (!outUrl) throw new Error('No image returned');
    tryOn.aiResultImg = await loadImage(outUrl);
    setTryOnMode('photo');
    tryOn.clientImg = tryOn.aiResultImg;
    tryOn.garmentProcessedCanvas = null;
    renderTryOnCanvas();
    showToast('✨ تم توليد البروفة الواقعية بالذكاء الاصطناعي!');
  } catch (err) {
    showToast('تعذر الاتصال بخادم AI — تأكد من الرابط والمفتاح في الإعدادات.');
  } finally {
    tryOn.aiGenerating = false;
    btn.disabled = false;
    btn.textContent = '✨ بروفة AI واقعية';
  }
}

function renderTryOnCanvas() {
  const canvas = $('tryOnCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const video = $('liveCameraVideo');
  const isLive = tryOn.mode === 'live' && tryOn.liveRunning && video && video.readyState >= 2;
  const hasStaticBg = tryOn.mode === 'photo' && Boolean(tryOn.clientImg);
  const hasContent = Boolean(isLive || hasStaticBg || tryOn.garmentProcessedCanvas);
  $('canvasEmptyHint').classList.toggle('hidden', hasContent);

  let trackedPose = null;

  if (isLive) {
    const { drawW, drawH, dx, dy } = getCoverMapping(video.videoWidth, video.videoHeight, canvas.width, canvas.height);
    ctx.save();
    if (tryOn.mirrorFlip) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    if (!tryOn.compareBefore) {
      ctx.filter = `brightness(${tryOn.brightness}%) contrast(${tryOn.contrast}%) saturate(${tryOn.saturation}%)`;
    }
    ctx.drawImage(video, dx, dy, drawW, drawH);

    if (!tryOn.compareBefore && tryOn.glow > 0) {
      ctx.globalAlpha = tryOn.glow * 0.028;
      ctx.filter = `blur(${tryOn.glow * 0.8}px) brightness(110%)`;
      ctx.drawImage(video, dx, dy, drawW, drawH);
    }
    ctx.restore();

    trackedPose = detectPoseOnFrame(video, canvas);

    if (tryOn.showGuide && !tryOn.garmentProcessedCanvas && !tryOn.compareBefore) {
      drawMirrorGuide(ctx, canvas.width, canvas.height);
    }
  } else if (hasStaticBg) {
    const img = tryOn.clientImg;
    const { drawW, drawH, dx, dy } = getCoverMapping(img.width, img.height, canvas.width, canvas.height);

    ctx.save();
    if (!tryOn.compareBefore) {
      ctx.filter = `brightness(${tryOn.brightness}%) contrast(${tryOn.contrast}%) saturate(${tryOn.saturation}%)`;
    }
    ctx.drawImage(img, dx, dy, drawW, drawH);

    if (!tryOn.compareBefore && tryOn.glow > 0) {
      ctx.globalAlpha = tryOn.glow * 0.032;
      ctx.filter = `blur(${tryOn.glow * 0.9}px) brightness(112%)`;
      ctx.drawImage(img, dx, dy, drawW, drawH);
    }
    ctx.restore();
  }

  if (tryOn.garmentProcessedCanvas && !tryOn.compareBefore) {
    const g = tryOn.garmentProcessedCanvas;
    const aspect = g.height / g.width;

    let gx = tryOn.x;
    let gy = tryOn.y;
    let topW;
    let bottomW;
    let drawH;
    let rotRad = (tryOn.rotate * Math.PI) / 180;

    if (isLive && tryOn.autoTrack && trackedPose) {
      gx = trackedPose.x;
      gy = trackedPose.y;
      topW = trackedPose.width * tryOn.scale * tryOn.widthFactor;
      bottomW = (trackedPose.hipWidth || trackedPose.width) * tryOn.scale * tryOn.widthFactor;
      drawH = Math.max(trackedPose.height * tryOn.heightFactor * tryOn.scale, topW * aspect * 0.82);
      rotRad = trackedPose.angle + (tryOn.rotate * Math.PI) / 180;
    } else {
      const baseWidth = canvas.width * 0.56;
      topW = baseWidth * tryOn.scale * tryOn.widthFactor;
      bottomW = topW * 1.06;
      drawH = baseWidth * aspect * tryOn.scale * tryOn.heightFactor;
    }

    const lightFactor =
      tryOn.autoLightMatch && (isLive || hasStaticBg)
        ? Math.round((sampleAmbientBrightness(ctx, gx, gy) * tryOn.brightness) / 100)
        : Math.min(125, tryOn.brightness + 2);

    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(rotRad);
    ctx.globalAlpha = tryOn.opacity;
    ctx.filter = `brightness(${lightFactor}%) contrast(${tryOn.contrast}%) saturate(${tryOn.saturation}%)`;
    ctx.shadowColor = 'rgba(0,0,0,0.16)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    if (tryOn.bodyWarp) {
      drawWarpedGarment(ctx, g, topW, bottomW, drawH);
    } else {
      ctx.drawImage(g, -topW / 2, -drawH / 2, topW, drawH);
    }
    ctx.restore();
  }
}

function syncTryOnSlidersUI() {
  $('garmentScale').value = Math.round(tryOn.scale * 100);
  $('garmentScaleVal').textContent = `${Math.round(tryOn.scale * 100)}%`;
  $('garmentWidth').value = Math.round(tryOn.widthFactor * 100);
  $('garmentWidthVal').textContent = `${Math.round(tryOn.widthFactor * 100)}%`;
  $('garmentHeight').value = Math.round(tryOn.heightFactor * 100);
  $('garmentHeightVal').textContent = `${Math.round(tryOn.heightFactor * 100)}%`;
  $('garmentRotate').value = tryOn.rotate;
  $('garmentRotateVal').textContent = `${tryOn.rotate}°`;
  $('garmentOpacity').value = Math.round(tryOn.opacity * 100);
  $('garmentOpacityVal').textContent = `${Math.round(tryOn.opacity * 100)}%`;

  $('enhBrightness').value = tryOn.brightness;
  $('enhBrightnessVal').textContent = `${tryOn.brightness}%`;
  $('enhContrast').value = tryOn.contrast;
  $('enhContrastVal').textContent = `${tryOn.contrast}%`;
  $('enhSaturation').value = tryOn.saturation;
  $('enhSaturationVal').textContent = `${tryOn.saturation}%`;
  $('enhGlow').value = tryOn.glow;
  $('enhGlowVal').textContent = `${tryOn.glow}`;
}

function getCanvasPointerPos(e) {
  const canvas = $('tryOnCanvas');
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: ((clientX - rect.left) / rect.width) * canvas.width,
    y: ((clientY - rect.top) / rect.height) * canvas.height,
  };
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach((t) => t.stop());
    cameraStream = null;
  }
  $('cameraPreview').classList.add('hidden');
  $('cameraActions').classList.add('hidden');
}

/* ---------------- Orders & Direct Checkout (69 Wilayas + 1,541 Communes) ---------------- */
function populateWilayaSelect() {
  const sel = $('orderWilaya');
  if (!sel || sel.options.length > 0) return;
  sel.innerHTML =
    `<option value="">-- اختر الولاية (01 إلى 69) --</option>` +
    ALGERIA_WILAYAS.map(
      (w) => `<option value="${w.code} - ${escapeHtml(w.name)}" data-code="${w.code}">${w.code} - ${escapeHtml(w.name)}</option>`
    ).join('');
}

function populateCommunesForWilaya(wilayaValue) {
  const comSel = $('orderCommune');
  if (!comSel) return;
  const code = String(wilayaValue || '').slice(0, 2);
  const communes = (window.DZ_COMMUNES_BY_WILAYA && window.DZ_COMMUNES_BY_WILAYA[code]) || [];
  if (!code || communes.length === 0) {
    comSel.disabled = true;
    comSel.innerHTML = `<option value="">-- اختر الولاية أولاً --</option>`;
    return;
  }
  const sorted = [...communes].sort((a, b) => a.localeCompare(b, 'ar'));
  comSel.disabled = false;
  comSel.innerHTML =
    `<option value="">-- اختر البلدية (${sorted.length} بلدية) --</option>` +
    sorted.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('');
}

function openOrderModal(productId, initialColorIdx = -1) {
  const p = state.products.find((item) => item.id === productId);
  if (!p) {
    showToast('اختر منتجاً من الكتالوج أولاً لإتمام الطلب.');
    return;
  }
  populateWilayaSelect();
  populateCommunesForWilaya($('orderWilaya').value);

  trackAdEvent('InitiateCheckout', {
    content_name: p.name,
    content_ids: [p.id],
    value: Number(p.price) || 0,
    currency: state.settings.currency === 'د.ج' ? 'DZD' : state.settings.currency,
  });

  $('orderProductId').value = p.id;
  $('orderQty').value = 1;
  $('orderGeoUrl').value = '';
  $('orderGeoStatus').classList.add('hidden');
  $('orderGeoStatus').textContent = '';

  const cat = getCategoryById(p.categoryId);
  const colors = getProductColors(p);
  const preIdx = initialColorIdx >= 0 ? initialColorIdx : (cardSelectedColors[p.id] ?? -1);
  const preColor = preIdx >= 0 ? colors[preIdx] : null;

  $('orderProductSummary').innerHTML = `
    ${p.image ? `<img id="orderSummaryImg" src="${preColor?.image || p.image}" alt="${escapeHtml(p.name)}" />` : `<div class="order-summary-placeholder">${escapeHtml(cat?.icon || '👗')}</div>`}
    <div>
      <strong>${escapeHtml(p.name)}</strong>
      <div class="muted">${escapeHtml(cat?.name || '')}</div>
      <strong style="color:var(--brand);">${formatPrice(p.price)}</strong>
    </div>
  `;

  const sizeSel = $('orderSize');
  sizeSel.innerHTML = (p.sizes?.length ? p.sizes : ['مقاس قياسي'])
    .map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`)
    .join('');

  const colorSel = $('orderColor');
  const swatchRow = $('orderColorSwatches');
  if (colors.length > 0) {
    colorSel.innerHTML = colors
      .map((c, idx) => `<option value="${escapeHtml(c.name)}" ${idx === preIdx ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
      .join('');
    swatchRow.classList.remove('hidden');
    swatchRow.innerHTML = colors
      .map(
        (c, idx) =>
          `<button type="button" class="color-swatch-dot sm ${idx === Math.max(0, preIdx) ? 'active' : ''}" style="background:${escapeHtml(c.hex)}" data-order-cidx="${idx}" title="${escapeHtml(c.name)}"></button>`
      )
      .join('');
  } else {
    colorSel.innerHTML = `<option value="اللون المعروض">اللون المعروض</option>`;
    swatchRow.classList.add('hidden');
    swatchRow.innerHTML = '';
  }

  updateOrderTotals();
  $('orderModal').classList.remove('hidden');
  setTimeout(() => $('orderCustomerName').focus(), 50);
}

function updateOrderTotals() {
  const prodId = $('orderProductId').value;
  const p = state.products.find((item) => item.id === prodId);
  if (!p) return;
  const qty = Math.max(1, Number($('orderQty').value) || 1);
  const deliveryType = $('orderDeliveryType').value;
  const deliveryFee =
    deliveryType === 'desk'
      ? Number(state.settings.deliveryDeskFee ?? 400)
      : Number(state.settings.deliveryHomeFee ?? 600);
  const subtotal = (Number(p.price) || 0) * qty;
  const grandTotal = subtotal + deliveryFee;

  $('orderSubtotalText').textContent = formatPrice(subtotal);
  $('orderDeliveryText').textContent = formatPrice(deliveryFee);
  $('orderGrandTotalText').textContent = formatPrice(grandTotal);
}

function renderOrdersView() {
  const orders = state.orders || [];
  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const confirmedCount = orders.filter((o) => o.status === 'confirmed' || o.status === 'shipping').length;
  const deliveredRevenue = orders
    .filter((o) => o.status === 'delivered')
    .reduce((sum, o) => sum + (Number(o.total) || 0), 0);

  $('ordersStatsRow').innerHTML = `
    <div class="stat-chip"><strong>${orders.length}</strong><span>إجمالي الطلبات</span></div>
    <div class="stat-chip"><strong>${pendingCount}</strong><span>قيد الانتظار</span></div>
    <div class="stat-chip"><strong>${confirmedCount}</strong><span>مؤكدة / قيد التوصيل</span></div>
    <div class="stat-chip"><strong>${formatPrice(deliveredRevenue)}</strong><span>مبيعات مسلّمة</span></div>
  `;

  const list =
    activeOrderStatusFilter === 'all'
      ? [...orders]
      : orders.filter((o) => o.status === activeOrderStatusFilter);
  list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  const container = $('ordersList');
  if (list.length === 0) {
    container.innerHTML = `
      <div class="card" style="text-align:center;padding:38px 18px;">
        <div style="font-size:2.6rem;margin-bottom:8px;">📦</div>
        <h3>لا توجد طلبات في هذه القائمة حالياً</h3>
        <p class="muted">عندما يضغط الزبون على زر «🛒 اشتري» لأي منتج ويملأ معلوماته والولاية، سيظهر الطلب هنا مباشرة.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list
    .map((o) => {
      const dateStr = new Date(o.createdAt).toLocaleString('ar-DZ', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
      const phoneClean = String(o.phone || '').replace(/[^\d+]/g, '');
      const waMsg = encodeURIComponent(
        `مرحباً ${o.customerName}، نتواصل معك بخصوص طلبك رقم ${o.orderNumber} من ${state.settings.brandName} (${o.productName} - ${o.wilaya}).`
      );
      const waHref = phoneClean.startsWith('0')
        ? `https://wa.me/213${phoneClean.slice(1)}?text=${waMsg}`
        : `https://wa.me/${phoneClean.replace('+', '')}?text=${waMsg}`;

      return `
        <article class="order-card status-${escapeHtml(o.status)}">
          <div class="order-card-head">
            <div>
              <span class="order-id-tag">#${escapeHtml(o.orderNumber)}</span>
              ${formatSourceBadge(o.source || 'direct')}
              <span class="muted"> • ${escapeHtml(dateStr)}</span>
            </div>
            <strong>${formatPrice(o.total)}</strong>
          </div>
          <div class="order-card-grid">
            <div>
              <strong>👤 الزبون:</strong> ${escapeHtml(o.customerName)}<br />
              <strong>📞 الهاتف:</strong> <a href="tel:${escapeHtml(phoneClean)}" dir="ltr">${escapeHtml(o.phone)}</a>
            </div>
            <div>
              <strong>📍 الولاية:</strong> ${escapeHtml(o.wilaya)}<br />
              <strong>🏘️ البلدية:</strong> ${escapeHtml(o.commune || o.address || '-')}
              ${o.address && o.commune ? `<br /><strong>🏠 العنوان:</strong> ${escapeHtml(o.address)}` : ''}
              ${o.geoUrl ? `<br /><a href="${escapeHtml(o.geoUrl)}" target="_blank" rel="noopener">🗺️ فتح الموقع على الخريطة</a>` : ''}
            </div>
            <div>
              <strong>🛍️ المنتج:</strong> ${escapeHtml(o.productName)}<br />
              <strong>التفاصيل:</strong> ${escapeHtml(o.size)} • ${escapeHtml(o.color)} • الكمية: ${o.qty}
            </div>
            <div>
              <strong>🚚 التوصيل:</strong> ${o.deliveryType === 'desk' ? 'مكتب (Stop Desk)' : 'للمنزل'}<br />
              <strong>💵 الدفع:</strong> عند الاستلام
              ${o.notes ? `<br /><strong>📝 ملاحظة:</strong> ${escapeHtml(o.notes)}` : ''}
            </div>
          </div>
          <div class="order-card-actions">
            <select class="order-status-select" data-order-action="status" data-id="${escapeHtml(o.id)}" aria-label="تغيير حالة الطلب">
              ${Object.entries(ORDER_STATUS_LABELS)
                .map(
                  ([k, label]) =>
                    `<option value="${k}" ${o.status === k ? 'selected' : ''}>${label}</option>`
                )
                .join('')}
            </select>
            <a class="btn btn-soft btn-sm" href="${waHref}" target="_blank" rel="noopener">💬 واتساب الزبون</a>
            <button class="btn btn-danger btn-sm" type="button" data-order-action="delete" data-id="${escapeHtml(o.id)}">🗑️ حذف</button>
          </div>
        </article>
      `;
    })
    .join('');
}

function exportOrdersCSV() {
  const orders = state.orders || [];
  if (orders.length === 0) {
    showToast('لا توجد طلبات لتصديرها بعد.');
    return;
  }
  const headers = ['رقم الطلب', 'التاريخ', 'الحالة', 'المصدر', 'الحملة', 'الاسم', 'الهاتف', 'الولاية', 'البلدية', 'معلومات إضافية', 'التوصيل', 'المنتج', 'المقاس', 'اللون', 'الكمية', 'المجموع', 'رابط الموقع', 'ملاحظات'];
  const csvEsc = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
  const rows = orders.map((o) => [
    o.orderNumber,
    new Date(o.createdAt).toLocaleString('fr-DZ'),
    ORDER_STATUS_LABELS[o.status] || o.status,
    o.source || 'direct',
    o.campaign || '',
    o.customerName,
    o.phone,
    o.wilaya,
    o.commune || '',
    o.address,
    o.deliveryType === 'desk' ? 'Stop Desk' : 'Home',
    o.productName,
    o.size,
    o.color,
    o.qty,
    o.total,
    o.geoUrl || '',
    o.notes || '',
  ].map(csvEsc).join(','));
  const bom = '\uFEFF';
  const blob = new Blob([bom + [headers.map(csvEsc).join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rf-fashion-orders-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('تم تصدير جدول الطلبات بصيغة CSV.');
}

/* ---------------- Settings ---------------- */
function updateLogoPreviewUI() {
  const prev = $('settingLogoPreview');
  const rmBtn = $('removeLogoBtn');
  if (!prev) return;
  const src = pendingLogoImage || 'rf-logo.jpg';
  prev.innerHTML = `<img src="${src}" alt="Logo Preview" />`;
  rmBtn?.classList.toggle('hidden', !pendingLogoImage);
}

function populateSettingsForm() {
  $('settingBrandName').value = state.settings.brandName;
  $('settingBrandTagline').value = state.settings.brandTagline;
  $('settingMonogram').value = state.settings.monogram;
  $('settingCurrency').value = state.settings.currency;
  $('settingWhatsapp').value = state.settings.whatsapp || '';
  $('settingFacebookUrl').value = state.settings.facebookUrl || '';
  $('settingInstagramUrl').value = state.settings.instagramUrl || '';
  $('settingTikTokUrl').value = state.settings.tiktokUrl || '';
  $('settingMetaPixel').value = state.settings.metaPixelId || '';
  $('settingTikTokPixel').value = state.settings.tiktokPixelId || '';
  $('settingAiEndpoint').value = state.settings.aiEndpoint || '';
  $('settingAiApiKey').value = state.settings.aiApiKey || '';
  $('settingDeliveryHome').value = state.settings.deliveryHomeFee ?? 600;
  $('settingDeliveryDesk').value = state.settings.deliveryDeskFee ?? 400;
  $('settingEmptySlots').value = state.settings.emptySlotsCount || 6;
  pendingLogoImage = state.settings.logoImage || '';
  updateLogoPreviewUI();
}

/* ---------------- Event Binding ---------------- */
function bindEvents() {
  // Navigation
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  $('brandHomeBtn').addEventListener('click', () => {
    wishlistOnly = false;
    activeCategoryId = 'all';
    switchView('catalog');
    renderAll();
  });
  $('openTryOnNavBtn').addEventListener('click', () => switchView('tryon'));
  $('heroTryOnBtn').addEventListener('click', () => switchView('tryon'));
  $('openAddProductHeaderBtn').addEventListener('click', () => openProductModal());
  $('heroAddProductBtn').addEventListener('click', () => openProductModal());
  $('quickAddCategoryBtn').addEventListener('click', () => switchView('categories'));

  $('toggleModeBtn').addEventListener('click', () => {
    adminMode = !adminMode;
    if (!adminMode) switchView('catalog');
    renderAll();
    showToast(adminMode ? 'تم تفعيل وضع الإدارة والتعديل.' : 'أنت الآن في وضع معاينة الزبون.');
  });

  $('openWishlistBtn').addEventListener('click', () => {
    wishlistOnly = !wishlistOnly;
    switchView('catalog');
    renderAll();
  });

  $('clearWishlistFilterBtn').addEventListener('click', () => {
    wishlistOnly = false;
    renderAll();
  });

  // Search & Sort
  $('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProductsGrid();
  });
  $('sortSelect').addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderProductsGrid();
  });

  // Category strip click
  $('categoriesStrip').addEventListener('click', (e) => {
    const pill = e.target.closest('.cat-pill');
    if (!pill) return;
    wishlistOnly = false;
    activeCategoryId = pill.dataset.cat;
    renderCategoriesStrip();
    renderProductsGrid();
  });

  // Product Grid delegation
  $('productsGrid').addEventListener('click', async (e) => {
    const slot = e.target.closest('[data-action="add-slot"]');
    if (slot) {
      openProductModal({ defaultCategoryId: slot.dataset.cat });
      return;
    }
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const { action, id } = target.dataset;

    if (action === 'pick-card-color') {
      const cidx = Number(target.dataset.cidx);
      const prod = state.products.find((p) => p.id === id);
      if (!prod) return;
      const colors = getProductColors(prod);
      const nextIdx = cardSelectedColors[id] === cidx ? -1 : cidx;
      cardSelectedColors[id] = nextIdx;
      const cardEl = target.closest('.product-card');
      cardEl?.querySelectorAll('[data-action="pick-card-color"]').forEach((dot) => {
        dot.classList.toggle('active', Number(dot.dataset.cidx) === nextIdx);
      });
      const imgEl = cardEl?.querySelector(`[data-card-img="${CSS.escape(id)}"]`);
      if (imgEl && prod.image) {
        if (nextIdx === -1) imgEl.src = prod.image;
        else if (colors[nextIdx]?.image) imgEl.src = colors[nextIdx].image;
        else if (colors[nextIdx]?.hex) imgEl.src = await getRecoloredPreviewUrl(prod.image, colors[nextIdx].hex);
      }
      return;
    }
    if (action === 'buy') openOrderModal(id);
    if (action === 'detail') openProductDetail(id);
    if (action === 'tryon') sendProductToTryOn(id, cardSelectedColors[id] ?? -1);
    if (action === 'wish') {
      const idx = state.wishlist.indexOf(id);
      if (idx >= 0) state.wishlist.splice(idx, 1);
      else state.wishlist.push(id);
      await saveState();
      renderBrandingAndStats();
      renderProductsGrid();
    }
    if (action === 'edit') {
      const prod = state.products.find((p) => p.id === id);
      if (prod) openProductModal({ product: prod });
    }
    if (action === 'delete') {
      const prod = state.products.find((p) => p.id === id);
      if (!prod) return;
      if (!confirm(`هل تريد حذف المنتج «${prod.name}»؟`)) return;
      state.products = state.products.filter((p) => p.id !== id);
      state.wishlist = state.wishlist.filter((wid) => wid !== id);
      await saveState();
      renderAll();
      showToast('تم حذف المنتج.');
    }
  });

  // Modal close buttons
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => $(btn.dataset.close).classList.add('hidden'));
  });
  document.querySelectorAll('.modal-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) bg.classList.add('hidden');
    });
  });

  // Product Image Upload
  $('prodImageDrop').addEventListener('click', () => $('prodImageInput').click());
  $('prodImageInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    pendingProductImage = await readFileAsDataURL(file, 960, 0.85);
    updateProductImagePreview();
    e.target.value = '';
  });

  // Color Variants Builder events inside Product Modal
  $('colorPresetsGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-preset-name]');
    if (!btn) return;
    const name = btn.dataset.presetName;
    const hex = btn.dataset.presetHex;
    if (pendingColorVariants.some((v) => v.name === name)) {
      showToast(`اللون «${name}» مضاف مسبقاً.`);
      return;
    }
    pendingColorVariants.push({ name, hex, image: '' });
    renderColorBuilderList();
  });

  $('addCustomColorBtn').addEventListener('click', () => {
    const name = $('customColorName').value.trim();
    const hex = $('customColorHex').value || '#c1121f';
    if (!name) {
      showToast('اكتب اسم اللون أولاً.');
      $('customColorName').focus();
      return;
    }
    pendingColorVariants.push({ name, hex, image: '' });
    $('customColorName').value = '';
    renderColorBuilderList();
  });

  $('prodColorsList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-var-action]');
    if (!btn) return;
    const idx = Number(btn.dataset.vidx);
    if (btn.dataset.varAction === 'remove') {
      pendingColorVariants.splice(idx, 1);
      renderColorBuilderList();
    } else if (btn.dataset.varAction === 'upload') {
      pendingVariantUploadIdx = idx;
      $('variantImageInput').click();
    }
  });

  $('variantImageInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file || pendingVariantUploadIdx < 0 || !pendingColorVariants[pendingVariantUploadIdx]) return;
    pendingColorVariants[pendingVariantUploadIdx].image = await readFileAsDataURL(file, 900, 0.85);
    pendingVariantUploadIdx = -1;
    renderColorBuilderList();
    e.target.value = '';
  });

  // Product Save Form
  $('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = $('prodId').value;
    const name = $('prodName').value.trim();
    const categoryId = $('prodCategory').value;
    const price = Number($('prodPrice').value);
    const oldPriceRaw = $('prodOldPrice').value.trim();
    const oldPrice = oldPriceRaw ? Number(oldPriceRaw) : null;
    const stock = $('prodStock').value;
    const sizes = $('prodSizes').value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const colorVariants = pendingColorVariants.map((v) => ({ ...v }));
    const colors = colorVariants.map((v) => v.name);
    const desc = $('prodDesc').value.trim();

    if (!name) return;

    if (id) {
      const idx = state.products.findIndex((p) => p.id === id);
      if (idx >= 0) {
        state.products[idx] = {
          ...state.products[idx],
          name, categoryId, price, oldPrice, stock, sizes, colors, colorVariants, desc,
          image: pendingProductImage,
        };
      }
      showToast('تم تحديث المنتج بنجاح.');
    } else {
      state.products.push({
        id: uid('prod'),
        name, categoryId, price, oldPrice, stock, sizes, colors, colorVariants, desc,
        image: pendingProductImage,
        createdAt: Date.now(),
      });
      showToast('تمت إضافة المنتج إلى الكتالوج.');
    }

    await saveState();
    $('productModal').classList.add('hidden');
    renderAll();
  });

  // Categories Manager
  $('addCategoryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('newCatName').value.trim();
    const icon = $('newCatIcon').value.trim() || '🏷️';
    if (!name) return;
    state.categories.push({ id: uid('cat'), name, icon });
    $('newCatName').value = '';
    await saveState();
    renderAll();
    renderCategoriesManager();
    showToast(`تمت إضافة صنف «${name}».`);
  });

  $('categoriesManagerGrid').addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-cat-action]');
    if (!btn) return;
    const { catAction, id } = btn.dataset;
    const cat = getCategoryById(id);
    if (!cat) return;

    if (catAction === 'rename') {
      const newName = prompt('اكتب الاسم الجديد للصنف:', cat.name);
      if (newName && newName.trim()) {
        cat.name = newName.trim();
        await saveState();
        renderAll();
        renderCategoriesManager();
        showToast('تم تعديل اسم الصنف.');
      }
    }
    if (catAction === 'delete') {
      const count = state.products.filter((p) => p.categoryId === id).length;
      if (count > 0) {
        showToast('لا يمكن حذف صنف فيه منتجات. احذف أو انقل منتجاته أولاً.');
        return;
      }
      if (!confirm(`هل تريد حذف صنف «${cat.name}»؟`)) return;
      state.categories = state.categories.filter((c) => c.id !== id);
      if (activeCategoryId === id) activeCategoryId = 'all';
      await saveState();
      renderAll();
      renderCategoriesManager();
      showToast('تم حذف الصنف.');
    }
  });

  // Settings Logo Upload & Form
  $('settingLogoInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    pendingLogoImage = await readFileAsDataURL(file, 420, 0.9);
    updateLogoPreviewUI();
    showToast('تم تحميل صورة اللوغو — اضغط «حفظ الإعدادات» لتطبيقها.');
    e.target.value = '';
  });

  $('removeLogoBtn').addEventListener('click', () => {
    pendingLogoImage = '';
    updateLogoPreviewUI();
  });

  $('settingsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    state.settings.brandName = $('settingBrandName').value.trim() || 'RF Fashion';
    state.settings.brandTagline = $('settingBrandTagline').value.trim() || 'جرّبها قبل ما تشراها';
    state.settings.monogram = $('settingMonogram').value.trim() || 'RF';
    state.settings.logoImage = pendingLogoImage;
    state.settings.currency = $('settingCurrency').value;
    state.settings.whatsapp = $('settingWhatsapp').value.trim();
    state.settings.facebookUrl = $('settingFacebookUrl').value.trim();
    state.settings.instagramUrl = $('settingInstagramUrl').value.trim();
    state.settings.tiktokUrl = $('settingTikTokUrl').value.trim();
    state.settings.metaPixelId = $('settingMetaPixel').value.trim();
    state.settings.tiktokPixelId = $('settingTikTokPixel').value.trim();
    state.settings.aiEndpoint = $('settingAiEndpoint').value.trim();
    state.settings.aiApiKey = $('settingAiApiKey').value.trim();
    state.settings.deliveryHomeFee = Math.max(0, Number($('settingDeliveryHome').value) || 0);
    state.settings.deliveryDeskFee = Math.max(0, Number($('settingDeliveryDesk').value) || 0);
    state.settings.emptySlotsCount = Math.max(2, Math.min(12, Number($('settingEmptySlots').value) || 6));
    await saveState();
    initAdPixels();
    renderAll();
    showToast('تم حفظ إعدادات RF Fashion والربط بنجاح.');
  });

  // Direct Order Checkout & Orders Dashboard Events
  $('tryOnBuyNowBtn').addEventListener('click', () => {
    if (!tryOn.activeProductId) {
      showToast('اختر منتجاً من الكتالوج أولاً لطلبه مباشرة.');
      return;
    }
    openOrderModal(tryOn.activeProductId, tryOn.activeColorIndex);
  });

  $('orderWilaya').addEventListener('change', (e) => {
    populateCommunesForWilaya(e.target.value);
  });

  $('orderColorSwatches').addEventListener('click', async (e) => {
    const dot = e.target.closest('[data-order-cidx]');
    if (!dot) return;
    const idx = Number(dot.dataset.orderCidx);
    const p = state.products.find((item) => item.id === $('orderProductId').value);
    if (!p) return;
    const colors = getProductColors(p);
    if (!colors[idx]) return;
    $('orderColor').value = colors[idx].name;
    $('orderColorSwatches').querySelectorAll('[data-order-cidx]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.orderCidx) === idx);
    });
    const imgEl = $('orderSummaryImg');
    if (imgEl && p.image) {
      imgEl.src = colors[idx].image || await getRecoloredPreviewUrl(p.image, colors[idx].hex);
    }
  });

  $('orderColor').addEventListener('change', async (e) => {
    const p = state.products.find((item) => item.id === $('orderProductId').value);
    if (!p) return;
    const colors = getProductColors(p);
    const idx = colors.findIndex((c) => c.name === e.target.value);
    $('orderColorSwatches').querySelectorAll('[data-order-cidx]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.orderCidx) === idx);
    });
    const imgEl = $('orderSummaryImg');
    if (imgEl && p.image && idx >= 0) {
      imgEl.src = colors[idx].image || await getRecoloredPreviewUrl(p.image, colors[idx].hex);
    }
  });

  $('orderQty').addEventListener('input', updateOrderTotals);
  $('orderDeliveryType').addEventListener('change', updateOrderTotals);

  $('detectLocationBtn').addEventListener('click', () => {
    const status = $('orderGeoStatus');
    if (!navigator.geolocation) {
      showToast('المتصفح لا يدعم تحديد الموقع التلقائي.');
      return;
    }
    status.textContent = 'جاري تحديد موقعك...';
    status.classList.remove('hidden');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        $('orderGeoUrl').value = `https://www.google.com/maps?q=${lat},${lng}`;
        status.textContent = `✅ تم حفظ موقعك الجغرافي (${lat}, ${lng})`;
        showToast('تم إرفاق موقعك مع الطلب بنجاح.');
      },
      () => {
        status.textContent = 'تعذر تحديد الموقع تلقائياً — اكتب البلدية والعنوان يدوياً.';
      },
      { timeout: 8000 }
    );
  });

  $('orderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const p = state.products.find((item) => item.id === $('orderProductId').value);
    if (!p) return;

    const qty = Math.max(1, Number($('orderQty').value) || 1);
    const deliveryType = $('orderDeliveryType').value;
    const deliveryFee =
      deliveryType === 'desk'
        ? Number(state.settings.deliveryDeskFee ?? 400)
        : Number(state.settings.deliveryHomeFee ?? 600);
    const subtotal = (Number(p.price) || 0) * qty;
    const total = subtotal + deliveryFee;

    const traffic = getTrafficSource();
    const communeVal = $('orderCommune').value;
    const extraAddr = $('orderAddress').value.trim();

    const order = {
      id: uid('ord'),
      orderNumber: `RF-${Date.now().toString().slice(-6)}`,
      createdAt: Date.now(),
      status: 'pending',
      source: traffic.source,
      campaign: traffic.campaign,
      productId: p.id,
      productName: p.name,
      unitPrice: Number(p.price) || 0,
      qty,
      size: $('orderSize').value,
      color: $('orderColor').value,
      customerName: $('orderCustomerName').value.trim(),
      phone: $('orderPhone').value.trim(),
      wilaya: $('orderWilaya').value,
      commune: communeVal,
      deliveryType,
      deliveryFee,
      address: extraAddr,
      geoUrl: $('orderGeoUrl').value.trim(),
      notes: $('orderNotes').value.trim(),
      subtotal,
      total,
    };

    if (!state.orders) state.orders = [];
    state.orders.push(order);
    await saveState();
    renderBrandingAndStats();
    if ($('view-orders').classList.contains('active')) renderOrdersView();

    trackAdEvent('Purchase', {
      content_name: order.productName,
      content_ids: [order.productId],
      value: Number(order.total) || 0,
      currency: state.settings.currency === 'د.ج' ? 'DZD' : state.settings.currency,
      num_items: qty,
    });

    $('orderModal').classList.add('hidden');

    const waSummary = encodeURIComponent(
      `طلب جديد #${order.orderNumber} (${state.settings.brandName})\nالمنتج: ${order.productName}\nالمقاس: ${order.size} | اللون: ${order.color} | الكمية: ${order.qty}\nالزبون: ${order.customerName}\nالهاتف: ${order.phone}\nالولاية: ${order.wilaya}\nالبلدية: ${order.commune}${order.address ? `\nتفاصيل: ${order.address}` : ''}${order.geoUrl ? `\nالموقع: ${order.geoUrl}` : ''}\nالتوصيل: ${order.deliveryType === 'desk' ? 'مكتب Stop Desk' : 'للمنزل'}\nالمجموع: ${formatPrice(order.total)}`
    );
    const waLink = state.settings.whatsapp
      ? `<a class="btn btn-buy btn-block" href="https://wa.me/${state.settings.whatsapp.replace(/[^\d]/g, '')}?text=${waSummary}" target="_blank" rel="noopener">💬 إرسال نسخة من الطلب عبر واتساب</a>`
      : '';

    $('orderSuccessBody').innerHTML = `
      <div style="text-align:center;margin-bottom:14px;">
        <div style="font-size:2.8rem;">✅</div>
        <h3>تم تسجيل طلبك رقم <span style="color:var(--brand);">#${escapeHtml(order.orderNumber)}</span></h3>
        <p class="muted">حُفظ الطلب مباشرة داخل لوحة «الطلبات» في التطبيق.</p>
      </div>
      <div class="order-total-box" style="flex-direction:column;align-items:stretch;margin-bottom:14px;">
        <div><strong>المنتج:</strong> ${escapeHtml(order.productName)} (×${order.qty}) — ${escapeHtml(order.color)}</div>
        <div><strong>الزبون:</strong> ${escapeHtml(order.customerName)} — ${escapeHtml(order.phone)}</div>
        <div><strong>الولاية:</strong> ${escapeHtml(order.wilaya)}</div>
        <div><strong>البلدية:</strong> ${escapeHtml(order.commune)}</div>
        <div class="order-grand-total"><strong>المجموع عند الاستلام: ${formatPrice(order.total)}</strong></div>
      </div>
      <div class="stack-btns">
        ${waLink}
        <button class="btn btn-soft btn-block" type="button" data-close="orderSuccessModal">إغلاق والمتابعة</button>
      </div>
    `;
    $('orderSuccessBody').querySelector('[data-close="orderSuccessModal"]').addEventListener('click', () => {
      $('orderSuccessModal').classList.add('hidden');
    });
    $('orderSuccessModal').classList.remove('hidden');
    showToast(`تم تسجيل الطلب #${order.orderNumber} بنجاح.`);
  });

  $('ordersFilterBar').addEventListener('click', (e) => {
    const pill = e.target.closest('[data-order-status]');
    if (!pill) return;
    activeOrderStatusFilter = pill.dataset.orderStatus;
    $('ordersFilterBar').querySelectorAll('.cat-pill').forEach((b) => b.classList.remove('active'));
    pill.classList.add('active');
    renderOrdersView();
  });

  $('ordersList').addEventListener('change', async (e) => {
    const sel = e.target.closest('[data-order-action="status"]');
    if (!sel) return;
    const ord = (state.orders || []).find((o) => o.id === sel.dataset.id);
    if (!ord) return;
    ord.status = sel.value;
    await saveState();
    renderBrandingAndStats();
    renderOrdersView();
    showToast(`تم تحديث حالة الطلب #${ord.orderNumber}.`);
  });

  $('ordersList').addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-order-action="delete"]');
    if (!btn) return;
    const ord = (state.orders || []).find((o) => o.id === btn.dataset.id);
    if (!ord) return;
    if (!confirm(`هل تريد حذف الطلب #${ord.orderNumber}؟`)) return;
    state.orders = state.orders.filter((o) => o.id !== ord.id);
    await saveState();
    renderBrandingAndStats();
    renderOrdersView();
    showToast('تم حذف الطلب.');
  });

  $('exportOrdersCsvBtn').addEventListener('click', exportOrdersCSV);

  // Backup Export / Import / Reset
  $('exportBackupBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rf-fashion-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('تم تنزيل النسخة الاحتياطية.');
  });

  $('importBackupInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed.categories || !Array.isArray(parsed.products)) {
        throw new Error('Invalid format');
      }
      state = {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
      };
      await saveState();
      renderAll();
      renderCategoriesManager();
      populateSettingsForm();
      showToast('تم استيراد النسخة الاحتياطية بنجاح.');
    } catch (_) {
      showToast('الملف غير صالح، اختر ملف نسخة احتياطية JSON صحيح.');
    }
    e.target.value = '';
  });

  $('resetAllDataBtn').addEventListener('click', async () => {
    if (!confirm('هل أنت متأكد من مسح كل المنتجات وإرجاع الكتالوج فارغاً بأصنافه الافتراضية؟')) return;
    state = structuredClone(DEFAULT_STATE);
    activeCategoryId = 'all';
    await saveState();
    renderAll();
    renderCategoriesManager();
    populateSettingsForm();
    showToast('تم إرجاع الكتالوج فارغاً وجاهزاً.');
  });

  // Try-On Controls (Live Mirror + Static Photo)
  $('tryOnModeLiveBtn').addEventListener('click', () => setTryOnMode('live'));
  $('tryOnModePhotoBtn').addEventListener('click', () => setTryOnMode('photo'));

  $('toggleLiveCamBtn').addEventListener('click', () => {
    if (tryOn.liveRunning) stopLiveCamera();
    else startLiveCamera();
  });

  $('switchCameraBtn').addEventListener('click', () => {
    tryOn.facingMode = tryOn.facingMode === 'user' ? 'environment' : 'user';
    tryOn.mirrorFlip = tryOn.facingMode === 'user';
    $('mirrorFlipToggle').checked = tryOn.mirrorFlip;
    if (tryOn.liveRunning) startLiveCamera();
  });

  $('mirrorFlipToggle').addEventListener('change', (e) => {
    tryOn.mirrorFlip = e.target.checked;
    tryOn.smoothPose = null;
    renderTryOnCanvas();
  });

  $('showGuideToggle').addEventListener('change', (e) => {
    tryOn.showGuide = e.target.checked;
    renderTryOnCanvas();
  });

  $('autoTrackToggle').addEventListener('change', async (e) => {
    tryOn.autoTrack = e.target.checked;
    tryOn.smoothPose = null;
    if (tryOn.autoTrack) {
      await initPoseTracking();
    } else {
      setTrackingStatus('');
    }
    renderTryOnCanvas();
  });

  $('bodyWarpToggle').addEventListener('change', (e) => {
    tryOn.bodyWarp = e.target.checked;
    renderTryOnCanvas();
  });

  $('autoLightMatchToggle').addEventListener('change', (e) => {
    tryOn.autoLightMatch = e.target.checked;
    renderTryOnCanvas();
  });

  $('generateAiTryOnBtn').addEventListener('click', generateRealAiTryOn);

  $('fullscreenMirrorBtn').addEventListener('click', async () => {
    const stage = $('tryOnStageCard');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await stage.requestFullscreen();
    } catch (_) {
      showToast('المتصفح لا يسمح بالشاشة الكاملة هنا.');
    }
  });

  $('liveGarmentStrip').addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-live-prod]');
    if (!btn) return;
    await sendProductToTryOn(btn.dataset.liveProd);
  });

  $('clientPhotoInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await readFileAsDataURL(file, 1100, 0.9);
    tryOn.clientImg = await loadImage(url);
    setTryOnMode('photo');
    renderTryOnCanvas();
    showToast('تم تحميل صورة الزبون.');
    e.target.value = '';
  });

  $('openCameraBtn').addEventListener('click', async () => {
    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      $('cameraPreview').srcObject = cameraStream;
      $('cameraPreview').classList.remove('hidden');
      $('cameraActions').classList.remove('hidden');
    } catch (_) {
      showToast('تعذر فتح الكاميرا — يمكنك رفع صورة من الجهاز.');
    }
  });

  $('capturePhotoBtn').addEventListener('click', async () => {
    const video = $('cameraPreview');
    const c = document.createElement('canvas');
    c.width = video.videoWidth || 640;
    c.height = video.videoHeight || 800;
    c.getContext('2d').drawImage(video, 0, 0, c.width, c.height);
    tryOn.clientImg = await loadImage(c.toDataURL('image/jpeg', 0.92));
    stopCamera();
    renderTryOnCanvas();
    showToast('تم التقاط الصورة بنجاح.');
  });
  $('closeCameraBtn').addEventListener('click', stopCamera);

  $('tryOnProductSelect').addEventListener('change', async (e) => {
    if (!e.target.value) return;
    await sendProductToTryOn(e.target.value);
  });

  $('tryOnColorSwatches').addEventListener('click', async (e) => {
    const dot = e.target.closest('[data-tryon-cidx]');
    if (!dot) return;
    await applyTryOnColorSelection(Number(dot.dataset.tryonCidx));
  });

  $('garmentPhotoInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await readFileAsDataURL(file, 960, 0.92);
    tryOn.garmentImg = await loadImage(url);
    tryOn.activeColorHex = '';
    tryOn.activeColorIndex = -1;
    buildProcessedGarment(true);
    centerGarment();
    renderTryOnCanvas();
    showToast('تم تحميل صورة القطعة وإزالة خلفيتها تلقائياً.');
    e.target.value = '';
  });

  $('removeBgToggle').addEventListener('change', (e) => {
    tryOn.removeBg = e.target.checked;
    $('bgToleranceRow').classList.toggle('hidden', !tryOn.removeBg);
    buildProcessedGarment(true);
    renderTryOnCanvas();
  });

  $('bgTolerance').addEventListener('input', (e) => {
    tryOn.bgTolerance = Number(e.target.value);
    $('bgToleranceVal').textContent = tryOn.bgTolerance;
    buildProcessedGarment(true);
    renderTryOnCanvas();
  });

  $('neckBlend').addEventListener('input', (e) => {
    tryOn.neckBlend = Number(e.target.value);
    $('neckBlendVal').textContent = `${tryOn.neckBlend}%`;
    renderTryOnCanvas();
  });

  const sliderBindings = [
    ['garmentScale', 'scale', 0.01, 'garmentScaleVal', '%'],
    ['garmentWidth', 'widthFactor', 0.01, 'garmentWidthVal', '%'],
    ['garmentHeight', 'heightFactor', 0.01, 'garmentHeightVal', '%'],
    ['garmentRotate', 'rotate', 1, 'garmentRotateVal', '°'],
    ['garmentOpacity', 'opacity', 0.01, 'garmentOpacityVal', '%'],
    ['enhBrightness', 'brightness', 1, 'enhBrightnessVal', '%'],
    ['enhContrast', 'contrast', 1, 'enhContrastVal', '%'],
    ['enhSaturation', 'saturation', 1, 'enhSaturationVal', '%'],
    ['enhGlow', 'glow', 1, 'enhGlowVal', ''],
  ];
  sliderBindings.forEach(([id, key, factor, labelId, suffix]) => {
    $(id).addEventListener('input', (e) => {
      const raw = Number(e.target.value);
      tryOn[key] = raw * factor;
      $(labelId).textContent = `${raw}${suffix}`;
      renderTryOnCanvas();
    });
  });

  $('autoEnhanceBtn').addEventListener('click', () => {
    tryOn.brightness = 108;
    tryOn.contrast = 110;
    tryOn.saturation = 112;
    tryOn.glow = 3;
    syncTryOnSlidersUI();
    renderTryOnCanvas();
    showToast('تم تحسين الإضاءة والمظهر تلقائياً ✨');
  });

  $('compareBeforeBtn').addEventListener('pointerdown', () => {
    tryOn.compareBefore = true;
    renderTryOnCanvas();
  });
  const endCompare = () => {
    if (tryOn.compareBefore) {
      tryOn.compareBefore = false;
      renderTryOnCanvas();
    }
  };
  $('compareBeforeBtn').addEventListener('pointerup', endCompare);
  $('compareBeforeBtn').addEventListener('pointerleave', endCompare);

  $('resetTryOnBtn').addEventListener('click', () => {
    tryOn.scale = 1;
    tryOn.widthFactor = 1;
    tryOn.heightFactor = 1;
    tryOn.rotate = 0;
    tryOn.opacity = 0.95;
    tryOn.brightness = 100;
    tryOn.contrast = 100;
    tryOn.saturation = 100;
    tryOn.glow = 0;
    centerGarment();
    syncTryOnSlidersUI();
    renderTryOnCanvas();
  });

  $('downloadTryOnBtn').addEventListener('click', () => {
    if (!tryOn.liveRunning && !tryOn.clientImg && !tryOn.garmentProcessedCanvas) {
      showToast('شغّل الكاميرا أو ارفع صورة أولاً قبل حفظ النتيجة.');
      return;
    }
    const a = document.createElement('a');
    a.href = $('tryOnCanvas').toDataURL('image/png');
    a.download = `rf-fashion-tryon-${Date.now()}.png`;
    a.click();
    showToast('تم حفظ صورة البروفة بنجاح.');
  });

  // Canvas Dragging (mouse & touch)
  const canvas = $('tryOnCanvas');
  const startDrag = (e) => {
    if (!tryOn.garmentProcessedCanvas) return;
    const pos = getCanvasPointerPos(e);
    tryOn.dragging = true;
    tryOn.dragOffsetX = pos.x - tryOn.x;
    tryOn.dragOffsetY = pos.y - tryOn.y;
  };
  const moveDrag = (e) => {
    if (!tryOn.dragging) return;
    e.preventDefault();
    const pos = getCanvasPointerPos(e);
    tryOn.x = pos.x - tryOn.dragOffsetX;
    tryOn.y = pos.y - tryOn.dragOffsetY;
    renderTryOnCanvas();
  };
  const stopDrag = () => { tryOn.dragging = false; };

  canvas.addEventListener('mousedown', startDrag);
  window.addEventListener('mousemove', moveDrag);
  window.addEventListener('mouseup', stopDrag);
  canvas.addEventListener('touchstart', startDrag, { passive: true });
  canvas.addEventListener('touchmove', moveDrag, { passive: false });
  window.addEventListener('touchend', stopDrag);
}

/* ---------------- Init ---------------- */
(async function init() {
  captureTrafficSource();
  await loadState();
  bindEvents();
  syncTryOnSlidersUI();
  $('removeBgToggle').checked = tryOn.removeBg;
  $('bgToleranceRow').classList.toggle('hidden', !tryOn.removeBg);
  $('bgTolerance').value = tryOn.bgTolerance;
  $('bgToleranceVal').textContent = tryOn.bgTolerance;
  $('neckBlend').value = tryOn.neckBlend;
  $('neckBlendVal').textContent = `${tryOn.neckBlend}%`;
  $('autoTrackToggle').checked = tryOn.autoTrack;
  initAdPixels();
  renderAll();
})();
