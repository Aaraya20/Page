// ระบบแปลข่าวอัตโนมัติ (ไทย -> อังกฤษ) ความเร็วสูง ฟรี 0 บาท ไม่ต้องใช้ API Key
// พร้อมคลังคำศัพท์เฉพาะของ บริษัท ดิเอทฟลอร์ จำกัด (Glossary Lock) ป้องกันการแปลเพี้ยน

const STORAGE_KEY = "the8thfloor_news";

// 1) คลังคำศัพท์เฉพาะของบริษัท (เรียงจากคำยาวไปคำสั้น เพื่อป้องกันคำสั้นตัดคำยาว)
const COMPANY_GLOSSARY = [
  [
    "บริษัท ดิเอทฟลอร์ จำกัด (The 8th Floor Co., Ltd.)",
    "The 8th Floor Co., Ltd.",
  ],
  [
    "บริษัท ดิเอทฟลอร์ จำกัด (สำนักงานใหญ่)",
    "The 8th Floor Co., Ltd. (Head Office)",
  ],
  ["บริษัท ดิเอทฟลอร์ จำกัด", "The 8th Floor Co., Ltd."],
  ["ดิเอทฟลอร์", "The 8th Floor"],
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
  ["ข่าวประชาสัมพันธ์องค์กร", "Corporate Press Release"],
  ["ข่าวประชาสัมพันธ์", "Press Release"],
  ["ข่าวของ ABC Homey", "ABC Homey News"],
  ["ข่าวของบริษัท", "Company News"],
  ["ภาพรวมบริษัท (Corporate)", "Corporate"],
  ["เทคนิค / เอกสารงานวิจัย", "Technical / Research Paper"],
  ["ประกาศสำคัญ / บทความ", "Announcement / Article"],
  ["ประกาศสำคัญ", "Announcement"],
  ["กิจกรรมและงานอบรม", "Events & Training"],
  ["ศิริพร วัฒนากุล", "Siriporn Wattanakul"],
  ["ศิริพร", "Siriporn"],
  ["วิศวกรระบบ", "System Engineer"],
  ["บพข.", "PMUC"],
  ["อปท.", "LAOs"],
  ["อบต.", "SAOs"],
];

// ปรับตัวพิมพ์เล็ก-ใหญ่ของชื่อแบรนด์ให้ตรงตามมาตรฐานเสมอหลังแปลเสร็จ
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
];

const THAI_CHAR_REGEX = /[\u0E00-\u0E7F]/;
const translationCache = new Map();

const THAI_MONTH_MAP = {
  "ม.ค.": "Jan",
  "ก.พ.": "Feb",
  "มี.ค.": "Mar",
  "เม.ย.": "Apr",
  "พ.ค.": "May",
  "มิ.ย.": "Jun",
  "ก.ค.": "Jul",
  "ส.ค.": "Aug",
  "ก.ย.": "Sep",
  "ต.ค.": "Oct",
  "พ.ย.": "Nov",
  "ธ.ค.": "Dec",
};

const EN_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function applyGlossary(text = "") {
  let result = String(text || "");
  for (const [thTerm, enTerm] of COMPANY_GLOSSARY) {
    if (result.includes(thTerm)) {
      result = result.split(thTerm).join(enTerm);
    }
  }
  return result;
}

function normalizeBrandCasing(text = "") {
  let result = String(text || "");
  for (const [pattern, replacement] of BRAND_CASING_FIXES) {
    result = result.replace(pattern, replacement);
  }
  return result.trim();
}

async function fetchWithTimeout(url, timeoutMs = 3500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// Chrome Built-in Translator API (ใช้ทันทีถ้าโมเดลพร้อมแล้ว ถ้ายังไม่โหลดให้สั่งโหลดเบื้องหลังไม่ให้หน้าเว็บหน่วง)
let cachedChromeTranslator = null;
let warmingUpChromeTranslator = false;

async function tryChromeBuiltInTranslate(text) {
  if (typeof window === "undefined" || !("Translator" in window)) return null;

  try {
    if (cachedChromeTranslator) {
      return await cachedChromeTranslator.translate(text);
    }

    const avail = await window.Translator.availability({
      sourceLanguage: "th",
      targetLanguage: "en",
    });

    if (avail === "available") {
      cachedChromeTranslator = await window.Translator.create({
        sourceLanguage: "th",
        targetLanguage: "en",
      });
      return await cachedChromeTranslator.translate(text);
    }

    if (avail === "downloadable" && !warmingUpChromeTranslator) {
      warmingUpChromeTranslator = true;
      window.Translator.create({
        sourceLanguage: "th",
        targetLanguage: "en",
      })
        .then((instance) => {
          cachedChromeTranslator = instance;
        })
        .catch(() => {})
        .finally(() => {
          warmingUpChromeTranslator = false;
        });
    }
  } catch {
    // fallback ไปใช้ Free API ด้านล่าง
  }
  return null;
}

// แปลข้อความภาษาไทย -> อังกฤษ (มี Cache + Glossary Lock + Multi-engine Fallback)
export async function translateTextThToEn(rawText = "") {
  const clean = String(rawText || "").trim();
  if (!clean) return "";

  if (translationCache.has(clean)) {
    return translationCache.get(clean);
  }

  const prepared = applyGlossary(clean);

  // ถ้าหลังแทนคำศัพท์แล้วไม่มีอักษรไทยเหลืออยู่เลย (เช่น ชื่อเฉพาะ/แท็ก/ผู้เขียน) คืนค่าทันที 0 ms
  if (!THAI_CHAR_REGEX.test(prepared)) {
    const fixed = normalizeBrandCasing(prepared);
    translationCache.set(clean, fixed);
    return fixed;
  }

  // ลำดับที่ 1: แปลออฟไลน์ความเร็วสูงด้วย Chrome Built-in AI
  const localResult = await tryChromeBuiltInTranslate(prepared);
  if (localResult) {
    const fixed = normalizeBrandCasing(localResult);
    translationCache.set(clean, fixed);
    return fixed;
  }

  // ลำดับที่ 2: Free Neural Translate API (เร็ว ~0.3 วินาที ไม่ต้องใช้ API Key)
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=th&tl=en&dt=t&q=${encodeURIComponent(
      prepared
    )}`;
    const res = await fetchWithTimeout(url, 3500);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.[0])) {
        const joined = data[0]
          .map((segment) => segment?.[0] || "")
          .join("")
          .trim();
        if (joined) {
          const fixed = normalizeBrandCasing(joined);
          translationCache.set(clean, fixed);
          return fixed;
        }
      }
    }
  } catch {
    // fallback ลำดับที่ 3
  }

  // ลำดับที่ 3: MyMemory Free Public Translation API (สำรอง)
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      prepared.slice(0, 480)
    )}&langpair=th|en`;
    const res = await fetchWithTimeout(url, 3500);
    if (res.ok) {
      const data = await res.json();
      const translated = data?.responseData?.translatedText;
      if (translated) {
        const fixed = normalizeBrandCasing(translated);
        translationCache.set(clean, fixed);
        return fixed;
      }
    }
  } catch {
    // คืนค่าที่ผ่านการแปลง Glossary แล้วเพื่อไม่ให้ระบบบันทึกข่าวค้าง
  }

  return normalizeBrandCasing(prepared);
}

// แปลงวันที่ภาษาไทย พ.ศ. หรือ Timestamp เป็นวันที่ภาษาอังกฤษ ค.ศ. (เช่น "9 Dec 2026")
export function formatEnglishDate(timestampMs, thaiDateStr = "") {
  if (thaiDateStr) {
    const match = String(thaiDateStr)
      .trim()
      .match(/^(\d{1,2})\s+([^\s]+)\s+(\d{4})$/);
    if (match) {
      const day = Number(match[1]);
      const monthEn = THAI_MONTH_MAP[match[2]];
      const rawYear = Number(match[3]);
      if (monthEn && rawYear) {
        const yearAD = rawYear > 2400 ? rawYear - 543 : rawYear;
        return `${day} ${monthEn} ${yearAD}`;
      }
    }
  }

  const ts = Number(timestampMs);
  const d = Number.isFinite(ts) && ts > 100000000000 ? new Date(ts) : new Date();
  return `${d.getDate()} ${EN_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

// แปลข่าวทั้งบทความแบบขนาน (Parallel) พร้อมกันทุกส่วน เสร็จใน ~0.3 - 0.5 วินาที
export async function translateArticleToEn(article) {
  if (!article) return article;

  const isHomey =
    article.serviceType === "ABC Homey" || article.service === "ABC Homey";

  const blocks = Array.isArray(article.blocks) ? article.blocks : [];
  const rawCategory = article.category || article.categoryLabel || "";

  const [
    title_en,
    summary_en,
    author_en,
    category_en,
    translatedBlocks,
    translatedTags,
  ] = await Promise.all([
    translateTextThToEn(article.title || ""),
    article.summary ? translateTextThToEn(article.summary) : Promise.resolve(""),
    translateTextThToEn(article.author || "ศิริพร วัฒนากุล"),
    rawCategory
      ? translateTextThToEn(rawCategory)
      : Promise.resolve(isHomey ? "ABC Homey News" : "Company News"),
    Promise.all(
      blocks.map(async (b) => {
        if (b.type === "image") {
          const caption_en = b.caption
            ? await translateTextThToEn(b.caption)
            : "";
          return { ...b, caption_en };
        }
        const text_en = b.text ? await translateTextThToEn(b.text) : "";
        return { ...b, text_en };
      })
    ),
    Promise.all((article.tags || []).map((tag) => translateTextThToEn(tag))),
  ]);

  let content_en = "";
  if (translatedBlocks.length > 0) {
    content_en = translatedBlocks
      .filter((b) => b.type !== "image" && (b.text_en || b.text))
      .map((b) => b.text_en || b.text)
      .join("\n\n");
  } else if (article.content) {
    const paragraphs = String(article.content).split(/\n\s*\n/);
    const translatedParagraphs = await Promise.all(
      paragraphs.map((p) => translateTextThToEn(p))
    );
    content_en = translatedParagraphs.join("\n\n");
  }

  const date_en = formatEnglishDate(
    article.timestampMs,
    article.date || article.dateLabel
  );

  return {
    ...article,
    title_en: title_en || article.title,
    summary_en: summary_en || (content_en ? content_en.slice(0, 140) : ""),
    content_en: content_en || article.content,
    category_en:
      category_en || (isHomey ? "ABC Homey News" : "Company News"),
    date_en,
    author_en: author_en || "Siriporn Wattanakul",
    tags_en:
      translatedTags.length > 0
        ? translatedTags
        : isHomey
        ? ["ABC Homey", "Smart Water"]
        : ["The 8th Floor", "Press Release"],
    blocks: translatedBlocks.length > 0 ? translatedBlocks : article.blocks,
  };
}

// ฟังก์ชันกลางสำหรับแปลงข้อมูลข่าวตามภาษาปัจจุบัน (ใช้ร่วมกันทุกหน้า)
export function localizeNewsItem(item, t, lang) {
  if (!item) return item;
  const isDefault = String(item.id || "").startsWith("default-");

  if (isDefault) {
    const k = `main.news.${item.id}`;
    const p1 = t(`${k}.content`, "");
    const p2 = t(`${k}.content2`, "");
    return {
      ...item,
      title: t(`${k}.title`, item.title),
      date: t(`${k}.date`, item.date),
      category: t(`${k}.category`, item.category),
      author:
        lang === "en" ? t("news.defaultAuthor", item.author) : item.author,
      content: p1 && p2 ? `${p1}\n\n${p2}` : p1 || item.content,
      tags: Array.isArray(item.tags)
        ? item.tags
            .map((fallbackTag, i) => t(`${k}.tags.${i}`, fallbackTag))
            .filter(Boolean)
        : item.tags,
    };
  }

  if (lang === "en") {
    const isHomey =
      item.serviceType === "ABC Homey" || item.service === "ABC Homey";
    return {
      ...item,
      title: item.title_en || item.title,
      summary: item.summary_en || item.summary,
      content: item.content_en || item.content,
      category:
        item.category_en ||
        (isHomey ? t("main.news.catHomey") : t("main.news.catCorp")),
      date:
        item.date_en ||
        formatEnglishDate(item.timestampMs, item.date || item.dateLabel),
      author: item.author_en || t("news.defaultAuthor", item.author),
      tags:
        Array.isArray(item.tags_en) && item.tags_en.length > 0
          ? item.tags_en
          : item.tags,
      blocks: Array.isArray(item.blocks)
        ? item.blocks.map((b) => ({
            ...b,
            text: b.text_en || b.text,
            caption: b.caption_en || b.caption,
          }))
        : item.blocks,
    };
  }

  return item;
}

// แปลข่าวเก่าใน localStorage ที่ยังไม่มีคำแปลภาษาอังกฤษให้อัตโนมัติเบื้องหลัง
let backfillRunning = false;

export async function ensureStoredNewsTranslated() {
  if (backfillRunning || typeof window === "undefined") return;
  backfillRunning = true;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const list = JSON.parse(raw);
    if (!Array.isArray(list) || list.length === 0) return;

    const needsTranslation = list.some(
      (item) =>
        item &&
        item.title &&
        (!item.title_en || THAI_CHAR_REGEX.test(item.title_en))
    );

    if (!needsTranslation) return;

    const updated = await Promise.all(
      list.map((item) => {
        if (
          item &&
          item.title &&
          (!item.title_en || THAI_CHAR_REGEX.test(item.title_en))
        ) {
          return translateArticleToEn(item);
        }
        return item;
      })
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("the8thfloor_news_updated"));
  } catch (err) {
    console.error("Auto-backfill news translation failed:", err);
  } finally {
    backfillRunning = false;
  }
}