import React from "react";

export default function HeroSection({ onNavigate }) {
  const heroDescription =
    "บริษัท เดอะเอทฟลอร์ จำกัด พัฒนาเทคโนโลยี Image Processing และ Artificial Intelligence เพื่อเปลี่ยนข้อมูลจากภาพให้เป็นข้อมูลดิจิทัลที่นำไปใช้งานได้จริง พร้อมต่อยอดเป็น ABC Homey แพลตฟอร์มบริหารจัดการระบบประปาหมู่บ้าน";

  return (
    <section className="relative min-h-[92vh] pt-20 flex flex-col justify-between bg-[#15171b] text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt={"ภาพพื้นหลังอาคารสำนักงาน บริษัท ดิเอทฟลอร์ จำกัด"}
          className="w-full h-full object-cover object-bottom opacity-35 grayscale contrast-125 scale-105"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuANOTgpMjImVuhAhdASDkhvTPqdTcrq3Rpm0r2tNJlu1WgvzFr6LXILuo6uT4uYxwFkTyaGHjEDwzCwUdPeVdb3gZFC17eMk52QDcQ-sdanm0l0VUPe3aeE5FS9V71Tday6veWj6VQUrdwngo7gFtB_B_L_4zM0_wXj1UpWw5irknUbHaKKPN7Clb5kbyi83e-w-w1GLpb-RjQ0u7yGYe25Jh-qpzTnI-SscOeGbgI"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111317] via-[#111317]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-[#111317]/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-6 w-full pt-24 pb-16 flex-grow flex flex-col justify-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-3">
            The8thFloor Co.,Ltd.
          </h1>
          <p className="text-xl sm:text-2xl text-neutral-300 font-light mb-8 leading-relaxed">
            {heroDescription}
          </p>
          <p className="hidden">
            บริษัทดิเอทฟลอร์ จำกัด
          </p>
          <div>
            <a
              className="inline-flex items-center justify-center px-8 py-3 rounded bg-[#8e1b24] hover:bg-[#6b141b] text-white font-medium text-base tracking-wide transition-all duration-200 shadow-lg shadow-[#8e1b24]/30 hover:scale-105"
              href="#about"
              onClick={(e) => onNavigate(e, "#about")}
            >
              เกี่ยวกับเรา
            </a>
          </div>
        </div>
      </div>

      {/* Quick Contact Floating Glass Bar */}
      <div className="relative z-20 w-full pb-8 px-4 sm:px-6">
        <div className="max-w-[1240px] mx-auto bg-[#1b1e24]/85 backdrop-blur-xl border border-dashed border-indigo-400/40 lg:border-solid lg:border-neutral-700/60 rounded-2xl p-2.5 sm:p-4 lg:p-6 shadow-2xl shadow-black/60">
          <div className="grid grid-cols-5 gap-2 sm:gap-3 lg:gap-6 lg:divide-x divide-neutral-700/50">
            {/* Facebook */}
            <a
              aria-label="Facebook"
              className="flex items-center justify-center lg:justify-start gap-4 group aspect-square lg:aspect-auto p-0 lg:p-2 bg-white/[0.04] lg:bg-transparent border border-neutral-700/40 lg:border-0 hover:bg-white/5 rounded-2xl lg:rounded-xl transition-colors min-w-0"
              href="https://www.facebook.com/The8thFloorTH"
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="w-3/5 h-3/5 lg:w-12 lg:h-12 max-w-12 max-h-12 rounded-xl bg-[#1877F2]/15 text-[#1877F2] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
              <div className="hidden lg:block min-w-0">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  เฟสบุ๊ค
                </div>
                <div className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors truncate">
                  The8thFloorTH
                </div>
              </div>
            </a>

            {/* Line */}
            <a
              aria-label="LINE"
              className="flex items-center justify-center lg:justify-start gap-4 group aspect-square lg:aspect-auto p-0 lg:p-2 lg:pl-6 bg-white/[0.04] lg:bg-transparent border border-neutral-700/40 lg:border-0 hover:bg-white/5 rounded-2xl lg:rounded-xl transition-colors min-w-0"
              href="https://line.me/ti/p/~@the8thfloor"
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="w-3/5 h-3/5 lg:w-12 lg:h-12 max-w-12 max-h-12 rounded-xl bg-[#06C755]/15 text-[#06C755] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.066.477.202l2.484 3.376V8.108c0-.345.282-.63.63-.63.345 0 .626.285.626.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
                </svg>
              </div>
              <div className="hidden lg:block min-w-0">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  ไลน์
                </div>
                <div className="text-sm font-medium text-white group-hover:text-green-400 transition-colors truncate">
                  @the8thfloor
                </div>
              </div>
            </a>

            {/* TikTok */}
            <a
              aria-label="TikTok"
              className="flex items-center justify-center lg:justify-start gap-4 group aspect-square lg:aspect-auto p-0 lg:p-2 lg:pl-6 bg-white/[0.04] lg:bg-transparent border border-neutral-700/40 lg:border-0 hover:bg-white/5 rounded-2xl lg:rounded-xl transition-colors min-w-0"
              href="https://www.tiktok.com/@the8thfloor.cnx"
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="w-3/5 h-3/5 lg:w-12 lg:h-12 max-w-12 max-h-12 rounded-xl bg-white/10 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.99-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.76 1.34-.03 2.56-.89 3.01-2.15.22-.56.3-1.17.3-1.78.02-5.72.01-11.43.01-17.15z" />
                </svg>
              </div>
              <div className="hidden lg:block min-w-0">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  TikTok
                </div>
                <div className="text-sm font-medium text-white group-hover:text-red-400 transition-colors truncate">
                  the8thfloor.cnx (Official)
                </div>
              </div>
            </a>

            {/* Email */}
            <a
              aria-label={"อีเมล"}
              className="flex items-center justify-center lg:justify-start gap-4 group aspect-square lg:aspect-auto p-0 lg:p-2 lg:pl-6 bg-white/[0.04] lg:bg-transparent border border-neutral-700/40 lg:border-0 hover:bg-white/5 rounded-2xl lg:rounded-xl transition-colors min-w-0"
              href="mailto:the8thfloorth@gmail.com"
            >
              <div className="w-3/5 h-3/5 lg:w-12 lg:h-12 max-w-12 max-h-12 rounded-xl bg-[#EA4335]/15 text-[#EA4335] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[20px] sm:text-[24px]">
                  mail
                </span>
              </div>
              <div className="hidden lg:block min-w-0">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  อีเมล
                </div>
                <div className="text-sm font-medium text-white group-hover:text-red-400 transition-colors truncate">
                  the8thfloorth@gmail.com
                </div>
              </div>
            </a>

            {/* Phone */}
            <a
              aria-label={"โทรศัพท์"}
              className="flex items-center justify-center lg:justify-start gap-4 group aspect-square lg:aspect-auto p-0 lg:p-2 lg:pl-6 bg-white/[0.04] lg:bg-transparent border border-neutral-700/40 lg:border-0 hover:bg-white/5 rounded-2xl lg:rounded-xl transition-colors min-w-0"
              href="tel:0884992642"
            >
              <div className="w-3/5 h-3/5 lg:w-12 lg:h-12 max-w-12 max-h-12 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[20px] sm:text-[24px]">
                  call
                </span>
              </div>
              <div className="hidden lg:block min-w-0">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  โทรศัพท์
                </div>
                <div className="text-sm font-medium text-white group-hover:text-amber-300 transition-colors truncate">
                  0884992642
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
