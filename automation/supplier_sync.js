/**
 * Zeralda Marketing Tool — Unified Daily Multi-Supplier Catalog Sync
 *
 * Sources:
 *  1) Overlink91 (https://www.facebook.com/Overlink91/) — Hikvision, Dahua, Ajax, ZKTeco, Wi-Tek arrivals
 *  2) Alief-DZ   (https://www.alief-dz.com/wp-json/wc/store/products) — 424+ Networking, PoE, Fiber, CCTV, UPS, VoIP, Legrand, BDCOM, Telesystem items
 *
 * Guarantees:
 *  - Strictly strips ALL supplier names, phone numbers, addresses, emails, URLs, PDF links, and KingComposer HTML
 *  - Leaves unpriced items cleanly at price: 0 ("Prix sur demande" / WhatsApp) so user can set retail prices later
 *  - Non-destructive merge: NEVER overwrites custom retail prices/promos already set via #admin
 *  - Optional CLI flags:
 *      --alief-only     Sync only Alief-DZ (fast pure HTTP, ~5-10s)
 *      --overlink-only  Sync only Overlink91 Facebook page
 *      --push-render    Push merged catalog to live Render storefront via /api/security-catalog/push
 */

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.resolve(__dirname, '..');
const CATALOG_FILE = path.join(BASE_DIR, 'security_catalog.json');
const DEFAULT_SUPPLIER_URL = 'https://www.facebook.com/Overlink91/';
const ALIEF_API_BASE = 'https://www.alief-dz.com/wp-json/wc/store/products';

function loadJsonSafe(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
  } catch (e) {}
  return fallback;
}

function saveJsonSafe(filePath, data) {
  const tmp = filePath + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmp, filePath);
}

function detectBrowserExecutable() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH && fs.existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome'
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

function decodeHtmlEntities(str) {
  if (!str) return '';
  return String(str)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;|&#8217;|&rsquo;|&#8216;|&lsquo;/gi, "'")
    .replace(/&#8211;|&ndash;/gi, '–')
    .replace(/&#8212;|&mdash;/gi, '—')
    .replace(/&#8220;|&ldquo;|&#8221;|&rdquo;/gi, '"')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, n) => {
      const code = parseInt(n, 10);
      return Number.isFinite(code) ? String.fromCharCode(code) : '';
    });
}

function stripHtmlToText(html) {
  if (!html) return '';
  let s = String(html);
  s = s.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  s = s.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  s = s.replace(/<a[^>]*href=["'][^"']*\.pdf[^"']*["'][^>]*>[\s\S]*?<\/a>/gi, ' ');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<\/(p|div|li|tr|h[1-6])>/gi, '\n');
  s = s.replace(/<[^>]+>/g, ' ');
  s = decodeHtmlEntities(s);
  return s;
}

// Strict supplier PII/branding sanitizer (NEVER leak Overlink or Alief contact info)
function sanitizeSupplierText(rawText) {
  if (!rawText) return '';
  let text = decodeHtmlEntities(String(rawText));

  const lines = text.split(/\r?\n/).filter((line) => {
    const low = line.toLowerCase();
    // Overlink signals
    if (/over\s*link|jolie\s*vue|kouba|coop\s*g6|overlinkdz|overlink\.dz|overlink\.tech/i.test(low)) return false;
    if (/0552[\s.\-]*97|0556[\s.\-]*08/i.test(low)) return false;
    if (/زورونا في محلنا|القبة|متوفرة لدى\s*over/i.test(low)) return false;
    if (/(^|\s)#[a-z0-9_]*overlink/i.test(low)) return false;
    // Alief-DZ signals
    if (/sarl\s*alief|\balief\b|alief-dz|el\s*hamiz|dar\s*el\s*beida/i.test(low)) return false;
    if (/0560[\s.\-]*271|0661[\s.\-]*528|28492219|28493767|28492541|28286921/i.test(low)) return false;
    if (/t[eé]l[eé]charger\s*(la\s*)?(fiche|datasheet|manuel|brochure)/i.test(low)) return false;
    return true;
  });

  text = lines.join('\n');
  text = text.replace(/(\+213|00213|0)\s*[2567][\s.\-]?\d{2}[\s.\-]?\d{2}[\s.\-]?\d{2}[\s.\-]?\d{2}/g, '');
  text = text.replace(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi, '');
  text = text.replace(/https?:\/\/\S+/gi, '');
  text = text.replace(/www\.[a-z0-9.-]+\.[a-z]{2,}\S*/gi, '');
  text = text.replace(/\b(sarl\s*)?alief(-dz)?\b/gi, '');
  text = text.replace(/over\s*link\s*(smart\s*solution|dz|tech)?/gi, '');
  text = text.replace(/#overlink\w*/gi, '');
  text = text.replace(/[….]*\s*(en\s+voir\s+plus|voir\s+plus|see\s+more|عرض\s+المزيد)\s*$/gim, '');
  text = text.replace(/\s{2,}/g, ' ').trim();
  return text;
}

const KNOWN_BRANDS = [
  { name: 'Hikvision', rx: /\bhik\s*vision\b|\bds-[0-9a-z-]{4,}\b|\bax\s*pro\b/i },
  { name: 'Dahua', rx: /\bdahua\b|\b(dh-)?(hac|ipc|nvr|xvr|vth|vto)-[0-9a-z-]{4,}\b|\bairshield\b/i },
  { name: 'Ajax', rx: /\bajax\b/i },
  { name: 'ZKTeco', rx: /\bzk\s*teco\b/i },
  { name: 'Wi-Tek', rx: /\bwi-?tek\b/i },
  { name: 'Telesystem', rx: /\btelesystem\b|\bts-[a-z0-9-]{3,}\b/i },
  { name: 'BDCOM', rx: /\bbdcom\b|\bs\d{4}[a-z0-9-]*\b/i },
  { name: 'Legrand', rx: /\blegrand\b/i },
  { name: 'Fujikura', rx: /\bfujikura\b/i },
  { name: 'ShinewayTech', rx: /\bshineway\s*tech\b/i },
  { name: '3M', rx: /\b3m\b/i },
  { name: 'Ezviz', rx: /\bezviz\b/i },
  { name: 'Imou', rx: /\bimou\b/i },
  { name: 'WD Purple', rx: /\bwd\s*purple\b|\bwestern\s*digital\b/i },
  { name: 'Seagate', rx: /\bseagate\b|\bskyhawk\b/i },
  { name: 'TP-Link', rx: /\btp-?link\b|\bvigi\b/i },
  { name: 'Uniview', rx: /\buniview\b|\bunv\b/i },
  { name: 'Tiandy', rx: /\btiandy\b/i },
  { name: 'Synology', rx: /\bsynology\b/i }
];

const SECURITY_KEYWORDS_RX = /(cam[eé]ra|كاميرا|surveillance|مراقبة|vid[eé]o|hdcvi|hd-?cvi|tvi|nvr|dvr|xvr|enregistreur|alarme|إنذار|انذار|vid[eé]ophone|interphone|فيديوفون|pointeuse|contr[oô]le d'acc[eè]s|بصمة|switch\s*poe|poe|sfp|disque\s*dur|hdd|stockage|onduleur|varifocal|bullet|dome|d[oô]me|eyeball|turret|full[\s-]*color|hybrid\s*light|dual\s*light|ip67|smart\s*ir|3k|4k|5mp|8mp|2mp)/i;

function extractBrand(text) {
  for (const b of KNOWN_BRANDS) {
    if (b.rx.test(text)) return b.name;
  }
  return 'Pro Security';
}

function extractSku(text) {
  const patterns = [
    /\b(DS-[A-Z0-9]{2,}[A-Z0-9\-()]{2,})\b/i,
    /\b((?:DH-)?(?:HAC|IPC|NVR|XVR|VTH|VTO|DHI)-[A-Z0-9]{2,}[A-Z0-9\-]{2,})\b/i,
    /\b(TS-[A-Z0-9]{2,}[A-Z0-9\-]*)\b/i,
    /\b(WI-[A-Z]{2,}[0-9]{2,}[A-Z0-9\-]*)\b/i,
    /\b(CS-[A-Z0-9]{2,}[A-Z0-9\-]{2,})\b/i,
    /\b(AX\s*PRO)\b/i,
    /\b(AirShield)\b/i
  ];
  for (const rx of patterns) {
    const m = text.match(rx);
    if (m && m[1]) return m[1].toUpperCase().replace(/\s+/g, '-');
  }
  return '';
}

function classifyCategoryAndImage(text, rawCatsText = '') {
  const low = `${rawCatsText} ${text}`.toLowerCase();
  if (/(alarme|إنذار|انذار|ajax|ax\s*pro|airshield|intrusion|pir)/i.test(low)) {
    return { cat: 'alarme', img: '/assets/security/alarm-kit.jpg' };
  }
  if (/(vid[eé]ophone|interphone|فيديوفون|vth|vto|ds-kis|\bvoip\b|ip\s*pbx|t[eé]l[eé]phone\s*ip|sip\s*security|gateway\s*ip)/i.test(low)) {
    return { cat: 'videophone', img: '/assets/security/intercom.jpg' };
  }
  if (/(pointeuse|contr[oô]le d'acc[eè]s|zkteco|بصمة|biometr|rfid)/i.test(low)) {
    return { cat: 'pointeuse', img: '/assets/security/pointeuse.jpg' };
  }
  if (/(appareil[s]?\s*de\s*mesure|outillage|outils\s*(fibre|cuivre)|fujikura|shineway|soudeuse|otdr|etiqueteuse|nettoyage|pince|testeur)/i.test(low)) {
    return { cat: 'mesure', img: '/assets/security/switch-poe.jpg' };
  }
  if (/(fibre\s*optique|fttx|tiroir\s*optique|jarreti[eè]re|pigtail|pigtel|manchon\s*fibre|attenuateur|breakout|drop\s*cable|monomode|multimode|connecteur\s*rapide)/i.test(low)) {
    return { cat: 'fibre', img: '/assets/security/switch-poe.jpg' };
  }
  if (/(onduleur|ups|inverter|line\s*interactif|alimentation|boite\s*alimentation|disjoncteur|appareillage\s*[eé]lectrique)/i.test(low)) {
    return { cat: 'onduleurs', img: '/assets/security/nvr-dvr.jpg' };
  }
  if (/(cablage|c[aâ]ble|armoire|baie|coffret|r[eé]partiteur|goulotte|moulure|legrand|r[eé]glette|patch\s*panel|rj45|prise\s*rj45|p[eê]rche)/i.test(low)) {
    return { cat: 'cablage', img: '/assets/security/switch-poe.jpg' };
  }
  if (/(switch|poe|\bsfp\b|qsfp|wi-?tek|bdcom|gpon|olt|ont|onu|routeur|modem|vdsl|convertisseur|multiplexeur|pcm\s*mux|pdh\s*mux|dry\s*contact|serial\s*converter|hdmi)/i.test(low)) {
    return { cat: 'reseau', img: '/assets/security/switch-poe.jpg' };
  }
  if (/(disque\s*dur|hdd|purple|skyhawk|stockage|ssd|synology|\b[12468]to\b|\b[12468]tb\b|accessoires?\s*cctv)/i.test(low)) {
    return { cat: 'stockage', img: '/assets/security/hdd-purple.jpg' };
  }
  if (/(nvr|dvr|xvr|enregistreur|مسجل)/i.test(low) && !/(cam[eé]ra|كاميرا|kit)/i.test(low)) {
    return { cat: 'enregistreurs', img: '/assets/security/nvr-dvr.jpg' };
  }
  if (/(kit\s+\d|pack\s+\d|باقة|طقم\s+\d)/i.test(low)) {
    return { cat: 'kits', img: '/assets/security/bullet-cam.jpg' };
  }
  if (/(wifi|wi-fi|360|ptz|ezviz|imou)/i.test(low)) {
    return { cat: 'cameras', img: '/assets/security/ptz-cam.jpg' };
  }
  if (/(dome|d[oô]me|eyeball|turret|hdw|قبة)/i.test(low)) {
    return { cat: 'cameras', img: '/assets/security/dome-cam.jpg' };
  }
  if (/(cam[eé]ra|كاميرا|surveillance|bullet|hdcvi)/i.test(low)) {
    return { cat: 'cameras', img: '/assets/security/bullet-cam.jpg' };
  }
  return { cat: 'reseau', img: '/assets/security/switch-poe.jpg' };
}

const CAT_AR_LABELS = {
  cameras: 'كاميرا مراقبة',
  enregistreurs: 'جهاز تسجيل',
  kits: 'باقة مراقبة كاملة',
  alarme: 'نظام إنذار',
  videophone: 'فيديوفون / هاتف IP',
  pointeuse: 'جهاز بصمة وتحكم في الدخول',
  reseau: 'معدات شبكة وسويتش PoE',
  fibre: 'معدات الألياف البصرية',
  cablage: 'كابلات وخزائن شبكية',
  onduleurs: 'جهاز UPS / محول طاقة',
  mesure: 'أجهزة قياس وأدوات تركيب',
  stockage: 'التخزين وملحقات المراقبة'
};

function extractPriceDzd(text, marginPercent, marginFixedDzd) {
  const m = text.match(/\b(\d{1,3}(?:[\s.,]\d{3})+|\d{4,6})\s*(?:da|dzd|دج)\b/i);
  if (!m) return 0;
  const raw = parseInt(m[1].replace(/[\s.,]/g, ''), 10);
  if (!Number.isFinite(raw) || raw < 1000 || raw > 2000000) return 0;
  const withMargin = raw * (1 + (Number(marginPercent) || 0) / 100) + (Number(marginFixedDzd) || 0);
  return Math.round(withMargin / 100) * 100;
}

function slugifyId(prefix, str) {
  return prefix + '-' + String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return h;
}

/* ================= SOURCE 1: ALIEF-DZ WOOCOMMERCE STORE API (424+ ITEMS) ================= */
async function syncAliefDzProducts() {
  console.log('🔄 [AliefSync] Fetching full catalog from https://www.alief-dz.com/wp-json/wc/store/products ...');
  const allRaw = [];
  const perPage = 50;
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages && page <= 20) {
    const url = `${ALIEF_API_BASE}?per_page=${perPage}&page=${page}`;
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json'
      }
    });
    if (!resp.ok) {
      throw new Error(`Alief API HTTP ${resp.status} on page ${page}`);
    }
    const tp = parseInt(resp.headers.get('x-wp-totalpages') || '1', 10);
    if (Number.isFinite(tp) && tp > 0) totalPages = tp;
    const batch = await resp.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    allRaw.push(...batch);
    console.log(`   📄 [AliefSync] Page ${page}/${totalPages} fetched (${batch.length} items, running total=${allRaw.length})`);
    page++;
  }

  const normalized = [];
  for (const item of allRaw) {
    const rawTitle = sanitizeSupplierText(decodeHtmlEntities(item.name || ''));
    if (!rawTitle || rawTitle.length < 2) continue;

    const catNames = Array.isArray(item.categories)
      ? item.categories.map(c => decodeHtmlEntities(c.name || '')).filter(Boolean)
      : [];
    const catJoined = catNames.join(' · ');

    const shortDesc = sanitizeSupplierText(stripHtmlToText(item.short_description || ''));
    const fullDesc = sanitizeSupplierText(stripHtmlToText(item.description || ''));
    const cleanDesc = (shortDesc || fullDesc || `${rawTitle} — ${catJoined}`).replace(/\s+/g, ' ').trim().slice(0, 240);

    const combined = `${rawTitle} ${catJoined} ${cleanDesc}`;
    const { cat, img: fallbackImg } = classifyCategoryAndImage(combined, catJoined);
    const brand = extractBrand(combined);

    // Derive crisp model SKU from wc sku or title/slug
    let sku = sanitizeSupplierText(item.sku || '').toUpperCase();
    if (!sku) {
      sku = extractSku(rawTitle);
    }
    if (!sku) {
      const firstToken = rawTitle.split(/\s+/)[0].replace(/[^A-Z0-9\-/]/gi, '');
      if (firstToken.length >= 3 && /\d/.test(firstToken)) {
        sku = firstToken.toUpperCase().slice(0, 24);
      } else {
        sku = `PRO-${item.id || Math.abs(hashCode(rawTitle)) % 90000}`;
      }
    }

    // Use clean manufacturer/studio image from Alief (no ALIEF watermark) with local fallback
    const remoteImg = Array.isArray(item.images) && item.images[0] && item.images[0].src
      ? String(item.images[0].src)
      : '';
    const imgUrl = (remoteImg && /^https?:\/\//i.test(remoteImg)) ? remoteImg : fallbackImg;

    // Extract WooCommerce numeric price if ever populated (> 0), otherwise leave 0 ("Sur demande")
    let price = 0;
    if (item.prices && item.prices.price) {
      const minor = parseInt(item.prices.currency_minor_unit ?? 2, 10) || 0;
      const pNum = parseInt(item.prices.price, 10) || 0;
      if (pNum > 0) price = Math.round(pNum / Math.pow(10, minor));
    }

    const catAr = CAT_AR_LABELS[cat] || 'معدات شبكات وحماية';
    const subCatLabel = catNames[0] ? ` (${catNames[0]})` : '';
    const brandFinal = brand === 'Pro Security' && catNames[0] ? catNames[0].slice(0, 22) : brand;

    normalized.push({
      id: `alf-${item.id || slugifyId('p', rawTitle)}`,
      sku,
      brand: brandFinal,
      cat,
      subCat: catNames[0] || '',
      featured: false,
      promo: false,
      isNew: false,
      price,
      oldPrice: null,
      img: imgUrl,
      fallbackImg,
      sourceType: 'alief_sync',
      fr: {
        title: rawTitle.slice(0, 110),
        desc: cleanDesc || `${rawTitle}${subCatLabel} — Disponible sur commande avec livraison 58 Wilayas.`
      },
      ar: {
        title: `${catAr} — ${rawTitle.slice(0, 88)}`,
        desc: `${catAr}${brandFinal ? ' (' + brandFinal + ')' : ''} — موديل ${sku}، متوفر بالطلب مع التوصيل إلى 58 ولاية وخدمة التركيب.`
      }
    });
  }

  console.log(`✅ [AliefSync] Normalized ${normalized.length} clean products.`);
  return normalized;
}

/* ================= SOURCE 2: OVERLINK91 FACEBOOK FEED ================= */
function buildOverlinkProductFromPost(rawText, catalogCfg) {
  const clean = sanitizeSupplierText(rawText);
  if (clean.length < 18) return null;

  const sku = extractSku(clean);
  const brand = extractBrand(clean);
  const hasSecuritySignal = SECURITY_KEYWORDS_RX.test(clean) || Boolean(sku) || brand !== 'Pro Security';
  if (!hasSecuritySignal) return null;
  if (!sku && brand === 'Pro Security') return null;
  if (!sku && clean.length < 70) return null;

  const { cat, img } = classifyCategoryAndImage(clean);
  const price = extractPriceDzd(clean, catalogCfg.marginPercent, catalogCfg.marginFixedDzd);

  const firstLine = clean
    .split(/\n/)
    .map(l => l.replace(/^[🔥✅⚡🎥🛡️📌✨⭐•\-–—\s]+/, '').trim())
    .find(l => l.length >= 10) || clean.slice(0, 72);

  let frTitle = firstLine.slice(0, 82);
  if (sku && !frTitle.toUpperCase().includes(sku)) {
    frTitle = `${brand} ${sku} — ${frTitle}`.slice(0, 92);
  } else if (brand !== 'Pro Security' && !frTitle.toLowerCase().includes(brand.toLowerCase())) {
    frTitle = `${brand} — ${frTitle}`.slice(0, 92);
  }

  const descClean = clean.replace(/\n+/g, ' · ').slice(0, 230);
  const finalSku = sku || `${brand.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 6)}-${Math.abs(hashCode(frTitle)) % 9000 + 1000}`;
  const id = slugifyId('ovl', sku || `${brand}-${frTitle.slice(0, 24)}`);
  const catArLabel = CAT_AR_LABELS[cat] || 'معدات حماية ومراقبة';

  const arTitle = /[\u0600-\u06FF]/.test(frTitle)
    ? frTitle
    : `${catArLabel} ${brand}${sku ? ' — موديل ' + sku : ''}`;

  return {
    id,
    sku: finalSku,
    brand,
    cat,
    featured: Boolean(sku),
    promo: false,
    isNew: true,
    price,
    oldPrice: null,
    img,
    fallbackImg: img,
    sourceType: 'supplier_sync',
    postedLabel: new Date().toISOString().slice(0, 10),
    fr: { title: frTitle, desc: descClean },
    ar: {
      title: arTitle,
      desc: /[\u0600-\u06FF]/.test(descClean)
        ? descClean
        : `${catArLabel} من علامة ${brand}${sku ? ' (' + sku + ')' : ''} — متوفر بالطلب والتركيب الاحترافي مع توصيل 58 ولاية.`
    }
  };
}

async function scrapeOverlinkPosts(supplierUrl) {
  const puppeteer = require('puppeteer-core');
  const executablePath = detectBrowserExecutable();
  console.log(`🔄 [OverlinkSync] Launching headless browser (${executablePath || 'bundled'}) -> ${supplierUrl}`);

  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--lang=fr-FR,fr,ar']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36');

    await page.goto(supplierUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await new Promise(r => setTimeout(r, 3500));

    await page.evaluate(() => {
      const sels = [
        'div[role="dialog"] div[aria-label="Close"]',
        'div[role="dialog"] div[aria-label="Fermer"]',
        'div[role="dialog"] div[aria-label="إغلاق"]',
        'div[role="dialog"] [role="button"][aria-label]'
      ];
      for (const sel of sels) {
        const btn = document.querySelector(sel);
        if (btn) { btn.click(); break; }
      }
    }).catch(() => {});

    for (let i = 0; i < 4; i++) {
      await page.evaluate(() => window.scrollBy(0, 1400));
      await new Promise(r => setTimeout(r, 1700));
    }

    for (let pass = 0; pass < 2; pass++) {
      await page.evaluate(() => {
        document.querySelectorAll('div[role="button"], span[role="button"]').forEach(btn => {
          const txt = (btn.innerText || '').trim().toLowerCase();
          if (txt === 'en voir plus' || txt === 'voir plus' || txt === 'see more' || txt === 'عرض المزيد') {
            try { btn.click(); } catch (e) {}
          }
        });
      }).catch(() => {});
      await new Promise(r => setTimeout(r, 850));
    }

    const rawPosts = await page.evaluate(() => {
      const seen = new Set();
      const out = [];
      const nodes = document.querySelectorAll('[data-ad-preview="message"], div[role="article"]');
      nodes.forEach(el => {
        const msg = el.querySelector('[data-ad-preview="message"]') || el;
        const txt = (msg.innerText || '').trim();
        if (txt.length >= 25 && txt.length <= 2400) {
          const key = txt.slice(0, 120);
          if (!seen.has(key)) { seen.add(key); out.push(txt); }
        }
      });
      return out.slice(0, 25);
    });

    console.log(`📦 [OverlinkSync] Extracted ${rawPosts.length} raw text blocks.`);
    return rawPosts;
  } finally {
    await browser.close().catch(() => {});
  }
}

async function pushCatalogToRender(catalog) {
  const renderUrl = (process.env.RENDER_SYNC_URL || process.env.PUBLIC_BASE_URL || 'https://zeraldaservice.com').replace(/\/$/, '');
  const cfg = loadJsonSafe(path.join(BASE_DIR, 'config.json'), {});
  const apiKey = process.env.GLOBAL_API_KEY || cfg.globalApiKey || '';
  if (!apiKey) {
    console.log('ℹ️ [SupplierSync] Skipping Render push (no GLOBAL_API_KEY configured).');
    return false;
  }
  const resp = await fetch(`${renderUrl}/api/security-catalog/push`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
    body: JSON.stringify(catalog)
  });
  const data = await resp.json().catch(() => ({}));
  if (resp.ok && data.success) {
    console.log(`☁️ [SupplierSync] Pushed ${catalog.products.length} products live to ${renderUrl}`);
    return true;
  }
  console.warn(`⚠️ [SupplierSync] Render push returned HTTP ${resp.status}:`, data);
  return false;
}

async function syncGgselDigitalProducts() {
  const GGSEL_FEEDS = [
    { slug: 'artificial-intelligence', cat: 'ai_tools', labelFr: 'Abonnement / Service IA', labelAr: 'اشتراك / خدمة ذكاء اصطناعي' },
    { slug: 'windows-os', cat: 'software_os', labelFr: 'Licence Système Windows', labelAr: 'تفعيل نظام ويندوز' },
    { slug: 'software-for-work', cat: 'software_os', labelFr: 'Logiciel Bureautique & Pro', labelAr: 'برامج مكتبية واحترافية' },
    { slug: 'programming-software', cat: 'software_os', labelFr: 'Outil Développement & Code', labelAr: 'أدوات برمجة وتطوير' },
    { slug: 'buy-all-adobe-apps-and-software', cat: 'adobe_design', labelFr: 'Suite Créative & Design', labelAr: 'برامج التصميم والمونتاج' },
    { slug: 'buying-antivirus', cat: 'antivirus_sec', labelFr: 'Licence Antivirus & Sécurité', labelAr: 'تفعيل حماية وأنتي فيروس' },
    { slug: 'podpisochnye-servisy', cat: 'vpn_cloud', labelFr: 'Abonnement Numérique & VPN', labelAr: 'اشتراك رقمي وخدمة VPN' }
  ];
  const GAME_EXCLUDE_RE = /\b(steam|xbox|psn|playstation|ps4|ps5|pubg|fortnite|roblox|minecraft|gta|valorant|cs2|cs:go|dota|fifa|ea\s*sports|v-?bucks|game\s*pass|nintendo|epic\s*games|battle\.?net|origin|uplay|riot|brawl\s*stars|free\s*fire|genshin|warhammer|call\s*of\s*duty|dead\s*by\s*daylight|dying\s*light|assassin|discord|twitch|steam\s*gift|offline\s*activation|game\s*key|dlc)\b/i;

  const collected = [];
  const seenIds = new Set();

  for (const feed of GGSEL_FEEDS) {
    try {
      const resp = await fetch(`https://ggsel.net/en/catalog/${feed.slug}`, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
      });
      if (!resp.ok) continue;
      const html = await resp.text();
      if (/cf-turnstile|captcha/i.test(html)) continue;

      const blocks = [...html.matchAll(/"items":(\[\{"id_goods":[\s\S]*?\}\])/g)];
      let addedForFeed = 0;
      for (const blk of blocks) {
        let arr = [];
        try { arr = JSON.parse(blk[1]); } catch (e) { continue; }
        if (!Array.isArray(arr)) continue;
        for (const it of arr) {
          if (!it || !it.id_goods || it.is_active === false) continue;
          const rawName = decodeHtmlEntities(String(it.name || it.search_title || '')).trim();
          if (!rawName || GAME_EXCLUDE_RE.test(rawName)) continue;

          // Strip promotional prefixes/seller noise & any price/currency tokens
          const cleanTitle = rawName
            .replace(/^\s*(?:24\/7|AUTO(?:\s*DELIVERY)?|INSTANT|FAST|NO\s*LOGIN(?:\s*REQUIRED)?|OFFICIAL)\s*[|•\-–:]?\s*/gi, '')
            .replace(/\|\s*(?:24\/7|AUTO|NO\s*LOGIN[^|]*)/gi, '')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 95);
          if (!cleanTitle || cleanTitle.length < 4) continue;

          const gid = String(it.id_goods);
          if (seenIds.has(gid)) continue;
          seenIds.add(gid);

          const imgUrl = (it.image && String(it.image).startsWith('http')) ? String(it.image) : '/assets/security/switch-poe.jpg';
          collected.push({
            id: `digi-${gid}`,
            sku: `DIGI-${gid}`,
            cat: feed.cat,
            brand: 'Digital Pro',
            featured: feed.cat === 'ai_tools' && addedForFeed < 3,
            promo: false,
            price: 0, // Strictly no imported prices ("Prix sur demande")
            oldPrice: null,
            img: imgUrl,
            fallbackImg: '/assets/security/switch-poe.jpg',
            sourceType: 'digital_sync',
            lastSeenAt: new Date().toISOString(),
            fr: {
              title: cleanTitle,
              desc: `${feed.labelFr} — Activation rapide et garantie. Contactez-nous sur WhatsApp pour le tarif en DZD.`
            },
            ar: {
              title: cleanTitle,
              desc: `${feed.labelAr} — تفعيل سريع ومضمون. تواصل معنا عبر واتساب أو اطلب السعر بالدينار الجزائري.`
            }
          });
          addedForFeed++;
          if (addedForFeed >= 18) break;
        }
        if (addedForFeed >= 18) break;
      }
    } catch (e) {
      console.warn(`⚠️ [DigitalSync] Feed ${feed.slug} skipped:`, e.message);
    }
  }
  console.log(`🌐 [DigitalSync] Collected ${collected.length} non-game digital services (prices stripped)`);
  return collected;
}

async function runSync() {
  const aliefOnly = process.argv.includes('--alief-only');
  const overlinkOnly = process.argv.includes('--overlink-only');
  const ggselOnly = process.argv.includes('--ggsel-only');

  const catalog = loadJsonSafe(CATALOG_FILE, {
    updatedAt: new Date().toISOString(),
    lastSyncedAt: null,
    supplierUrl: DEFAULT_SUPPLIER_URL,
    aliefUrl: 'https://www.alief-dz.com/',
    syncIntervalHours: 24,
    marginPercent: 18,
    marginFixedDzd: 0,
    products: []
  });

  const existing = Array.isArray(catalog.products) ? catalog.products : [];
  const byId = new Map();
  const bySku = new Map();
  for (const p of existing) {
    if (p.id) byId.set(String(p.id), p);
    if (p.sku) bySku.set(String(p.sku).toUpperCase(), p);
  }

  let overlinkAdded = 0;
  let aliefAdded = 0;
  let digitalAdded = 0;
  let updatedCount = 0;
  const freshOverlink = [];
  const freshAlief = [];
  const freshDigital = [];

  // 1) Sync Overlink91 Facebook
  if (!aliefOnly && !ggselOnly) {
    try {
      const rawPosts = await scrapeOverlinkPosts(catalog.supplierUrl || DEFAULT_SUPPLIER_URL);
      for (const raw of rawPosts) {
        const parsed = buildOverlinkProductFromPost(raw, catalog);
        if (!parsed) continue;
        const skuKey = String(parsed.sku).toUpperCase();
        const hasRealSku = Boolean(extractSku(sanitizeSupplierText(raw)));
        const match = bySku.get(skuKey) || byId.get(parsed.id) || (
          !hasRealSku
            ? existing.find(p => p.brand === parsed.brand && p.cat === parsed.cat && p.sourceType === 'supplier_sync')
            : null
        );
        if (match) {
          if (!match.price && parsed.price > 0) { match.price = parsed.price; updatedCount++; }
          match.lastSeenAt = new Date().toISOString();
        } else {
          bySku.set(skuKey, parsed);
          byId.set(parsed.id, parsed);
          freshOverlink.push(parsed);
          overlinkAdded++;
        }
      }
    } catch (e) {
      console.warn('⚠️ [OverlinkSync] Skipped due to error:', e.message);
    }
  }

  // 2) Sync Alief-DZ WooCommerce Store API (All 424+ products)
  if (!overlinkOnly && !ggselOnly) {
    try {
      const aliefItems = await syncAliefDzProducts();
      for (const item of aliefItems) {
        const skuKey = String(item.sku).toUpperCase();
        const match = byId.get(item.id) || bySku.get(skuKey);
        if (match) {
          // Non-destructive update: keep custom price/promo, refresh image/description if missing
          if (!match.img && item.img) match.img = item.img;
          if (!match.fallbackImg && item.fallbackImg) match.fallbackImg = item.fallbackImg;
          if (!match.price && item.price > 0) { match.price = item.price; updatedCount++; }
          match.lastSeenAt = new Date().toISOString();
        } else {
          byId.set(item.id, item);
          bySku.set(skuKey, item);
          freshAlief.push(item);
          aliefAdded++;
        }
      }
    } catch (e) {
      console.warn('⚠️ [AliefSync] Skipped due to error:', e.message);
    }
  }

  // 3) Sync Digital Services & Software (non-game, no prices)
  if (!overlinkOnly) {
    try {
      const digitalItems = await syncGgselDigitalProducts();
      for (const item of digitalItems) {
        const skuKey = String(item.sku).toUpperCase();
        const match = byId.get(item.id) || bySku.get(skuKey);
        if (match) {
          if (!match.img && item.img) match.img = item.img;
          match.lastSeenAt = new Date().toISOString();
        } else {
          byId.set(item.id, item);
          bySku.set(skuKey, item);
          freshDigital.push(item);
          digitalAdded++;
        }
      }
    } catch (e) {
      console.warn('⚠️ [DigitalSync] Skipped due to error:', e.message);
    }
  }

  // Merge: newest Overlink arrivals first, then existing curated/synced items, then new Digital & Alief items (cap 1200)
  const merged = [...freshOverlink, ...existing, ...freshDigital, ...freshAlief].slice(0, 1200);
  const nowIso = new Date().toISOString();
  catalog.aliefUrl = 'https://www.alief-dz.com/';
  catalog.products = merged;
  catalog.lastSyncedAt = nowIso;
  catalog.updatedAt = nowIso;
  catalog.lastSyncStats = {
    overlinkAdded,
    aliefAdded,
    digitalAdded,
    pricesUpdated: updatedCount,
    totalProducts: merged.length
  };

  saveJsonSafe(CATALOG_FILE, catalog);
  console.log(`✅ [SupplierSync] Done! OverlinkAdded=${overlinkAdded}, AliefAdded=${aliefAdded}, DigitalAdded=${digitalAdded}, Updated=${updatedCount}, Total=${merged.length}`);

  if (process.argv.includes('--push-render')) {
    await pushCatalogToRender(catalog).catch(err => console.warn('⚠️ Push failed:', err.message));
  }
}

runSync().catch((err) => {
  console.error('❌ [SupplierSync] Error:', err && err.message ? err.message : err);
  process.exit(1);
});
