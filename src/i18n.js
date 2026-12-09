// ===== 1) นำเข้าไลบรารีและไฟล์ข้อความ =====
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import th from "./locales/th.json";
import en from "./locales/en.json";

// ===== 2) ตั้งค่าระบบแปลภาษา =====
i18n
  .use(LanguageDetector) // ตัวตรวจจับ/จำภาษาของผู้ใช้
  .use(initReactI18next) // เชื่อม i18next เข้ากับ React (ให้ใช้ useTranslation ได้)
  .init({
    // ข้อความของแต่ละภาษา
    resources: {
      th: { translation: th },
      en: { translation: en },
    },

    // ภาษาสำรอง: ใช้เมื่อยังไม่เคยเลือกภาษา หรือหา key ในภาษาปัจจุบันไม่เจอ
    fallbackLng: "en",

    // ภาษาที่เว็บรองรับ (ภาษาอื่นจะถูกมองว่าไม่รองรับและใช้ fallbackLng)
    supportedLngs: ["th", "en"],

    // ให้ "th-TH" หรือ "en-US" ถูกมองเป็น "th" / "en"
    load: "languageOnly",

    // วิธีตรวจจับภาษา
    detection: {
      order: ["localStorage"], // ดูจากที่เคยเลือกไว้เท่านั้น
      caches: ["localStorage"], // เมื่อเลือกภาษา ให้จำไว้ใน localStorage
    },

    // React ป้องกัน XSS ให้อยู่แล้ว ไม่ต้องให้ i18next escape ซ้ำ
    interpolation: { escapeValue: false },
  });

// ===== 3) อัปเดตแท็ก <html lang="..."> ทุกครั้งที่เปลี่ยนภาษา =====
// ช่วยเรื่อง SEO, screen reader และการเลือกฟอนต์ของเบราว์เซอร์
i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
});

export default i18n;