import React, { useState } from "react";
import CompanyLogo from "./CompanyLogo";

export default function Navbar({
  navItems = [],
  activePage = "home",
  onNavigate,
  onOpenAdmin,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleItemClick = (e, item) => {
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(e, item.href, item.id);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 text-white shadow-md">
      <div className="max-w-[1280px] mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* โลโก้บริษัทสีแดงบนแถบสีดำ */}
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

        {/* เมนูนำทางบนหน้าจอขนาดใหญ่ (Desktop >= 1024px) */}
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
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* ปุ่มฝั่งขวา: ปุ่มเข้าหน้า Admin และปุ่มเปิดเมนูมือถือ */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              if (onOpenAdmin) onOpenAdmin();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#800020] hover:bg-[#9e1b2d] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]">
              admin_panel_settings
            </span>
            <span>Admin</span>
          </button>

          <button
            type="button"
            aria-label="เปิดหรือปิดเมนู"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* เมนูสำหรับหน้าจอมือถือและแท็บเล็ต (< 1024px) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-neutral-950 border-t border-neutral-800 shadow-xl px-4 py-3 space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleItemClick(e, item)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold text-center transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#800020] text-white"
                      : "bg-neutral-900 text-neutral-200 hover:bg-neutral-800"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="pt-2 border-t border-neutral-800 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenAdmin) onOpenAdmin();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#800020] hover:bg-[#9e1b2d] text-white text-xs font-semibold cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">
                admin_panel_settings
              </span>
              <span>เข้าสู่ระบบ Admin</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}