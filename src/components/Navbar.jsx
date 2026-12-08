import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import CompanyLogo from "./CompanyLogo";
import LanguageSwitch from "./LanguageSwitch";

export default function Navbar({
  navItems = [],
  activePage = "home",
  onNavigate,
}) {
  const { t } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleItemClick = (e, item) => {
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(e, item.href, item.id);
    }
  };

  // ล็อกการเลื่อนหน้าเว็บด้านหลังตอนเปิดเมนู + กด Esc เพื่อปิด
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [isMobileMenuOpen]);

  // ถ้าขยายหน้าจอเป็นเดสก์ท็อป ให้ปิดเมนูมือถืออัตโนมัติ
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => {
      if (e.matches) setIsMobileMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 text-white shadow-md">
        <div className="max-w-[1280px] mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* โลโก้บริษัท */}
          <div className="flex items-center shrink-0">
            <CompanyLogo
              className="h-7 sm:h-9 w-auto"
              showSubtext={false}
              variant="dark"
              onClick={(e) => {
                setIsMobileMenuOpen(false);
                if (onNavigate) onNavigate(e, "#top", "home");
              }}
            />
          </div>

          {/* เมนูเดสก์ท็อป (>= 1024px) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleItemClick(e, item)}
                  className={`px-2.5 xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#800020] text-white"
                      : "text-neutral-200 hover:text-white hover:bg-neutral-800"
                  }`}
                >
                  {t(`nav.${item.id}`, item.label)}
                </a>
              );
            })}
          </nav>

          {/* ฝั่งขวา: สวิตช์ภาษา, ปุ่มแฮมเบอร์เกอร์ */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitch />

            <button
              type="button"
              aria-label={t("nav.toggleMenu")}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-white transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* ===== Drawer สไลด์ข้าง (มือถือ/แท็บเล็ต < 1024px) ===== */}

      {/* พื้นหลังมืดโปร่งแสง กดแล้วปิดเมนู */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
        className={`lg:hidden fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* แผงเมนูที่สไลด์เข้ามาจากขวา */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.menuTitle")}
        className={`lg:hidden fixed top-0 right-0 bottom-0 z-[70] w-[80%] max-w-[320px] bg-neutral-950 border-l border-neutral-800 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* หัวแผง: ชื่อเมนู + ปุ่มปิด */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-neutral-800 shrink-0">
          <span className="text-sm font-semibold text-neutral-300">
            {t("nav.menuTitle")}
          </span>
          <button
            type="button"
            aria-label={t("nav.closeMenu")}
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* รายการเมนู (เลื่อนได้ถ้ายาวเกินจอ) */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleItemClick(e, item)}
                className={`flex items-center px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#800020] text-white"
                    : "text-neutral-200 hover:bg-neutral-800 hover:text-white"
                }`}
              >
                {t(`nav.${item.id}`, item.label)}
              </a>
            );
          })}
        </nav>
      </aside>
    </>
  );
}