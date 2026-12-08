import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const STORAGE_KEY = "the8thfloor_cookie_consent";

// รูปแบบไทย (พ.ศ.) ใช้บันทึกลง localStorage ให้หน้าแอดมิน
function formatThaiVisitTime(dateObj = new Date()) {
  const thaiMonths = [
    "ม.ค.",
    "ก.พ.",
    "มี.ค.",
    "เม.ย.",
    "พ.ค.",
    "มิ.ย.",
    "ก.ค.",
    "ส.ค.",
    "ก.ย.",
    "ต.ค.",
    "พ.ย.",
    "ธ.ค.",
  ];
  const day = dateObj.getDate();
  const month = thaiMonths[dateObj.getMonth()];
  const year = dateObj.getFullYear() + 543;
  const hours = String(dateObj.getHours()).padStart(2, "0");
  const minutes = String(dateObj.getMinutes()).padStart(2, "0");
  const seconds = String(dateObj.getSeconds()).padStart(2, "0");
  return `${day} ${month} ${year} เวลา ${hours}:${minutes}:${seconds} น.`;
}

// รูปแบบอังกฤษ ใช้แสดงบนแบนเนอร์เมื่อเลือก English
function formatEnglishVisitTime(dateObj = new Date()) {
  const months = [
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
  const hours = String(dateObj.getHours()).padStart(2, "0");
  const minutes = String(dateObj.getMinutes()).padStart(2, "0");
  const seconds = String(dateObj.getSeconds()).padStart(2, "0");
  return `${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()} at ${hours}:${minutes}:${seconds}`;
}

export default function CookieConsentBanner({ activePage, onNavigate }) {
  const { t, i18n } = useTranslation();

  const [consentData, setConsentData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (err) {
      console.error("Failed to read cookie consent:", err);
    }
    return null;
  });

  const [visitDate] = useState(() => new Date());
  const sessionVisitTime = formatThaiVisitTime(visitDate);
  const displayVisitTime =
    i18n.resolvedLanguage === "en"
      ? formatEnglishVisitTime(visitDate)
      : sessionVisitTime;

  const [isVisible, setIsVisible] = useState(() => !consentData);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    consentData ? Boolean(consentData.analytics) : true
  );

  useEffect(() => {
    try {
      const visitLog = {
        page: activePage || "home",
        visitedAt: sessionVisitTime,
        isoTime: new Date().toISOString(),
      };
      localStorage.setItem(
        "the8thfloor_last_page_visit",
        JSON.stringify(visitLog)
      );
    } catch (err) {
      console.error("Failed to store page visit time:", err);
    }
  }, [activePage, sessionVisitTime]);

  const saveConsent = (mode, analyticsAllowed) => {
    const now = new Date();
    const record = {
      mode,
      essential: true,
      analytics: analyticsAllowed,
      page: activePage || "home",
      visitedAt: sessionVisitTime,
      updatedAt: formatThaiVisitTime(now),
    };
    setConsentData(record);
    setAnalyticsEnabled(analyticsAllowed);
    setIsCustomizeOpen(false);
    setIsVisible(false);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      window.dispatchEvent(
        new CustomEvent("the8thfloor_cookie_updated", { detail: record })
      );
    } catch (err) {
      console.error("Failed to save cookie consent:", err);
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label={t("cookie.ariaLabel")}
      className="fixed bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 z-40 max-w-5xl mx-auto"
    >
      <div className="bg-white/95 backdrop-blur-md border border-neutral-200 shadow-2xl rounded-2xl p-4 sm:p-5 text-neutral-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#800020]/10 text-[#800020]">
                <span className="material-symbols-outlined text-[14px]">
                  cookie
                </span>
                <span>{t("cookie.badge")}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
                <span className="material-symbols-outlined text-[13px] text-[#8e1b24]">
                  schedule
                </span>
                <span>
                  {t("cookie.visited", {
                    page: activePage || "home",
                    time: displayVisitTime,
                  })}
                </span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              {t("cookie.websiteOf")}{" "}
              <strong className="text-neutral-900">
                The 8th Floor Co., Ltd.
              </strong>{" "}
              {t("cookie.description")}{" "}
              <a
                href="#privacy"
                onClick={(e) => {
                  setIsVisible(false);
                  if (onNavigate) onNavigate(e, "#privacy", "privacy");
                }}
                className="text-[#8e1b24] font-semibold underline hover:text-[#6b141b] cursor-pointer"
              >
                {t("cookie.readPolicy")}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCustomizeOpen((prev) => !prev)}
              className="px-3.5 py-2 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold cursor-pointer"
            >
              {t("cookie.settings")}
            </button>

            <button
              type="button"
              onClick={() => saveConsent("essential_only", false)}
              className="px-3.5 py-2 rounded-lg border border-neutral-300 bg-neutral-50 hover:bg-neutral-100 text-neutral-700 text-xs font-semibold cursor-pointer"
            >
              {t("cookie.essentialOnly")}
            </button>

            <button
              type="button"
              onClick={() => saveConsent("accepted_all", true)}
              className="px-4 py-2 rounded-lg bg-[#800020] hover:bg-[#8e1b24] text-white text-xs font-semibold shadow-sm cursor-pointer"
            >
              {t("cookie.acceptAll")}
            </button>
          </div>
        </div>

        {isCustomizeOpen && (
          <div className="mt-4 pt-4 border-t border-neutral-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-neutral-700 font-medium">
                <input
                  type="checkbox"
                  checked
                  disabled
                  className="rounded accent-[#800020]"
                />
                <span>{t("cookie.essentialLabel")}</span>
              </label>
              <label className="flex items-center gap-2 text-neutral-700 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="rounded accent-[#800020] cursor-pointer"
                />
                <span>{t("cookie.analyticsLabel")}</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => saveConsent("custom", analyticsEnabled)}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold self-start sm:self-center cursor-pointer"
            >
              {t("cookie.saveSettings")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}