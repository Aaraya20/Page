
import React, { useEffect, useRef, useState } from "react";
import PageHero from "./PageHero";
import AbcHomeyVideoModal from "./AbcHomeyVideoModal";

export default function ServicesPage({ onNavigate, onOpenDetails }) {
  const [cardsVisible, setCardsVisible] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setCardsVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative overflow-hidden bg-white min-h-screen text-neutral-800">
      <PageHero
        badge="OUR SERVICES"
        title="บริการของเรา"
        description="ABC Homey คือแพลตฟอร์มบริหารจัดการระบบประปาหมู่บ้านที่ช่วยให้การทำงานสะดวก รวดเร็ว และเป็นระบบมากขึ้น ตั้งแต่การบันทึกข้อมูลมิเตอร์ การจัดการข้อมูลผู้ใช้น้ำ ไปจนถึงการคำนวณค่าน้ำและออกใบแจ้งหนี้"
      />

      <style>{`
        @keyframes floatServiceBg {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -20px, 0) scale(1.06); }
        }
        .animate-float-service-bg {
          animation: floatServiceBg 10s ease-in-out infinite;
        }
        .animate-float-service-bg-delayed {
          animation: floatServiceBg 12s ease-in-out 2s infinite;
        }
      `}</style>

      {/* แสงเรืองพื้นหลังแบบนุ่มนวล */}
      <div className="pointer-events-none absolute top-24 -right-24 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl animate-float-service-bg" />

      <div className="pointer-events-none absolute top-80 -left-24 w-80 h-80 rounded-full bg-sky-100/50 blur-3xl animate-float-service-bg-delayed" />

      {/* Main Services List */}
      <section
        ref={sectionRef}
        id="abc-homey-service"
        className="relative z-10 pt-12 sm:pt-16 pb-12 sm:pb-16 scroll-mt-28 sm:scroll-mt-36"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

          {/* SERVICE 1: ABC Homey */}
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full transition-all duration-700 ease-out ${
              cardsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >

            {/* Left Blue Card */}
            <div className="lg:col-span-6 w-full rounded-2xl bg-gradient-to-br from-[#0284c7] via-[#0277bd] to-[#0369a1] border-2 border-[#0369a1] text-white p-6 sm:p-8 lg:p-10 shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3">
                  ABC Homey
                </h2>

                <p className="text-sky-100 text-sm sm:text-base leading-relaxed mb-6">
                  แอปจดมิเตอร์น้ำประปาด้วย AI ถ่ายภาพ อ่านค่า บันทึกข้อมูล และจัดทำฐานข้อมูลออกบิลครบในแอปเดียว
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap items-center gap-3 mb-8">

                  {/* รายละเอียดเพิ่มเติม */}
                  <button
                    type="button"
                    onClick={onOpenDetails}
                    className="px-5 py-2.5 rounded-full bg-white text-neutral-900 hover:bg-sky-50 font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                  >
                    รายละเอียดเพิ่มเติม
                  </button>

                  {/* ดูวิดีโอ ABC Homey */}
                  <button
                    type="button"
                    onClick={() => setIsVideoOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      play_arrow
                    </span>

                    <span>ดูวิดีโอ</span>
                  </button>

                  {/* ทดลองใช้ */}
                  <a
                    href="#contact"
                    onClick={(e) => onNavigate(e, "#contact", "contact")}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#0284c7] hover:bg-sky-50 text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      auto_awesome
                    </span>

                    <span>ทดลองใช้</span>
                  </a>
                </div>
              </div>

              {/* ABC Homey Logo */}
              <div className="w-full sm:w-60 h-44 sm:h-52 rounded-2xl bg-[#0ea5e9] border-2 border-white/30 shadow-lg flex flex-col items-center justify-center text-center p-4 select-none">

                <div className="flex items-center gap-1.5 text-white mb-1">
                  <span className="material-symbols-outlined text-[24px]">
                    water_drop
                  </span>

                  <span className="material-symbols-outlined text-[22px]">
                    photo_camera
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                  ABC
                </div>

                <div className="text-[10px] font-bold tracking-widest text-sky-100 uppercase mt-0.5">
                  HOMEY SYSTEM
                </div>

                <div className="flex items-center gap-2 mt-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white" />

                  <div className="h-1 w-12 bg-white rounded-full" />

                  <span className="w-2.5 h-2.5 rounded-full bg-white" />
                </div>
              </div>
            </div>

            {/* Right Service Overview Card */}
            <div className="lg:col-span-6 w-full rounded-2xl bg-slate-50/70 border-2 border-slate-300 p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col justify-between">
              <div>

                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  <span className="material-symbols-outlined text-[18px] text-[#0284c7]">
                    info
                  </span>

                  <span>เกี่ยวกับบริการ</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0284c7] mb-3">
                  AI Smart Water Meter OCR
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  ระบบจดมิเตอร์น้ำประปาอัจฉริยะด้วย AI
                </p>

                <div className="space-y-3">

                  {/* Feature 1 */}
                  <div className="rounded-xl bg-white border border-slate-300 p-4 flex items-start gap-3.5 shadow-2xs">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-[#0284c7] shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        verified
                      </span>
                    </div>

                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                        อ่านค่าแม่นยำกว่า 95% (20 วินาที/ครัวเรือน)
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                        ผ่านการเทรนและทดสอบมากกว่า 10,000 ภาพ
                      </p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="rounded-xl bg-white border border-slate-300 p-4 flex items-start gap-3.5 shadow-2xs">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-[#0284c7] shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        devices
                      </span>
                    </div>

                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                        ใช้งานง่ายผ่านโทรศัพท์ (Android/iOS)
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                        คนจดมิเตอร์ถ่ายภาพหน้างานผ่านมือถือ
                      </p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="rounded-xl bg-white border border-slate-300 p-4 flex items-start gap-3.5 shadow-2xs">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-[#0284c7] shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        receipt_long
                      </span>
                    </div>

                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                        ออกใบแจ้งหนี้พร้อมรูปหลักฐาน & QR Code
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                        คำนวณหน่วยน้ำอัตโนมัติ แนบภาพถ่ายมิเตอร์รอบก่อนหน้า-ปัจจุบัน และสแกนจ่ายผ่าน QR Code ได้ทันที
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AbcHomeyVideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
      />
    </div>
  );
}
