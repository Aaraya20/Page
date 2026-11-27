import React from "react";

export default function AbcHomeyDetails({ onBack, onNavigate }) {
  const currentSteps = [
    "1. เดินทาง",
    "2. อ่านค่ามิเตอร์น้ำด้วยตาเปล่า",
    "3. จดเลขมิเตอร์น้ำ/ถ่ายรูป",
    "4. คิดคำนวณปริมาณน้ำที่ใช้/ค่าน้ำ",
    "5. เขียนใบแจ้งหนี้/ใบเสร็จ",
    "6. กลับไปเก็บเงิน/ส่ง Line",
    "7. ตรวจสอบการจ่ายเงิน",
    "8. สรุปปริมาณการใช้น้ำ/ค่าใช้จ่าย/รายรับ",
  ];

  const benefits = [
    { bold: "ช่วยให้ท่านทำงานง่ายขึ้น", rest: "" },
    { bold: "ลดระยะเวลาการทำงาน", rest: "" },
    { bold: "โปร่งใส/ตรวจสอบข้อมูลย้อนหลังได้", rest: "" },
    { bold: "ความแม่นยำในการคิดคำนวณ", rest: "" },
    {
      bold: "บริหารจัดการระบบประปาหมู่บ้านแบบครบวงจร",
      rest: " → รายรับ/รายจ่าย/ต้นทุน/สรุปบัญชีรายเดือน",
    },
    {
      bold: "ที่ปรึกษาด้านการบริหารจัดการระบบน้ำประปาหมู่บ้าน",
      rest: "",
    },
  ];

  return (
    <div
      className="bg-gradient-to-b from-[#eaf6fd] via-[#f3f9fd] to-[#e8f4fc] text-slate-800 antialiased min-h-screen flex flex-col"
      style={{ fontFamily: "'Prompt', 'Inter', sans-serif" }}
    >
      {/* BEGIN: MainHeader */}
      <header className="sticky top-0 z-50 backdrop-blur-md text-white border-b border-[#38bdf8]/30 shadow-md bg-[#0ea5e9]/90">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium tracking-wide text-white cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M15 19l-7-7 7-7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>ย้อนกลับ</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
              <span className="bg-white text-[#0284c7] rounded-md px-1.5 py-0.5 text-[10px] sm:text-xs font-black tracking-wider uppercase">
                AI
              </span>{" "}
              ABC Homey
            </span>
          </div>

          <a
            className="inline-flex items-center gap-1 sm:gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#0284c7] hover:bg-[#f0f9ff] hover:shadow-lg font-semibold text-xs sm:text-sm shadow-sm cursor-pointer"
            href="#contact"
            onClick={(e) => onNavigate(e, "#contact", "contact")}
          >
            <span>ทดลองใช้</span>
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M14 5l7 7m0 0l-7 7m7-7H3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </header>
      {/* END: MainHeader */}

      {/* BEGIN: MainContent */}
      <main className="flex-grow flex flex-col items-center w-full">
        <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8 flex flex-col items-center">
          {/* 1. HERO SHOWCASE CARD (A1.png อย่างเดียว) */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/60 p-4 sm:p-6 lg:p-8"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <div className="w-full rounded-2xl overflow-hidden border border-sky-200 bg-sky-50/50 shadow-sm">
              <img
                src="/A1.png"
                alt="ABC Homey แอปจดมิเตอร์น้ำประปาด้วย AI (A1)"
                className="w-full h-auto object-contain mx-auto block"
              />
            </div>
          </section>

          {/* 2. การออกใบเรียกเก็บเงินในปัจจุบัน vs ABC Homey */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/70 p-5 sm:p-8 lg:p-10"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              <div className="lg:col-span-4 lg:border-r lg:border-slate-200 lg:pr-6">
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 text-center mb-4 sm:mb-5">
                  การออกใบเรียกเก็บเงินในปัจจุบัน
                </h2>
                <div className="flex flex-col items-center">
                  {currentSteps.map((step, index) => (
                    <React.Fragment key={index}>
                      <div
                        className={`w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs ${
                          index < 3
                            ? "bg-emerald-50/80 border-emerald-700/60"
                            : "bg-slate-100 border-slate-500/70"
                        }`}
                      >
                        {step}
                      </div>
                      {index < currentSteps.length - 1 && (
                        <span className="material-symbols-outlined text-slate-700 text-[18px] sm:text-[20px] leading-none my-0.5">
                          south
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 lg:border-r lg:border-slate-200 lg:pr-6 flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#38bdf8]/15 border border-[#0284c7]/30 text-[#0284c7] font-extrabold text-sm sm:text-base mb-4 sm:mb-5">
                  <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
                    bolt
                  </span>
                  <span>เมื่อใช้ระบบ ABC Homey</span>
                </div>

                <div className="w-full flex flex-col items-center">
                  <div className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-sky-50 border-2 border-[#0284c7] text-xs sm:text-sm font-bold text-[#991b1b]">
                    1. เดินทาง
                  </div>
                  <span className="material-symbols-outlined text-slate-700 text-[18px] sm:text-[20px] leading-none my-0.5">
                    south
                  </span>

                  <div className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-sky-50 border-2 border-[#0284c7] text-xs sm:text-sm font-bold text-[#991b1b]">
                    2+3 ถ่ายรูปมิเตอร์น้ำ / ตรวจสอบด้วยตาเปล่า
                  </div>
                  <span className="material-symbols-outlined text-slate-700 text-[18px] sm:text-[20px] leading-none my-0.5">
                    south
                  </span>

                  <div className="w-full rounded-2xl bg-gradient-to-br from-[#38bdf8] to-[#0284c7] p-3.5 sm:p-4 text-white shadow-md my-1 flex items-center justify-between gap-2 sm:gap-3">
                    <div>
                      <div className="text-xl sm:text-2xl font-black tracking-tight">
                        ABC Homey
                      </div>
                      <div className="flex items-center gap-1 sm:gap-1.5 mt-1.5 sm:mt-2">
                        <span className="px-1.5 sm:px-2 py-0.5 rounded bg-white text-slate-900 font-bold text-[11px] sm:text-xs">
                          3
                        </span>
                        <span className="px-1.5 sm:px-2 py-0.5 rounded bg-white text-slate-900 font-bold text-[11px] sm:text-xs">
                          4+5
                        </span>
                        <span className="px-1.5 sm:px-2 py-0.5 rounded bg-white text-slate-900 font-bold text-[11px] sm:text-xs">
                          6
                        </span>
                      </div>
                    </div>
                    <div className="bg-white/95 text-slate-900 rounded-xl px-3 sm:px-3.5 py-2 sm:py-2.5 text-center shadow-sm">
                      <div className="text-base sm:text-lg font-black text-[#0284c7] leading-tight">
                        20 วินาที
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold text-slate-600">
                        ต่อครัวเรือน
                      </div>
                    </div>
                  </div>

                  <span className="material-symbols-outlined text-slate-700 text-[18px] sm:text-[20px] leading-none my-0.5">
                    south
                  </span>

                  <div className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-sky-50 border-2 border-[#0284c7] text-xs sm:text-sm font-bold text-[#991b1b]">
                    4+5+6 ออกใบเสร็จหน้าบ้าน / ส่ง Line / เก็บเงินออนไลน์
                  </div>
                  <span className="material-symbols-outlined text-slate-700 text-[18px] sm:text-[20px] leading-none my-0.5">
                    south
                  </span>

                  <div className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-sky-50 border-2 border-[#0284c7] flex items-center justify-between gap-2">
                    <span className="px-2 sm:px-2.5 py-1 rounded bg-white border border-slate-300 font-extrabold text-xs sm:text-sm text-[#991b1b]">
                      7+8
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800">
                      สรุปบัญชี &amp; รายงานอัตโนมัติ (Report)
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 text-center mb-3 sm:mb-4">
                    ค่าบริการพร้อมติดตั้ง
                  </h2>

                  <div className="w-full rounded-2xl bg-sky-50/90 border-2 border-[#0284c7] p-4 sm:p-5 text-center shadow-sm mb-5 sm:mb-6">
                    <div className="text-3xl sm:text-5xl font-black text-[#dc2626] tracking-tight">
                      1.5
                    </div>
                    <div className="text-lg sm:text-2xl font-extrabold text-[#dc2626] mt-1">
                      บาท/มิเตอร์/เดือน
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#0284c7] mb-2.5 sm:mb-3">
                    ทำไมต้องมี ABC Homey?
                  </h3>

                  <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {benefits.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-900 mt-1.5 sm:mt-2 shrink-0" />
                        <span>
                          <strong className="font-bold text-slate-950">
                            {item.bold}
                          </strong>
                          {item.rest}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 3. ขั้นตอนการทำงานของ ABC Homey */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/70 p-5 sm:p-8 lg:p-10 space-y-6"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0ea5e9] text-center">
              ขั้นตอนการทำงานของ ABC Homey
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
              <div className="lg:col-span-6 rounded-2xl bg-sky-50/60 border-2 border-[#38bdf8]/40 p-4 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5 pb-3.5 sm:pb-4 border-b border-sky-200/80">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0ea5e9] text-white font-black text-base sm:text-lg flex items-center justify-center shadow-sm shrink-0">
                        1
                      </div>
                      <div>
                        <div className="text-base sm:text-xl font-extrabold text-[#0ea5e9] leading-tight">
                          Mobile Application
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-500 font-medium">
                          แอปพลิเคชันสำหรับลงพื้นที่หน้างาน
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white border border-sky-200 text-slate-800 text-[11px] sm:text-xs font-bold shadow-xs">
                      <span className="material-symbols-outlined text-[16px] sm:text-[18px] text-[#0284c7]">
                        person
                      </span>
                      <span>คนจดมิเตอร์</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
                    <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="bg-[#0ea5e9] text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-md mb-2 flex items-center justify-between">
                          <span>ABC Homey</span>
                          <span>1 / 24</span>
                        </div>
                        <div className="bg-emerald-500 text-white text-[10px] sm:text-[11px] font-bold p-2 rounded-lg mb-2">
                          รอบจดมิเตอร์ประจำเดือน
                        </div>
                        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold bg-slate-50 p-2 rounded border border-slate-100">
                          <span className="text-emerald-600">● จดแล้ว 1</span>
                          <span className="text-rose-500">● ค้างจด 23</span>
                        </div>
                      </div>
                      <p className="text-[11px] sm:text-xs font-semibold text-slate-700 mt-3 pt-2 border-t border-slate-100 leading-relaxed">
                        ดูภาระงานที่ต้องบันทึก, ตรวจสอบการบันทึกภาพ, คำนวณการใช้น้ำอัตโนมัติ
                      </p>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
                      <div className="flex flex-col items-center text-center">
                        <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 mb-2">
                          มิเตอร์น้ำ &amp; ป้ายรหัส
                        </span>
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-sky-100 border-4 border-[#0284c7] flex flex-col items-center justify-center text-[#0284c7] my-1">
                          <span className="material-symbols-outlined text-[22px] sm:text-[26px]">
                            speed
                          </span>
                          <span className="font-mono text-[9px] font-bold">
                            001894
                          </span>
                        </div>
                        <span className="mt-2 px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-[10px] font-bold">
                          LABEL: MTR-001
                        </span>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-100 text-center">
                        <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 block">
                          Label
                        </span>
                        <span className="text-[11px] sm:text-xs text-slate-600">
                          ระบุตัวตนมิเตอร์น้ำผู้ใช้น้ำ
                        </span>
                      </div>
                    </div>

                    <div className="bg-slate-900 text-white rounded-xl p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] sm:text-xs font-bold text-sky-300 mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] sm:text-[16px]">
                            photo_camera
                          </span>
                          <span>AI อ่านค่าจากรูปภาพ</span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-slate-300 mb-2">
                          แปลงเป็นข้อมูลตัวเลข:
                        </p>
                        <ul className="text-[11px] sm:text-xs font-semibold text-white space-y-1 mb-3">
                          <li className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                            <span>อ่านเลขมิเตอร์</span>
                          </li>
                          <li className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                            <span>อ่านรหัส Label</span>
                          </li>
                        </ul>
                        <div className="border-2 border-dashed border-amber-400 rounded-lg p-2 text-center bg-white/5">
                          <span className="font-mono text-xs sm:text-sm font-black tracking-widest text-amber-300">
                            [ 001894 ]
                          </span>
                        </div>
                      </div>
                      <p className="text-[10px] sm:text-[11px] font-semibold text-sky-200 mt-3 pt-2 border-t border-white/10 text-center">
                        เชื่อมต่อรายชื่อในฐานข้อมูล
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5 pb-3.5 sm:pb-4 border-b border-slate-200">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0ea5e9] text-white font-black text-base sm:text-lg flex items-center justify-center shadow-sm shrink-0">
                        2
                      </div>
                      <div>
                        <div className="text-base sm:text-xl font-extrabold text-[#0ea5e9] leading-tight">
                          Web Application
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-500 font-medium">
                          ระบบจัดการฐานข้อมูลและออกบิลบนคอมพิวเตอร์
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-[11px] sm:text-xs font-bold shadow-xs">
                      <span className="material-symbols-outlined text-[16px] sm:text-[18px] text-[#0284c7]">
                        admin_panel_settings
                      </span>
                      <div className="leading-tight">
                        <div>ผู้ดูแลระบบ / คนดูแลบัญชี</div>
                        <div className="text-[10px] text-slate-500 font-normal">
                          คณะกรรมการประปาหมู่บ้าน
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-stretch">
                    <div className="sm:col-span-6 bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#0284c7] mb-2">
                          <span className="material-symbols-outlined text-[16px] sm:text-[18px]">
                            desktop_windows
                          </span>
                          <span>ระบบจัดการข้อมูลส่วนกลาง</span>
                        </div>
                        <div className="space-y-1.5 mb-3">
                          <div className="h-2.5 w-full bg-sky-100 rounded" />
                          <div className="h-2.5 w-4/5 bg-slate-100 rounded" />
                          <div className="h-2.5 w-5/6 bg-slate-100 rounded" />
                          <div className="h-2.5 w-3/4 bg-emerald-100 rounded" />
                        </div>
                      </div>
                      <p className="text-[11px] sm:text-xs font-semibold text-slate-700 pt-2 border-t border-slate-100 leading-relaxed">
                        สามารถตรวจสอบปริมาณการใช้น้ำ, การเรียกเก็บเงิน, การจ่ายเงิน ย้อนหลังได้ตลอดเวลา
                      </p>
                    </div>

                    <div className="sm:col-span-6 bg-white rounded-xl border-2 border-[#0284c7]/40 p-3.5 sm:p-4 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] sm:text-[11px] font-bold">
                            ส่งใบแจ้งหนี้เป็นไฟล์ PDF
                          </span>
                          <span className="font-mono text-[10px] font-bold text-slate-500">
                            INVOICE
                          </span>
                        </div>

                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2 text-[11px] sm:text-xs">
                          <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                            <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-[#0284c7]">
                              photo_library
                            </span>
                            <span>แนบรูปถ่ายเป็นหลักฐานรอบบิลก่อนหน้า-ล่าสุด</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-700 font-semibold pt-1 border-t border-slate-200">
                            <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-emerald-600">
                              qr_code_2
                            </span>
                            <span>สแกนจ่าย QR Code</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. ตัวอย่างใบแจ้งหนี้ (INVOICE) */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/70 p-5 sm:p-8 lg:p-10 space-y-6"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900">
                ตัวอย่างใบแจ้งหนี้
              </h2>
              <span className="px-2.5 sm:px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[11px] sm:text-xs font-bold text-[#0284c7]">
                ระบบออกบิลอัตโนมัติพร้อมรูปหลักฐาน
              </span>
            </div>

            <div className="w-full rounded-xl border-2 border-slate-800 bg-white p-4 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 lg:border-r lg:border-slate-300 lg:pr-6 flex flex-col justify-between space-y-4 sm:space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 border-b border-slate-200 pb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-sky-100 text-[#0284c7] font-bold text-[11px] sm:text-xs flex items-center justify-center shrink-0">
                        Logo
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                          ป่าเมี่ยง หมู่ 4 บ้านโป่งกุ่ม
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
                          <strong className="text-slate-700">ที่อยู่:</strong>{" "}
                          ป่าเมี่ยง ดอยสะเก็ด เชียงใหม่ 50220
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="text-base sm:text-lg font-extrabold text-slate-900">
                        ใบแจ้งหนี้/INVOICE
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-600 mt-1 space-y-0.5 font-mono">
                        <div>เลขที่ใบแจ้งหนี้/Invoice No: 256907AA001</div>
                        <div>วันที่ออกใบแจ้งหนี้/Invoice date: 03/07/2569</div>
                        <div>กำหนดชำระ/Payment due date: 15/08/2569</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                    <div className="space-y-1">
                      <div>
                        <span className="text-slate-500">บ้านเลขที่:</span>{" "}
                        <strong className="text-slate-900">161</strong>
                      </div>
                      <div>
                        <span className="text-slate-500">ชื่อผู้พักอาศัย:</span>{" "}
                        <strong className="text-slate-900">
                          นายสุวิน มายัง (1)
                        </strong>
                      </div>
                    </div>
                    <div className="sm:text-right">
                      <div className="text-[11px] sm:text-xs text-slate-500">
                        รอบบิล
                      </div>
                      <div className="font-bold text-slate-900">
                        กรกฎาคม 2569
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-[11px] sm:text-sm border-collapse min-w-[420px]">
                      <thead>
                        <tr className="bg-slate-100 border-y border-slate-300 text-slate-800">
                          <th className="py-2 px-2.5 sm:px-3 text-left font-bold">
                            ลำดับ
                          </th>
                          <th className="py-2 px-2.5 sm:px-3 text-left font-bold">
                            รายละเอียด
                          </th>
                          <th className="py-2 px-2.5 sm:px-3 text-right font-bold">
                            จำนวนหน่วย
                          </th>
                          <th className="py-2 px-2.5 sm:px-3 text-right font-bold">
                            ราคาต่อหน่วย
                          </th>
                          <th className="py-2 px-2.5 sm:px-3 text-right font-bold">
                            จำนวนเงิน
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-200">
                          <td className="py-2 px-2.5 sm:px-3">1</td>
                          <td className="py-2 px-2.5 sm:px-3 font-medium">
                            ค่าน้ำ
                          </td>
                          <td className="py-2 px-2.5 sm:px-3 text-right font-mono">
                            34
                          </td>
                          <td className="py-2 px-2.5 sm:px-3 text-right font-mono">
                            7
                          </td>
                          <td className="py-2 px-2.5 sm:px-3 text-right font-mono font-semibold">
                            238
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="space-y-1.5 text-xs sm:text-sm">
                    <div className="flex justify-between text-slate-600 px-2.5 sm:px-3">
                      <span>จำนวนเงินเดือนนี้</span>
                      <span className="font-mono font-semibold text-slate-900">
                        238
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600 px-2.5 sm:px-3">
                      <span>ค้างชำระ</span>
                      <span className="font-mono font-semibold text-slate-900">
                        0
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 border-y border-slate-300 py-2 px-2.5 sm:px-3 font-extrabold text-slate-900">
                      <span>รวมทั้งสิ้น</span>
                      <span>สองร้อยสามสิบแปดบาทถ้วน</span>
                      <span className="font-mono text-sm sm:text-base">238</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 items-center text-[11px] sm:text-xs">
                    <div className="space-y-1 text-slate-600">
                      <div className="font-bold text-slate-900">
                        ช่องทางการชำระเงิน
                      </div>
                      <div>ชื่อบัญชี: -</div>
                      <div>ธนาคาร: -</div>
                      <div>เลขบัญชี: -</div>
                    </div>

                    <div className="flex justify-center">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-sky-50 border border-sky-200 flex flex-col items-center justify-center text-[#0284c7] font-bold">
                        <span className="material-symbols-outlined text-[24px] sm:text-[28px]">
                          qr_code_2
                        </span>
                        <span className="text-[10px]">QR</span>
                      </div>
                    </div>

                    <div className="text-center pt-3 sm:pt-6">
                      <div className="border-t border-slate-400 pt-1 font-semibold text-slate-800">
                        (Thanudej Charoensap)
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-slate-500">
                        ผู้แจ้งยอด
                      </div>
                    </div>
                  </div>
                </div>

                {/* ฝั่งขวา: หลักฐานการจดมิเตอร์ */}
                <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
                  <div className="text-center">
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                      หลักฐานการจดมิเตอร์
                    </h4>
                    <div className="text-[11px] sm:text-xs font-bold text-slate-700 mt-1">
                      มิเตอร์น้ำ AA001
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-amber-900/10 border border-amber-700/30 flex flex-col items-center justify-center shrink-0">
                        <span className="font-mono text-[11px] sm:text-xs font-black bg-slate-900 text-white px-2 py-0.5 rounded">
                          7109
                        </span>
                        <span className="font-mono text-[9px] font-bold text-slate-700 mt-1">
                          AA001
                        </span>
                      </div>
                      <div className="text-[11px] sm:text-xs space-y-0.5">
                        <div className="font-mono font-bold text-slate-700">
                          08/05/2569
                        </div>
                        <div className="font-bold text-slate-900">
                          มิเตอร์น้ำค่าก่อนหน้า
                        </div>
                        <div className="text-slate-600">มิเตอร์ AA001</div>
                        <div className="font-semibold text-[#0284c7]">
                          ค่าก่อนหน้า: 7109
                        </div>
                      </div>
                    </div>

                    <div className="p-3 sm:p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 flex items-center gap-3">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-amber-900/15 border border-amber-700/40 flex flex-col items-center justify-center shrink-0">
                        <span className="font-mono text-[11px] sm:text-xs font-black bg-slate-900 text-white px-2 py-0.5 rounded">
                          7143
                        </span>
                        <span className="font-mono text-[9px] font-bold text-slate-700 mt-1">
                          AA001
                        </span>
                      </div>
                      <div className="text-[11px] sm:text-xs space-y-0.5">
                        <div className="font-mono font-bold text-slate-700">
                          03/07/2569
                        </div>
                        <div className="font-bold text-slate-900">
                          มิเตอร์น้ำค่าปัจจุบัน
                        </div>
                        <div className="text-slate-600">มิเตอร์ AA001</div>
                        <div className="font-semibold text-[#0284c7]">
                          ค่าปัจจุบัน: 7143
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-center text-[11px] sm:text-xs text-emerald-800 font-semibold">
                    คำนวณส่วนต่างอัตโนมัติ: 7143 - 7109 = 34 หน่วย
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. ความแม่นยำกว่า 95% (ใช้รูป /A5.jpg) */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/70 p-5 sm:p-8 lg:p-10 space-y-6"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <div className="w-full rounded-xl overflow-hidden border border-sky-200 bg-sky-50/50">
              <img
                src="/A5.jpg"
                alt="ตัวอย่างผลการทดสอบอ่านค่ามิเตอร์น้ำของ ABC Homey แม่นยำกว่า 95% (A5)"
                className="w-full h-auto block object-contain"
              />
            </div>

            <p className="text-center text-xs sm:text-sm font-bold text-slate-700">
              ตัวอย่างการทดลองใช้งานจริงในสภาพหน้าปัดมิเตอร์หลากหลายรูปแบบ
            </p>
          </section>

          {/* 6. ระบบการใช้งานเพิ่มเติมในอนาคต (เพิ่มรูป /A6.png ด้านบน) */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/70 p-5 sm:p-8 lg:p-10 space-y-6"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <div className="w-full rounded-xl overflow-hidden border border-sky-200 bg-sky-50/50">
              <img
                src="/A6.png"
                alt="ระบบการใช้งานเพิ่มเติมในอนาคตของ ABC Homey (A6)"
                className="w-full h-auto block object-contain"
              />
            </div>

            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#0ea5e9] underline decoration-2 underline-offset-8">
                ระบบการใช้งานเพิ่มเติมในอนาคต
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-6">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                        การระบุพิกัดตำแหน่งมิเตอร์ในหมู่บ้าน
                      </h3>
                      <span className="font-mono text-[11px] sm:text-xs text-[#0284c7] break-all">
                        https://maps.app.goo.gl/JBsknEKPAYKAB51T6
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-rose-600 text-[28px] sm:text-[32px] shrink-0">
                      location_on
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {["AA189", "AA198", "AA213", "AA215", "AA230"].map(
                      (pin) => (
                        <span
                          key={pin}
                          className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-rose-600 text-white font-mono text-[11px] sm:text-xs font-bold shadow-xs"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          ปักหมุด {pin}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white border border-sky-200 flex items-center justify-center text-[#0284c7] shrink-0 shadow-xs">
                    <span className="material-symbols-outlined text-[26px] sm:text-[30px]">
                      description
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                      รายงานการใช้น้ำประปาชุมชน
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                      รายงานการใช้น้ำชุมชนตามกฎระเบียบกระทรวงมหาดไทยฉบับปี{" "}
                      <strong>พ.ศ. 2548</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-6">
                <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-3 sm:mb-4">
                    การใช้งานผ่าน Line OA (Chat Bot)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center">
                    <div className="bg-white rounded-xl p-3 border border-emerald-200 shadow-xs">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#06C755] text-white font-black text-base sm:text-lg flex items-center justify-center mx-auto mb-1.5">
                        L
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold text-slate-800">
                        ส่งภาพผ่าน Line OA
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                      <span className="text-[11px] sm:text-xs font-extrabold text-emerald-700 mb-1">
                        ประมวลผลอัตโนมัติ
                      </span>
                      <span className="material-symbols-outlined text-emerald-600 text-[24px] sm:text-[28px] rotate-90 sm:rotate-0">
                        arrow_forward
                      </span>
                    </div>

                    <div className="bg-white rounded-xl p-3 border border-emerald-200 shadow-xs">
                      <span className="material-symbols-outlined text-[#0284c7] text-[28px] sm:text-[32px] mb-1">
                        cloud_done
                      </span>
                      <div className="text-[11px] sm:text-xs font-bold text-slate-800">
                        บันทึกข้อมูลในระบบ
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                    การคำนวณต้นทุนทั้งระบบผลิตน้ำประปาชุมชน
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-[11px] sm:text-xs text-slate-700">
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0284c7] text-[16px] sm:text-[18px] shrink-0">
                        notifications_active
                      </span>
                      <span>
                        ตั้งค่า (Min/Max) เมื่อค่าเกินจากที่กำหนดจะมีระบบแจ้งเตือนไปยังผู้ดูแลหมู่บ้าน
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0284c7] text-[16px] sm:text-[18px] shrink-0">
                        build
                      </span>
                      <span>
                        แจ้งเตือนเมื่อครบรอบการบำรุงรักษาอุปกรณ์ (ปั๊มน้ำ / ระบบกรองน้ำ)
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0284c7] text-[16px] sm:text-[18px] shrink-0">
                        water_ec
                      </span>
                      <span>
                        การวัดคุณภาพน้ำประปา และการแจ้งซ่อมบำรุงจากลูกบ้าน (น้ำขุ่น / น้ำไม่ไหล)
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0284c7] text-[16px] sm:text-[18px] shrink-0">
                        bolt
                      </span>
                      <span>
                        การคำนวณการใช้พลังงาน เช่น การผลิตน้ำ 1 ลูกบาศก์เมตร ใช้พลังงานเท่าไหร่
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. EX. ตัวอย่างการคำนวณค่าใช้จ่าย */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/70 p-5 sm:p-8 lg:p-10"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0ea5e9] text-center underline decoration-2 underline-offset-8 mb-6 sm:mb-8">
              EX. ตัวอย่างการคำนวณค่าใช้จ่าย
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center pb-6 sm:pb-8 border-b border-slate-200">
              <div className="lg:col-span-4 rounded-2xl bg-sky-50 border border-sky-200 p-4 sm:p-5 text-center">
                <div className="text-sm sm:text-base font-extrabold text-slate-900 mb-2 sm:mb-3">
                  ค่าเฉลี่ยการใช้น้ำต่อครัวเรือน
                </div>
                <div className="flex items-center justify-center gap-3 text-[#0284c7] my-1.5 sm:my-2">
                  <span className="material-symbols-outlined text-[32px] sm:text-[40px]">
                    home
                  </span>
                  <span className="material-symbols-outlined text-[32px] sm:text-[40px]">
                    speed
                  </span>
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-900 mt-1.5 sm:mt-2">
                  10-20 หน่วย/ครัวเรือน/เดือน
                </div>
              </div>

              <div className="lg:col-span-4 text-center space-y-1 sm:space-y-1.5">
                <div className="text-lg sm:text-xl font-black text-slate-900">
                  1 ชุมชน
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#0284c7]">
                  100 หลังคาเรือน
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
                  เฉลี่ยหลังละ <strong className="text-[#dc2626]">15</strong>{" "}
                  หน่วย • ค่าน้ำหน่วยละ{" "}
                  <strong className="text-[#dc2626]">7</strong> บาท
                  <br />
                  รวมหลังละ <strong>105</strong> บาท • รวมทั้งชุมชน{" "}
                  <strong>1,500</strong> หน่วย
                </p>
              </div>

              <div className="lg:col-span-4 text-center">
                <div className="text-base sm:text-lg font-extrabold text-slate-900 mb-2">
                  ค่าน้ำทั้งหมดในชุมชน
                </div>
                <div className="rounded-2xl border-2 border-[#0284c7] bg-sky-50/50 py-3 sm:py-4 px-4 sm:px-5">
                  <span className="text-xl sm:text-3xl font-black text-[#0ea5e9]">
                    10,500 บาท/เดือน
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center pt-6 sm:pt-8">
              <div className="lg:col-span-4 flex items-center justify-center gap-3">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0ea5e9] text-white font-black flex flex-col items-center justify-center shadow-md">
                  <span className="text-base sm:text-lg leading-none">ABC</span>
                  <span className="text-[10px]">Homey</span>
                </div>
                <div className="text-left">
                  <div className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Web + Mobile App
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-[#0284c7]">
                    + Tag Label ทุกหลังคาเรือน
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 text-center">
                <div className="text-base sm:text-lg font-extrabold text-slate-900 mb-2">
                  ค่าบริการพร้อมติดตั้ง
                </div>
                <div className="rounded-2xl border-2 border-slate-400 bg-slate-50 py-2.5 sm:py-3 px-4 sm:px-5">
                  <div className="text-xl sm:text-3xl font-black text-[#dc2626]">
                    1.5 บาท
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-600">
                    /มิเตอร์/เดือน/หลัง
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 text-center">
                <div className="text-base sm:text-lg font-extrabold text-slate-900 mb-2">
                  กรรมการประปาหมู่บ้านจ่าย
                </div>
                <div className="rounded-2xl border-2 border-[#dc2626]/60 bg-rose-50/50 py-2.5 sm:py-3 px-4 sm:px-5">
                  <span className="text-xl sm:text-3xl font-black text-[#dc2626]">
                    150 บาท/เดือน
                  </span>
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#dc2626] mt-2">
                  เพียง 1.43% จาก 10,500 บาท
                </div>
              </div>
            </div>
          </section>

          {/* 8. ABC HOMEY DEMO TEST (ใส่รูป /A8.jpg และ /A9.jpg แทนส่วนการ์ดที่แคปมา) & ทดลองใช้ฟรี 3 เดือน */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/70 p-5 sm:p-8 lg:p-10 space-y-6"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0ea5e9] text-center">
              ABC Homey Demo Test &amp; ทดลองใช้ฟรี 3 เดือน
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src="/A8.jpg"
                  alt="ABC Homey Demo Test (A8)"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="rounded-xl overflow-hidden border border-sky-200 bg-sky-50/50">
                <img
                  src="/A9.jpg"
                  alt="ทดลองใช้ฟรี 3 เดือน และช่องทางติดต่อ SCAN HERE (A9)"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#0284c7] via-[#0ea5e9] to-[#0284c7] text-white p-5 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 shadow-lg">
              <div className="text-center lg:text-left space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  The 8th Floor Co., Ltd.
                </div>
                <h3 className="text-2xl sm:text-4xl font-black tracking-tight">
                  ทดลองใช้ฟรี 3 เดือน!
                </h3>
                <p className="text-sky-100 text-xs sm:text-base max-w-xl leading-relaxed">
                  สำหรับ อบต. อปท. และคณะกรรมการประปาหมู่บ้าน ติดต่อทีมงานเพื่อรับสิทธิ์ทดลองใช้งานระบบพร้อมป้าย Tag Label ฟรี
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1.5 sm:pt-2 text-[11px] sm:text-xs font-semibold">
                  <span>📞 092-742-5652</span>
                  <span>💬 Line: @the8floor</span>
                  <span>🌐 www.the8th-floor.com</span>
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href="#contact"
                  onClick={(e) => onNavigate(e, "#contact", "contact")}
                  className="inline-flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-white text-[#0284c7] hover:bg-sky-50 font-extrabold text-sm sm:text-base shadow-md cursor-pointer"
                >
                  <span>ขอรับสิทธิ์ทดลองใช้ฟรี</span>
                  <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
      {/* END: MainContent */}
    </div>
  );
}