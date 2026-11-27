import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

const LANG_STORAGE_KEY = "the8thfloor_lang";

// พจนานุกรมคำศัพท์และประโยค (เรียงจากยาวไปสั้น เพื่อให้แปลประโยคยาวก่อนคำสั้น)
const RAW_DICTIONARY = [
  [
    "บริษัท Start up ที่ริเริ่มจากงานวิจัยของคณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ โดยมี Technology คือ การแปลงข้อมูลภาพเป็นตัวเลข (Image Processing and Artificial Intelligence) และนำไปประมวลผลในลักษณะต่างๆ",
    "A startup initiated from research at the Faculty of Engineering, Chiang Mai University, specializing in converting visual data into digits (Image Processing & AI) for diverse analytics",
  ],
  [
    "ได้รับงบประมาณจากหน่วยบริหารและจัดการทุนด้านการเพิ่มความสามารถในการแข่งขันของประเทศ (บพข.) ให้ดำเนินโครงการแพลตฟอร์มปัญญาประดิษฐ์สำหรับการตรวจวัดค่าและบริหารจัดการพลังงานในสถานประกอบการประเภท SMEs",
    "Funded by PMUC to develop an AI platform for energy metering and management in SMEs",
  ],
  [
    "SPIN-OFF จากโครงการฯ เพื่อนำผลงานจากโครงการฯ ขยายผลใช้เชิงพาณิชย์ โดยได้ก่อตั้ง บริษัท ดิเอทฟลอร์ จำกัด (THE 8TH FLOOR CO., LTD.) และปัจจุบันเป็นบริษัทในเครือโฮลดิ้งของมหาวิทยาลัยเชียงใหม่",
    "Spun off to commercialize research innovations by establishing The 8th Floor Co., Ltd., under Chiang Mai University's holding company",
  ],
  [
    "ประสบการณ์ในการเป็นที่ปรึกษาด้านการบริหารจัดการพลังงานในโรงงาน",
    "Industrial Energy Management Consulting Experience",
  ],
  [
    "การอนุรักษ์พลังงาน และการจัดการพลังงานในอาคารธุรกิจ/โรงงานอุตสาหกรรมทั่วประเทศ",
    "Energy conservation and management for commercial buildings and industrial factories nationwide",
  ],
  [
    "ผู้ใช้งานไม่ต้องลงทุนติดตั้งอุปกรณ์เพิ่มเติม เพียงแค่ใช้มือถือถ่ายภาพ",
    "No additional hardware installation required—simply capture photos with a smartphone",
  ],
  [
    "ที่ปรึกษาด้านการตรวจวิเคราะห์การใช้พลังงาน",
    "Consultants in energy consumption auditing and analysis",
  ],
  [
    "ศูนย์วิจัยเทคโนโลยีพลังงานเพื่อสิ่งแวดล้อม",
    "Energy Technology for Environment Research Center (ETE)",
  ],
  [
    "โครงการวิจัยและพัฒนาแพลตฟอร์ม AI",
    "AI Platform Research & Development Project",
  ],
  [
    "SPIN-OFF จากโครงการฯ สู่การขยายผลเชิงพาณิชย์",
    "Research Spin-off to Commercialization",
  ],
  [
    "บริษัทในเครือโฮลดิ้งของมหาวิทยาลัยเชียงใหม่",
    "A Subsidiary of Chiang Mai University Holding Company",
  ],
  [
    "คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่",
    "Faculty of Engineering, Chiang Mai University",
  ],
  [
    "บริษัท ดิเอทฟลอร์ จำกัด",
    "The 8th Floor Co., Ltd.",
  ],
  ["ความเชี่ยวชาญหลัก (KEY CAPABILITIES)", "KEY CAPABILITIES"],
  ["การวิเคราะห์การใช้พลังงาน", "Energy Consumption Analysis"],
  ["การอนุรักษ์พลังงาน", "Energy Conservation"],
  ["การจัดการด้านพลังงาน", "Energy Management"],
  ["มากกว่า 20 ปี", "Over 20 Years"],
  ["20+ ปี", "20+ Years"],
  ["Nov 2565", "Nov 2022"],
  ["2555", "2012"],
  ["2565", "2022"],
  ["ปัจจุบัน", "Present"],

  // เมนูและปุ่มทั่วไป
  ["ข่าวสารและกิจกรรม", "News & Updates"],
  ["บริการของเรา", "Our Services"],
  ["เกี่ยวกับเรา", "About Us"],
  ["ติดต่อเรา", "Contact Us"],
  ["พาร์ทเนอร์", "Partners"],
  ["หน้าแรก", "Home"],
  ["บริการ", "Services"],
  ["ข่าวสาร", "News"],
  ["แอดมิน", "Admin"],
  ["อ่านเพิ่มเติม", "Read More"],
  ["ดูรายละเอียด", "View Details"],
  ["กลับหน้าหลัก", "Back to Home"],
  ["ส่งข้อความ", "Send Message"],
  ["บันทึกการแก้ไข", "Save Changes"],
  ["เพิ่มข่าวสารใหม่", "Add New Article"],
  ["บันทึกข่าวที่ลง", "Published News History"],
  ["รายการติดต่อสอบถาม", "Customer Inquiries"],
  ["เข้าสู่ระบบแอดมิน", "Admin Login"],
  ["ออกจากระบบ", "Logout"],
  ["นโยบายความเป็นส่วนตัว", "Privacy Policy"],
  ["ข้อกำหนดการใช้งาน", "Terms of Service"],
];

// เรียงจากความยาวมากไปน้อย เพื่อป้องกันคำสั้นทับคำยาว
const DICTIONARY = [...RAW_DICTIONARY].sort((a, b) => b[0].length - a[0].length);
const EN_TO_TH_DICT = [...RAW_DICTIONARY].sort((a, b) => b[1].length - a[1].length);

const LanguageContext = createContext({
  lang: "th",
  setLang: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}

function translateText(rawText, targetLang) {
  if (!rawText || !rawText.trim()) return rawText;
  let result = rawText;

  if (targetLang === "en") {
    for (const [th, en] of DICTIONARY) {
      if (result.includes(th)) {
        result = result.split(th).join(en);
      }
    }
    return result;
  } else {
    for (const [th, en] of EN_TO_TH_DICT) {
      if (result.includes(en)) {
        result = result.split(en).join(th);
      }
    }
    return result;
  }
}

export function applyTranslationToDOM(targetLang) {
  if (typeof document === "undefined" || !document.body) return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (
        tag === "SCRIPT" ||
        tag === "STYLE" ||
        tag === "NOSCRIPT" ||
        parent.closest("[data-no-translate]")
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const nodes = [];
  let current;
  while ((current = walker.nextNode())) {
    nodes.push(current);
  }

  nodes.forEach((node) => {
    if (node.__origText === undefined) {
      node.__origText = node.nodeValue;
    }
    const base = node.__origText;
    const nextVal = targetLang === "th" ? base : translateText(base, "en");
    if (node.nodeValue !== nextVal) {
      node.nodeValue = nextVal;
    }
  });
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "th" || saved === "en") return saved;
    } catch {
      // ignore
    }
    return "th";
  });

  const setLang = useCallback((nextLang) => {
    if (nextLang !== "th" && nextLang !== "en") return;
    setLangState(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // ignore
    }
    applyTranslationToDOM(nextLang);
    window.dispatchEvent(
      new CustomEvent("the8thfloor_lang_updated", { detail: nextLang })
    );
  }, []);

  useEffect(() => {
    applyTranslationToDOM(lang);

    let timer = null;
    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => applyTranslationToDOM(lang), 25);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}