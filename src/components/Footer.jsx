import React from "react";
import CompanyLogo from "./CompanyLogo";

export default function Footer({ onNavigate }) {
  const handleNav = (e, href, id) => {
    if (typeof onNavigate === "function") {
      onNavigate(e, href, id);
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#09090b] text-white border-t border-neutral-800/90 scroll-mt-20"
      style={{ fontFamily: "'Prompt', 'Inter', sans-serif" }}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-3">
            <CompanyLogo
              className="h-14 sm:h-16 w-auto"
              showSubtext={false}
              variant="dark"
              onClick={(e) => handleNav(e, "#top", "home")}
            />
            <div className="text-lg sm:text-xl font-black tracking-tight text-white">
              The 8th Floor Co., Ltd.
            </div>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: "#730f1b" }}
            >
              บริษัท ดิเอทฟลอร์ จำกัด
            </p>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md">
              ผู้พัฒนาเทคโนโลยี AI Image Processing และโซลูชันอัจฉริยะเพื่อการบริหารจัดการสาธารณูปโภคและพลังงาน
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: "#730f1b" }}
            >
              เมนูนำทาง
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
              <li>
                <a
                  href="#top"
                  onClick={(e) => handleNav(e, "#top", "home")}
                  className="hover:text-white transition-colors"
                >
                  หน้าแรก
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNav(e, "#services", "services")}
                  className="hover:text-white transition-colors"
                >
                  บริการของเรา
                </a>
              </li>
              <li>
                <a
                  href="#news"
                  onClick={(e) => handleNav(e, "#news", "news")}
                  className="hover:text-white transition-colors"
                >
                  ข่าวสาร
                </a>
              </li>
              <li>
                <a
                  href="#partner"
                  onClick={(e) => handleNav(e, "#partner", "partner")}
                  className="hover:text-white transition-colors"
                >
                  พันธมิตร
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNav(e, "#about", "about")}
                  className="hover:text-white transition-colors"
                >
                  เกี่ยวกับเรา
                </a>
              </li>
              <li>
                <a
                  href="#privacy"
                  onClick={(e) => handleNav(e, "#privacy", "privacy")}
                  className="hover:text-white transition-colors"
                >
                  นโยบายความเป็นส่วนตัว
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(e) => handleNav(e, "#terms", "terms")}
                  className="hover:text-white transition-colors"
                >
                  ข้อกำหนดการใช้บริการ
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT US */}
          <div className="lg:col-span-4 space-y-3">
            <h3
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: "#730f1b" }}
            >
              ติดต่อเรา
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
              <li>
                <a
                  href="tel:0884992642"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-[18px] shrink-0"
                    style={{ color: "#730f1b" }}
                  >
                    call
                  </span>
                  <span>0884992642</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:the8thfloorth@gmail.com"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <span
                    className="material-symbols-outlined text-[18px] shrink-0"
                    style={{ color: "#730f1b" }}
                  >
                    mail
                  </span>
                  <span>the8thfloorth@gmail.com</span>
                </a>
              </li>

              <li>
                <a
                  href="https://facebook.com/The8thFloorTH"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    style={{ fill: "#730f1b" }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>Facebook: The8thFloorTH</span>
                </a>
              </li>

              <li>
                <a
                  href="https://line.me/R/ti/p/@the8thfloor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-[18px] shrink-0"
                    style={{ color: "#730f1b" }}
                  >
                    chat
                  </span>
                  <span>LINE: @the8thfloor</span>
                </a>
              </li>

              <li>
                <a
                  href="https://www.tiktok.com/@the8thfloor.cnx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    style={{ fill: "#730f1b" }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>TikTok: the8thfloor.cnx</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-neutral-800/80 bg-black/40">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-center text-center gap-2 text-xs text-neutral-400">
          <div>
            © {new Date().getFullYear()} The 8th Floor Co., Ltd. (
            {"บริษัท ดิเอทฟลอร์ จำกัด"}). {"สงวนลิขสิทธิ์ทั้งหมด"}
          </div>
        </div>
      </div>
    </footer>
  );
}