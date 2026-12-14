// src/lib/autoTranslate.js
// ระบบแปลภาษาอัตโนมัติทั้งหน้าเว็บ (ไทย -> อังกฤษ) โดยไม่ต้องใช้ไฟล์ en.json / th.json
// ความเร็วสูงด้วย 3 ชั้น: Exact Dictionary (0ms) -> localStorage Cache (0ms) -> Parallel Batch Translate (~0.3-0.5s)

const CACHE_STORAGE_KEY = "the8thfloor_auto_en_cache_v1";
const THAI_CHAR_REGEX = /[\u0E00-\u0E7F]/;

// 1) คำแปลเป๊ะระดับ UI / เมนู / ปุ่มกด / หัวข้อหลัก (ทำงานทันที 0 ms ไม่ต้องยิงเน็ต)
const EXACT_PHRASE_MAP = new Map([
  // เมนูหลัก & ปุ่มทั่วไป
  ["หน้าแรก", "Home"],
  ["เกี่ยวกับเรา", "About Us"],
  ["บริการของเรา", "Services"],
  ["บริการ", "Services"],
  ["ข่าวสาร", "News"],
  ["ข่าวสารและกิจกรรม", "News & Updates"],
  ["พันธมิตร", "Partners"],
  ["ติดต่อเรา", "Contact Us"],
  ["นโยบายความเป็นส่วนตัว", "Privacy Policy"],
  ["(นโยบายความเป็นส่วนตัว)", "(Privacy Policy)"],
  ["ข้อกำหนดและเงื่อนไขการใช้บริการ", "Terms of Service"],
  ["ข้อกำหนดการใช้บริการ", "Terms of Service"],
  ["เมนูหลัก", "Main Menu"],
  ["เมนูนำทาง", "Navigation"],
  ["เปิดเมนู", "Open Menu"],
  ["ปิดเมนู", "Close Menu"],
  ["อ่านเพิ่มเติม", "Read More"],
  ["รายละเอียดเพิ่มเติม", "More Details"],
  ["ดูรายละเอียดแอป", "View App Details"],
  ["ดูวิดีโอ", "Watch Video"],
  ["ดูทั้งหมด", "View All"],
  ["ข่าวล่าสุด", "Latest News"],
  ["ย้อนกลับ", "Back"],
  ["ทดลองใช้", "Free Trial"],
  ["ทดลองใช้ฟรี", "Free Trial"],
  ["ลงทะเบียนทดลองใช้ฟรี", "Claim Free Trial"],
  ["ส่งข้อความ", "Send Message"],
  ["ปิดหน้าต่าง", "Close"],
  ["พิมพ์เอกสาร", "Print Document"],
  ["เปิดใน Google Maps", "Open in Google Maps"],
  ["สงวนลิขสิทธิ์ทั้งหมด", "All rights reserved."],

  // ข้อมูลองค์กร & หน้าแรก
  ["บริษัท ดิเอทฟลอร์ จำกัด", "The 8th Floor Co., Ltd."],
  ["บริษัท ดิเอทฟลอร์ จำกัด (สำนักงานใหญ่)", "The 8th Floor Co., Ltd. (Head Office)"],
  ["อีเมล", "Email"],
  ["โทรศัพท์", "Phone"],
  ["เบอร์โทรศัพท์", "Phone Number"],
  ["ที่ตั้งสำนักงาน", "Office Location"],
  ["ผู้ใช้งานจริง", "Active Users"],
  ["ครัวเรือนและองค์กรที่ใช้งานจริง", "Households and organizations in active deployment"],
  ["ผู้ทดลองใช้", "Pilot Users"],
  ["หน่วยงานและพื้นที่ทดลองใช้งาน", "Agencies and pilot testing sites"],
  ["ภาพบรรยากาศการลงพื้นที่", "Field Operations & Deployment"],
  ["จ.เชียงใหม่", "Chiang Mai"],
  ["จ.ลำพูน", "Lamphun"],
  ["ผลิตภัณฑ์และบริการของเรา", "Our Products & Services"],

  // หมวดข่าวสาร
  ["ข่าวของ ABC Homey", "ABC Homey News"],
  ["ข่าวของบริษัท", "Company News"],
  ["ติดต่อสอบถามเรื่องนี้", "Inquire About This"],
  ["ข่าวสารอื่นๆ ที่น่าสนใจ", "Related News & Updates"],
  ["ศิริพร วัฒนากุล", "Siriporn Wattanakul"],

  // คุกกี้แบนเนอร์
  ["นโยบายคุกกี้ (Cookie Policy)", "Cookie Policy"],
  ["เว็บไซต์ของ", "The website of"],
  ["ตั้งค่าคุกกี้", "Cookie Settings"],
  ["ยอมรับเฉพาะที่จำเป็น", "Essential Only"],
  ["ยอมรับทั้งหมด", "Accept All"],
  ["บันทึกการตั้งค่า", "Save Settings"],
]);

// 2) คลังคำศัพท์เฉพาะของบริษัทและศัพท์กฎหมาย PDPA/TOS (เรียงจากยาวไปสั้น ล็อกคำไม่ให้แปลเพี้ยน)
const COMPANY_GLOSSARY = [
  [
    "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (Thailand Personal Data Protection Act - PDPA)",
    "Thailand Personal Data Protection Act B.E. 2562 (2019) (PDPA)",
  ],
  [
    "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
    "Personal Data Protection Act B.E. 2562 (2019) (PDPA)",
  ],
  [
    "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562",
    "Personal Data Protection Act B.E. 2562 (2019) (PDPA)",
  ],
  [
    "พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562",
    "Personal Data Protection Act B.E. 2562 (2019) (PDPA)",
  ],
  ["พ.ร.บ. คุ้มครองข้อมูล (PDPA)", "PDPA Data Protection Act"],
  [
    "คณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.)",
    "Personal Data Protection Committee (PDPC)",
  ],
  [
    "เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (Data Protection Officer - DPO)",
    "Data Protection Officer (DPO)",
  ],
  ["เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล", "Data Protection Officer (DPO)"],
  [
    "บริษัท ดิเอทฟลอร์ จำกัด (The 8th Floor Co., Ltd.)",
    "The 8th Floor Co., Ltd.",
  ],
  [
    "บริษัท ดิเอทฟลอร์ จำกัด (THE 8TH FLOOR CO., LTD.)",
    "The 8th Floor Co., Ltd.",
  ],
  [
    "บริษัท ดิเอทฟลอร์ จำกัด (สำนักงานใหญ่)",
    "The 8th Floor Co., Ltd. (Head Office)",
  ],
  ["บริษัท ดิเอทฟลอร์ จำกัด", "The 8th Floor Co., Ltd."],
  ["ดิเอทฟลอร์", "The 8th Floor"],
  [
    "(บริษัท อ่างแก้ว โฮลดิ้ง จำกัด)",
    "(Ang Kaew Holding Co., Ltd.)",
  ],
  ["บริษัท อ่างแก้ว โฮลดิ้ง จำกัด", "Ang Kaew Holding Co., Ltd."],
  [
    "ศูนย์วิจัยเทคโนโลยีพลังงานเพื่อสิ่งแวดล้อม (ETE)",
    "Energy Technology for Environment Research Center (ETE)",
  ],
  [
    "ศูนย์วิจัยเทคโนโลยีพลังงานเพื่อสิ่งแวดล้อม",
    "Energy Technology for Environment Research Center (ETE)",
  ],
  [
    "หน่วยบริหารและจัดการทุนด้านการเพิ่มความสามารถในการแข่งขันของประเทศ (บพข.)",
    "Program Management Unit for Competitiveness (PMUC)",
  ],
  [
    "หน่วยบริหารและจัดการทุนด้านการเพิ่มความสามารถในการแข่งขันของประเทศ",
    "Program Management Unit for Competitiveness (PMUC)",
  ],
  [
    "คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่",
    "Faculty of Engineering, Chiang Mai University",
  ],
  ["มหาวิทยาลัยเชียงใหม่", "Chiang Mai University"],
  ["คณะวิศวกรรมศาสตร์", "Faculty of Engineering"],
  ["ระบบจดมิเตอร์น้ำประปาอัจฉริยะ", "Smart Water Meter Reading System"],
  ["ระบบจดมิเตอร์น้ำอัจฉริยะ", "Smart Water Meter Reading System"],
  [
    "องค์กรปกครองส่วนท้องถิ่น (อบต. / เทศบาล)",
    "Local Administrative Organizations (SAOs / Municipalities)",
  ],
  ["องค์กรปกครองส่วนท้องถิ่น", "Local Administrative Organizations"],
  [
    "คณะกรรมการบริหารจัดการประปาหมู่บ้าน",
    "Village Waterworks Management Committee",
  ],
  ["คณะกรรมการประปา", "Water Committee"],
  ["กิจการประปาหมู่บ้าน", "Community Waterworks"],
  ["กิจการประปาชุมชน", "Community Waterworks"],
  ["ประปาหมู่บ้าน", "Community Waterworks"],
  ["ประปาชุมชน", "Community Waterworks"],
  ["ตำบลสุเทพ อำเภอเมืองเชียงใหม่ จังหวัดเชียงใหม่", "Suthep, Mueang Chiang Mai District, Chiang Mai"],
  ["ต.สุเทพ อ.เมือง จ.เชียงใหม่", "Suthep, Mueang District, Chiang Mai"],
  ["อ.แม่ริม จ.เชียงใหม่", "Mae Rim District, Chiang Mai"],
  ["ข่าวประชาสัมพันธ์องค์กร", "Corporate Press Release"],
  ["ข่าวประชาสัมพันธ์", "Press Release"],
  ["ข่าวของ ABC Homey", "ABC Homey News"],
  ["ข่าวของบริษัท", "Company News"],
  ["ข้อกำหนดและเงื่อนไขการใช้บริการ", "Terms of Service"],
  ["นโยบายความเป็นส่วนตัว", "Privacy Policy"],
  ["เหตุสุดวิสัย", "Force Majeure"],
  ["ทรัพย์สินทางปัญญา", "Intellectual Property"],
  ["วิศวกรรมย้อนกลับ", "Reverse Engineering"],
  ["กฎหมายแห่งราชอาณาจักรไทย", "Laws of the Kingdom of Thailand"],
  ["ศิริพร วัฒนากุล", "Siriporn Wattanakul"],
  ["ศิริพร", "Siriporn"],
  ["บพข.", "PMUC"],
  ["อปท.", "LAOs"],
  ["อบต.", "SAOs"],
];

const BRAND_CASING_FIXES = [
  [/\babc\s+homey\b/gi, "ABC Homey"],
  [/\babc\s+gauge\s+reader\b/gi, "ABC Gauge Reader"],
  [/\bsgd\s+platform\b/gi, "SGD Platform"],
  [/\bsgd\s+smart\s+dome\b/gi, "SGD Smart Dome"],
  [/\bthe\s+8th\s+floor\s+co\.?,?\s*ltd\.?/gi, "The 8th Floor Co., Ltd."],
  [/\bthe\s+8th\s+floor\b/gi, "The 8th Floor"],
  [/\bang\s+kaew\s+holding\s+co\.?,?\s*ltd\.?/gi, "Ang Kaew Holding Co., Ltd."],
  [/\bai\s+ocr\b/gi, "AI OCR"],
  [/\biot\b/gi, "IoT"],
  [/\bpmuc\b/gi, "PMUC"],
  [/\bpdpa\b/gi, "PDPA"],
  [/\bdpo\b/gi, "DPO"],
];

const THAI_FULL_MONTHS = [
  ["มกราคม", "January"],
  ["กุมภาพันธ์", "February"],
  ["มีนาคม", "March"],
  ["เมษายน", "April"],
  ["พฤษภาคม", "May"],
  ["มิถุนายน", "June"],
  ["กรกฎาคม", "July"],
  ["สิงหาคม", "August"],
  ["กันยายน", "September"],
  ["ตุลาคม", "October"],
  ["พฤศจิกายน", "November"],
  ["ธันวาคม", "December"],
];

const THAI_SHORT_MONTHS = [
  ["ม.ค.", "Jan"],
  ["ก.พ.", "Feb"],
  ["มี.ค.", "Mar"],
  ["เม.ย.", "Apr"],
  ["พ.ค.", "May"],
  ["มิ.ย.", "Jun"],
  ["ก.ค.", "Jul"],
  ["ส.ค.", "Aug"],
  ["ก.ย.", "Sep"],
  ["ต.ค.", "Oct"],
  ["พ.ย.", "Nov"],
  ["ธ.ค.", "Dec"],
];

// โหลด Cache ถาวรจาก localStorage
const memoryCache = new Map();
let cacheLoaded = false;
let persistTimer = null;

function ensureCacheLoaded() {
  if (cacheLoaded || typeof window === "undefined") return;
  cacheLoaded = true;
  try {
    const raw = localStorage.getItem(CACHE_STORAGE_KEY);
    if (raw) {
      const obj = JSON.parse(raw);
      if (obj && typeof obj === "object") {
        for (const [k, v] of Object.entries(obj)) {
          if (typeof v === "string" && v) {
            memoryCache.set(k, v);
          }
        }
      }
    }
  } catch {
    // ignore storage errors
  }
}

function schedulePersistCache() {
  if (typeof window === "undefined") return;
  clearTimeout(persistTimer);
  persistTimer = setTimeout(() => {
    try {
      const entries = Array.from(memoryCache.entries()).slice(-1500);
      localStorage.setItem(
        CACHE_STORAGE_KEY,
        JSON.stringify(Object.fromEntries(entries))
      );
    } catch {
      // ignore quota errors
    }
  }, 400);
}

// แปลงเดือนไทยและปี พ.ศ. -> ค.ศ. (เช่น "18 พฤษภาคม 2568" -> "18 May 2025", "พ.ศ. 2565" -> "2022")
function convertThaiDatesAndGlossary(input = "") {
  let s = String(input || "");

  for (const [thTerm, enTerm] of COMPANY_GLOSSARY) {
    if (s.includes(thTerm)) {
      s = s.split(thTerm).join(enTerm);
    }
  }

  for (const [thM, enM] of THAI_FULL_MONTHS) {
    if (s.includes(thM)) s = s.split(thM).join(enM);
  }
  for (const [thM, enM] of THAI_SHORT_MONTHS) {
    if (s.includes(thM)) s = s.split(thM).join(enM);
  }

  // แปลง "พ.ศ. 2565" -> "2022"
  s = s.replace(/พ\.ศ\.\s*(25\d{2}|24\d{2})/g, (_, y) => String(Number(y) - 543));

  // แปลงปี พ.ศ. ที่ตามหลังชื่อเดือนภาษาอังกฤษ (เช่น "20 Apr 2568" -> "20 Apr 2025", "July 2569" -> "July 2026")
  s = s.replace(
    /\b(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+(25\d{2})\b/g,
    (_, month, y) => `${month} ${Number(y) - 543}`
  );

  // แปลงรูปแบบเวลา "เวลา 10:42:15 น." -> "at 10:42:15"
  s = s.replace(/เวลา\s*(\d{1,2}:\d{2}(?::\d{2})?)\s*น\./g, "at $1");
  s = s.replace(/(\d{1,2}:\d{2})\s*น\./g, "$1");

  return s;
}

function cleanBilingualRedundancy(text = "") {
  // ถ้าประโยคแปลออกมามีคำอังกฤษซ้ำในวงเล็บ เช่น "Privacy Policy (Privacy Policy)" ให้ยุบเหลือคำเดียว
  return text.replace(/\b([A-Za-z][A-Za-z0-9 &/-]{2,40})\s*\(\1\)/gi, "$1");
}

function finalizeTranslatedText(text = "") {
  let result = String(text || "");
  for (const [pattern, replacement] of BRAND_CASING_FIXES) {
    result = result.replace(pattern, replacement);
  }
  return cleanBilingualRedundancy(result).trim();
}

// ตรวจสอบคำแปลแบบ Synchronous (ถ้าอยู่ใน Exact Map, Cache หรือไม่มีอักษรไทยหลังแปลงวันที่/Glossary จะคืนค่าทันที 0 ms!)
export function getInstantTranslation(coreText) {
  ensureCacheLoaded();
  const clean = String(coreText || "").trim();
  if (!clean) return clean;

  if (!THAI_CHAR_REGEX.test(clean)) return clean;

  if (EXACT_PHRASE_MAP.has(clean)) {
    return EXACT_PHRASE_MAP.get(clean);
  }

  // รองรับตัวกรองรูปแบบ "ทั้งหมด (3)" -> "All (3)"
  const allMatch = clean.match(/^ทั้งหมด\s*\((\d+)\)$/);
  if (allMatch) return `All (${allMatch[1]})`;

  if (memoryCache.has(clean)) {
    return memoryCache.get(clean);
  }

  const prepared = convertThaiDatesAndGlossary(clean);
  if (!THAI_CHAR_REGEX.test(prepared)) {
    const fixed = finalizeTranslatedText(prepared);
    memoryCache.set(clean, fixed);
    return fixed;
  }

  return null;
}

async function fetchWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// Chrome Built-in Translator API (ออฟไลน์ในเบราว์เซอร์ ถ้าโมเดลพร้อมใช้ทันที ถ้ายังไม่โหลดให้โหลดเบื้องหลังไม่ให้หน้าเว็บค้าง)
let cachedChromeTranslator = null;
let warmingChrome = false;

async function getReadyChromeTranslator() {
  if (typeof window === "undefined" || !("Translator" in window)) return null;
  if (cachedChromeTranslator) return cachedChromeTranslator;

  try {
    const avail = await window.Translator.availability({
      sourceLanguage: "th",
      targetLanguage: "en",
    });

    if (avail === "available") {
      cachedChromeTranslator = await window.Translator.create({
        sourceLanguage: "th",
        targetLanguage: "en",
      });
      return cachedChromeTranslator;
    }

    if (avail === "downloadable" && !warmingChrome) {
      warmingChrome = true;
      window.Translator.create({ sourceLanguage: "th", targetLanguage: "en" })
        .then((inst) => {
          cachedChromeTranslator = inst;
        })
        .catch(() => {})
        .finally(() => {
          warmingChrome = false;
        });
    }
  } catch {
    // fallback
  }
  return null;
}

async function translateSingleViaApi(preparedText) {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=th&tl=en&dt=t&q=${encodeURIComponent(
      preparedText
    )}`;
    const res = await fetchWithTimeout(url, 4500);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.[0])) {
        const out = data[0]
          .map((seg) => seg?.[0] || "")
          .join("")
          .trim();
        if (out) return finalizeTranslatedText(out);
      }
    }
  } catch {
    // fallback ชั้นที่ 2
  }

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      preparedText.slice(0, 480)
    )}&langpair=th|en`;
    const res = await fetchWithTimeout(url, 4500);
    if (res.ok) {
      const data = await res.json();
      const out = data?.responseData?.translatedText;
      if (out) return finalizeTranslatedText(out);
    }
  } catch {
    // ignore
  }

  return finalizeTranslatedText(preparedText);
}

// แปลชุดข้อความแบบ Chunked Parallel Batch (ใช้ ID กำกับทุกบรรทัด ป้องกันลำดับเพี้ยน 100% และจำกัดขนาด URL ไม่ให้เกินขีดจำกัด)
async function translateChunkViaApi(items) {
  if (items.length === 1) {
    const res = await translateSingleViaApi(items[0].prepared);
    return new Map([[items[0].original, res]]);
  }

  const joined = items
    .map((item, idx) => `[[${idx}]] ${item.prepared.replace(/\n+/g, " ")}`)
    .join("\n");

  const outMap = new Map();

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=th&tl=en&dt=t&q=${encodeURIComponent(
      joined
    )}`;
    const res = await fetchWithTimeout(url, 5000);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.[0])) {
        const fullTranslated = data[0].map((seg) => seg?.[0] || "").join("");
        const markerRegex = /\[\[\s*(\d+)\s*\]\]/g;
        const matches = [...fullTranslated.matchAll(markerRegex)];

        for (let i = 0; i < matches.length; i++) {
          const idx = Number(matches[i][1]);
          const startPos = matches[i].index + matches[i][0].length;
          const endPos =
            i + 1 < matches.length
              ? matches[i + 1].index
              : fullTranslated.length;
          const segmentText = fullTranslated.slice(startPos, endPos).trim();

          if (items[idx] && segmentText) {
            outMap.set(items[idx].original, finalizeTranslatedText(segmentText));
          }
        }
      }
    }
  } catch {
    // fallback แปลรายตัวด้านล่างสำหรับรายการที่ตกหล่น
  }

  const missing = items.filter((it) => !outMap.has(it.original));
  if (missing.length > 0) {
    await Promise.all(
      missing.map(async (it) => {
        const single = await translateSingleViaApi(it.prepared);
        outMap.set(it.original, single);
      })
    );
  }

  return outMap;
}

// ฟังก์ชันหลัก: รับรายการประโยคภาษาไทยทั้งหมดในหน้า แล้วแปลพร้อมกันแบบ Batch + บันทึกลง Cache
const inflightMap = new Map();

export async function translateBatchThToEn(rawStrings = []) {
  ensureCacheLoaded();

  const results = new Map();
  const toTranslate = [];
  const waitingPromises = [];

  for (const raw of rawStrings) {
    const clean = String(raw || "").trim();
    if (!clean) continue;

    const instant = getInstantTranslation(clean);
    if (instant !== null) {
      results.set(clean, instant);
      continue;
    }

    if (inflightMap.has(clean)) {
      waitingPromises.push(
        inflightMap.get(clean).then((val) => results.set(clean, val))
      );
      continue;
    }

    if (!toTranslate.some((x) => x.original === clean)) {
      toTranslate.push({
        original: clean,
        prepared: convertThaiDatesAndGlossary(clean),
      });
    }
  }

  if (toTranslate.length > 0) {
    const chromeTranslator = await getReadyChromeTranslator();

    if (chromeTranslator) {
      // แปลออฟไลน์ในเครื่องด้วย Chrome Built-in AI
      await Promise.all(
        toTranslate.map(async (item) => {
          const p = (async () => {
            try {
              const out = await chromeTranslator.translate(item.prepared);
              return finalizeTranslatedText(out || item.prepared);
            } catch {
              return translateSingleViaApi(item.prepared);
            }
          })();
          inflightMap.set(item.original, p);
          const val = await p;
          inflightMap.delete(item.original);
          memoryCache.set(item.original, val);
          results.set(item.original, val);
        })
      );
    } else {
      // แบ่งเป็นก้อนขนาดปลอดภัยต่อ URL (~1,650 encoded chars ต่อก้อน) แล้วยิงขนานผ่าน HTTP/2
      const chunks = [];
      let currentChunk = [];
      let currentEncodedLen = 0;

      for (const item of toTranslate) {
        const lineSample = `[[${currentChunk.length}]] ${item.prepared}\n`;
        const encodedLen = encodeURIComponent(lineSample).length;

        if (currentChunk.length > 0 && currentEncodedLen + encodedLen > 1650) {
          chunks.push(currentChunk);
          currentChunk = [];
          currentEncodedLen = 0;
        }

        currentChunk.push(item);
        currentEncodedLen += encodedLen;
      }
      if (currentChunk.length > 0) chunks.push(currentChunk);

      let resolveBatch;
      const batchSignal = new Promise((r) => {
        resolveBatch = r;
      });

      for (const item of toTranslate) {
        inflightMap.set(
          item.original,
          batchSignal.then(() => memoryCache.get(item.original) || item.prepared)
        );
      }

      try {
        const chunkMaps = await Promise.all(
          chunks.map((chunk) => translateChunkViaApi(chunk))
        );
        for (const cmap of chunkMaps) {
          for (const [orig, translated] of cmap.entries()) {
            memoryCache.set(orig, translated);
            results.set(orig, translated);
          }
        }
      } finally {
        for (const item of toTranslate) {
          inflightMap.delete(item.original);
        }
        resolveBatch();
      }
    }

    schedulePersistCache();
  }

  if (waitingPromises.length > 0) {
    await Promise.all(waitingPromises);
  }

  return results;
}
