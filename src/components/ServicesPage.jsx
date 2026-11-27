import React from "react";

export default function ServicesPage({ onNavigate, onOpenDetails }) {
  return (
    <div className="bg-white min-h-screen text-neutral-800">
      {/* Main Services List */}
      <section
        id="abc-homey-service"
        className="pt-24 sm:pt-32 pb-12 sm:pb-16 scroll-mt-28 sm:scroll-mt-36"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* SERVICE 1: ABC Homey (AI Water Meter Reading) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full">
            {/* Left Blue Card */}
            <div className="lg:col-span-6 w-full rounded-2xl bg-gradient-to-br from-[#0284c7] via-[#0277bd] to-[#0369a1] border-2 border-[#0369a1] text-white p-6 sm:p-8 lg:p-10 shadow-xl flex flex-col justify-between">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3">
                  ABC Homey
                </h2>

                <p className="text-sky-100 text-sm sm:text-base leading-relaxed mb-6">
                  Application for smart water meter reading with AI OCR, automated billing, and community waterworks management (แอปจดมิเตอร์น้ำประปาด้วย AI ถ่ายภาพ อ่านค่า บันทึกข้อมูล และจัดทำฐานข้อมูลออกบิลครบในแอปเดียว)
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <button
                    type="button"
                    onClick={onOpenDetails}
                    className="px-5 py-2.5 rounded-full bg-white text-neutral-900 hover:bg-sky-50 font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                  >
                    Detail
                  </button>

                  <a
                    href="#abc-homey-video"
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      play_arrow
                    </span>
                    <span>Watch the Video</span>
                  </a>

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
                  <span>เกี่ยวกับบริการ (SERVICE OVERVIEW)</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0284c7] mb-3">
                  AI Smart Water Meter OCR
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  ระบบจดมิเตอร์น้ำประปาอัจฉริยะด้วย AI สำหรับ อบต. อปท. และคณะกรรมการประปาหมู่บ้าน ถ่ายภาพหน้าปัดมิเตอร์และป้ายรหัส Label เพื่ออ่านตัวเลขอัตโนมัติ ลดขั้นตอนการทำงานจาก 8 ขั้นตอนเหลือเพียงไม่กี่วินาที พร้อมออกใบแจ้งหนี้ PDF และรายงานสรุปบัญชีอัตโนมัติ
                </p>

                <div className="space-y-3">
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
                        ผ่านการเทรนและทดสอบมากกว่า 10,000 ภาพ รองรับทั้งเลขทศนิยม ตัวเลขหมุนไม่เต็มตัว และหน้าปัดมีไอน้ำบัง
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-300 p-4 flex items-start gap-3.5 shadow-2xs">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-[#0284c7] shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        devices
                      </span>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                        Mobile Application &amp; Web Dashboard
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                        คนจดมิเตอร์ถ่ายภาพหน้างานผ่านมือถือ เชื่อมต่อฐานข้อมูลส่วนกลางบนเว็บเพื่อตรวจสอบย้อนหลังได้ทันที
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-300 p-4 flex items-start gap-3.5 shadow-2xs">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-[#0284c7] shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        receipt_long
                      </span>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                        ออกใบแจ้งหนี้ PDF พร้อมรูปหลักฐาน &amp; QR Code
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
    </div>
  );
}