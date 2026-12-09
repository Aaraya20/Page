// src/components/LanguageProvider.jsx
// ตัวจัดการภาษาและสแกนแปล DOM ทั้งหน้าเว็บอัตโนมัติ (ไม่ต้องใช้ไฟล์ en.json / th.json)

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import {
  getInstantTranslation,
  translateBatchThToEn,
} from "../lib/autoTranslate";

const LANG_STORAGE_KEY = "i18nextLng";
const THAI_CHAR_REGEX = /[\u0E00-\u0E7F]/;
const TRANSLATABLE_ATTRS = ["placeholder", "title", "aria-label", "alt"];
const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "CODE",
  "PRE",
  "SVG",
  "TEXTAREA",
]);

const LanguageContext = createContext({
  lang: "th",
  setLang: () => {},
  toggleLang: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}

function splitWhitespace(str = "") {
  const m = String(str).match(/^(\s*)([\s\S]*?)(\s*)$/);
  return m ? [m[1], m[2], m[3]] : ["", str, ""];
}

function isSkippedElement(el) {
  if (!el || el.nodeType !== 1) return true;
  if (SKIP_TAGS.has(el.tagName)) return true;
  if (el.isContentEditable) return true;
  if (el.closest("[data-no-translate], [translate='no']")) return true;
  if (
    el.classList &&
    (el.classList.contains("material-symbols-outlined") ||
      el.classList.contains("material-icons"))
  ) {
    return true;
  }
  return false;
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved =
        localStorage.getItem(LANG_STORAGE_KEY) ||
        localStorage.getItem("the8thfloor_lang") ||
        "";
      return saved.startsWith("en") ? "en" : "th";
    } catch {
      return "th";
    }
  });

  const langRef = useRef(lang);
  langRef.current = lang;

  const setLang = useCallback((next) => {
    const normalized = next === "en" ? "en" : "th";
    setLangState(normalized);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, normalized);
      localStorage.setItem("the8thfloor_lang", normalized);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(langRef.current === "th" ? "en" : "th");
  }, [setLang]);

  // คืนค่าข้อความภาษาไทยต้นฉบับทุกจุดบนหน้าจอทันที (0 ms)
  const restoreOriginalThai = useCallback(() => {
    if (typeof document === "undefined" || !document.body) return;

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );
    let node;
    while ((node = walker.nextNode())) {
      if (node.__origText !== undefined) {
        if (node.nodeValue !== node.__origText) {
          node.nodeValue = node.__origText;
        }
        node.__origText = undefined;
        node.__lastTranslated = undefined;
      }
    }

    const elements = document.body.querySelectorAll("*");
    for (const el of elements) {
      if (!el.__origAttrs) continue;
      for (const attr of TRANSLATABLE_ATTRS) {
        if (el.__origAttrs[attr] !== undefined) {
          if (el.getAttribute(attr) !== el.__origAttrs[attr]) {
            el.setAttribute(attr, el.__origAttrs[attr]);
          }
        }
      }
      el.__origAttrs = undefined;
      el.__lastTranslatedAttrs = undefined;
    }
  }, []);

  // สแกนหน้าเว็บเพื่อแปลข้อความภาษาไทยทั้งหมดเป็นอังกฤษ (ใช้ Instant Cache ก่อน แล้วรวบส่วนที่เหลือส่งแปลแบบ Batch)
  const scanAndTranslatePage = useCallback(async () => {
    if (
      typeof document === "undefined" ||
      !document.body ||
      langRef.current !== "en"
    ) {
      return;
    }

    const pendingNodes = [];
    const pendingAttrs = [];
    const batchStrings = new Set();

    // 1) สแกน Text Nodes ทั้งหน้า
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(textNode) {
          const parent = textNode.parentElement;
          if (!parent || isSkippedElement(parent)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      }
    );

    let node;
    while ((node = walker.nextNode())) {
      const currentVal = node.nodeValue || "";

      // ถ้า nodeValue ตรงกับคำแปลล่าสุดที่เราเพิ่งใส่ลงไป แปลว่าไม่ได้ถูก React เปลี่ยนค่า -> ข้ามได้เลย
      if (
        node.__lastTranslated !== undefined &&
        currentVal === node.__lastTranslated
      ) {
        continue;
      }

      // React เพิ่งสร้างหรืออัปเดตค่าใหม่ใน Text Node นี้ -> บันทึกต้นฉบับใหม่
      const [leading, core, trailing] = splitWhitespace(currentVal);
      if (!core || !THAI_CHAR_REGEX.test(core)) {
        continue;
      }

      node.__origText = currentVal;

      const instant = getInstantTranslation(core);
      if (instant !== null) {
        const nextVal = `${leading}${instant}${trailing}`;
        node.__lastTranslated = nextVal;
        if (node.nodeValue !== nextVal) {
          node.nodeValue = nextVal;
        }
      } else {
        batchStrings.add(core);
        pendingNodes.push({ node, origVal: currentVal, leading, core, trailing });
      }
    }

    // 2) สแกน Attributes (เช่น placeholder ในฟอร์มติดต่อเรา / ฟอร์มฝ่ายกฎหมาย)
    const allElements = document.body.querySelectorAll(
      "[placeholder], [title], [aria-label], [alt]"
    );
    for (const el of allElements) {
      if (isSkippedElement(el)) continue;

      if (!el.__origAttrs) el.__origAttrs = {};
      if (!el.__lastTranslatedAttrs) el.__lastTranslatedAttrs = {};

      for (const attr of TRANSLATABLE_ATTRS) {
        const val = el.getAttribute(attr);
        if (!val) continue;

        if (
          el.__lastTranslatedAttrs[attr] !== undefined &&
          val === el.__lastTranslatedAttrs[attr]
        ) {
          continue;
        }

        const [leading, core, trailing] = splitWhitespace(val);
        if (!core || !THAI_CHAR_REGEX.test(core)) continue;

        el.__origAttrs[attr] = val;

        const instant = getInstantTranslation(core);
        if (instant !== null) {
          const nextVal = `${leading}${instant}${trailing}`;
          el.__lastTranslatedAttrs[attr] = nextVal;
          if (el.getAttribute(attr) !== nextVal) {
            el.setAttribute(attr, nextVal);
          }
        } else {
          batchStrings.add(core);
          pendingAttrs.push({ el, attr, origVal: val, leading, core, trailing });
        }
      }
    }

    if (batchStrings.size === 0) return;

    // 3) ส่งแปลประโยคที่ยังไม่อยู่ใน Cache พร้อมกันรวดเดียวแบบ Batch
    const translatedMap = await translateBatchThToEn([...batchStrings]);

    if (langRef.current !== "en") return;

    for (const item of pendingNodes) {
      if (!item.node.isConnected) continue;
      // อัปเดตเฉพาะเมื่อ Text Node ยังเป็นข้อความต้นฉบับเดิม
      if (item.node.nodeValue !== item.origVal) continue;
      const enCore = translatedMap.get(item.core);
      if (enCore) {
        const nextVal = `${item.leading}${enCore}${item.trailing}`;
        item.node.__lastTranslated = nextVal;
        item.node.nodeValue = nextVal;
      }
    }

    for (const item of pendingAttrs) {
      if (!item.el.isConnected) continue;
      if (item.el.getAttribute(item.attr) !== item.origVal) continue;
      const enCore = translatedMap.get(item.core);
      if (enCore) {
        const nextVal = `${item.leading}${enCore}${item.trailing}`;
        if (!item.el.__lastTranslatedAttrs) item.el.__lastTranslatedAttrs = {};
        item.el.__lastTranslatedAttrs[item.attr] = nextVal;
        item.el.setAttribute(item.attr, nextVal);
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;

    if (lang === "th") {
      restoreOriginalThai();
      return;
    }

    scanAndTranslatePage();

    let debounceTimer = null;
    const observer = new MutationObserver(() => {
      if (langRef.current !== "en") return;
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        scanAndTranslatePage();
      }, 35);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      clearTimeout(debounceTimer);
      observer.disconnect();
    };
  }, [lang, restoreOriginalThai, scanAndTranslatePage]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
