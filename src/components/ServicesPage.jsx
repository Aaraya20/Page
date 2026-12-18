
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
        description="ยกระดับการบริหารจัดการสาธารณูปโภคด้วยเทคโนโลยีอัจฉริยะ ลดขั้นตอนการทำงาน เพิ่มความแม่นยำ และสร้างประสิทธิภาพอย่างยั่งยืน"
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

      {/* Background */}
      <div className="pointer-events-none absolute top-24 -right-24 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl animate-float-service-bg" />
      <div className="pointer-events-none absolute top-80 -left-24 w-80 h-80 rounded-full bg-sky-100/50 blur-3xl animate-float-service-bg-delayed" />

      {/* Main Services */}
      <section
        ref={sectionRef}
        id="abc-homey-service"
        className="relative z-10 pt-12 sm:pt-16 pb-12 sm:pb-16 scroll-mt-28 sm:scroll-mt-36"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full transition-all duration-700 ease-out ${
              cardsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            {/* ABC Homey Card */}
            <div className="lg:col-span-6 w-full rounded-2xl bg-gradient-to-br from-[#0284c7] via-[#0277bd] to-[#0369a1] border-2 border-[#0369a1] text-white p-6 sm:p-8 lg:p-10 shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3">
                  ABC Homey
                </h2>

                {/* Slogan */}
                <h3 className="text-base sm:text-xl font-bold text-white mb-3">
                  จดง่าย ออกบิลไว จัดเก็บค่าน้ำสะดวก
                </h3>

                {/* Description */}
                <p className="text-sky-100 text-sm sm:text-base leading-relaxed mb-6">
                  เปลี่ยนการจดมิเตอร์น้ำแบบเดิมให้เป็นเรื่องง่าย
                  ด้วยเทคโนโลยี AI OCR ตั้งแต่การอ่านค่ามิเตอร์
                  บันทึกข้อมูล คำนวณค่าน้ำ
                  ไปจนถึงออกใบแจ้งหนี้พร้อม QR Code
                  ลดภาระงานและเพิ่มประสิทธิภาพการจัดเก็บค่าน้ำ
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <button
                    type="button"
                    onClick={onOpenDetails}
                    className="px-5 py-2.5 rounded-full bg-white text-neutral-900 hover:bg-sky-50 font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                  >
                    รายละเอียดเพิ่มเติม
                  </button>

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
              <div className="w-full sm:w-60 flex items-center justify-center sm:justify-start select-none">
                <img
                  src={`${import.meta.env.BASE_URL}logo_homey.webp`}
                  alt="ABC Homey"
                  className="w-44 h-44 sm:w-52 sm:h-52 object-contain drop-shadow-xl"
                  draggable={false}
                />
              </div>
            </div>

            {/* Service Overview */}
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
                  ระบบบริหารจัดการน้ำประปาอัจฉริยะแบบครบวงจร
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
                        อ่านค่าแม่นยำ รวดเร็ว
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-relaxed">
                        AI OCR แม่นยำกว่า 95%
                        ใช้เวลาเพียง 20 วินาทีต่อครัวเรือน
                        ผ่านการเทรนและทดสอบกว่า 10,000 ภาพ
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
                        ใช้งานง่ายผ่านสมาร์ตโฟน
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-relaxed">
                        เพียงถ่ายภาพมิเตอร์
                        ระบบอ่านค่าและบันทึกข้อมูลอัตโนมัติ
                        รองรับ Android และ iOS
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
                        ออกบิลและชำระเงินสะดวก
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-relaxed">
                        คำนวณค่าน้ำอัตโนมัติ
                        ออกใบแจ้งหนี้พร้อมภาพหลักฐาน
                        และ QR Code สำหรับชำระเงิน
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
        onOpenDetails={onOpenDetails}
        onNavigateContact={onNavigate}
      />
    </div>
  );
}
