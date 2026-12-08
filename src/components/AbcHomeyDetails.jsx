import React from "react";
import { useTranslation } from "react-i18next";

export default function AbcHomeyDetails({ onBack, onNavigate }) {
  const { t } = useTranslation();

  const currentSteps = [1, 2, 3, 4, 5, 6, 7, 8].map((n) =>
    t(`abc.steps.${n}`)
  );

  const benefits = [
    { bold: t("abc.benefits.b1"), rest: "" },
    { bold: t("abc.benefits.b2"), rest: "" },
    { bold: t("abc.benefits.b3"), rest: "" },
    { bold: t("abc.benefits.b4"), rest: "" },
    { bold: t("abc.benefits.b5"), rest: t("abc.benefits.b5rest") },
    { bold: t("abc.benefits.b6"), rest: "" },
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
            <span>{t("abc.back")}</span>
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
            <span>{t("abc.trial")}</span>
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
          {/* 1. HERO SHOWCASE CARD */}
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
                alt={t("abc.heroAlt")}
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
                  {t("abc.currentBillingTitle")}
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
                  <span>{t("abc.withSystem")}</span>
                </div>

                <div className="w-full flex flex-col items-center">
                  <div className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-sky-50 border-2 border-[#0284c7] text-xs sm:text-sm font-bold text-[#991b1b]">
                    {t("abc.steps.1")}
                  </div>
                  <span className="material-symbols-outlined text-slate-700 text-[18px] sm:text-[20px] leading-none my-0.5">
                    south
                  </span>

                  <div className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-sky-50 border-2 border-[#0284c7] text-xs sm:text-sm font-bold text-[#991b1b]">
                    {t("abc.photoCheck")}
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
                        {t("abc.seconds")}
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold text-slate-600">
                        {t("abc.perHousehold")}
                      </div>
                    </div>
                  </div>

                  <span className="material-symbols-outlined text-slate-700 text-[18px] sm:text-[20px] leading-none my-0.5">
                    south
                  </span>

                  <div className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-sky-50 border-2 border-[#0284c7] text-xs sm:text-sm font-bold text-[#991b1b]">
                    {t("abc.receiptStep")}
                  </div>
                  <span className="material-symbols-outlined text-slate-700 text-[18px] sm:text-[20px] leading-none my-0.5">
                    south
                  </span>

                  <div className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-sky-50 border-2 border-[#0284c7] flex items-center justify-between gap-2">
                    <span className="px-2 sm:px-2.5 py-1 rounded bg-white border border-slate-300 font-extrabold text-xs sm:text-sm text-[#991b1b]">
                      7+8
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800">
                      {t("abc.summaryReport")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 text-center mb-3 sm:mb-4">
                    {t("abc.servicePrice")}
                  </h2>

                  <div className="w-full rounded-2xl bg-sky-50/90 border-2 border-[#0284c7] p-4 sm:p-5 text-center shadow-sm mb-5 sm:mb-6">
                    <div className="text-3xl sm:text-5xl font-black text-[#dc2626] tracking-tight">
                      1.5
                    </div>
                    <div className="text-lg sm:text-2xl font-extrabold text-[#dc2626] mt-1">
                      {t("abc.priceUnit")}
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#0284c7] mb-2.5 sm:mb-3">
                    {t("abc.whyTitle")}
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
              {t("abc.workflowTitle")}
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
                          {t("abc.mobileSub")}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white border border-sky-200 text-slate-800 text-[11px] sm:text-xs font-bold shadow-xs">
                      <span className="material-symbols-outlined text-[16px] sm:text-[18px] text-[#0284c7]">
                        person
                      </span>
                      <span>{t("abc.meterReader")}</span>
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
                          {t("abc.monthlyRound")}
                        </div>
                        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold bg-slate-50 p-2 rounded border border-slate-100">
                          <span className="text-emerald-600">
                            ● {t("abc.recorded", { n: 1 })}
                          </span>
                          <span className="text-rose-500">
                            ● {t("abc.pending", { n: 23 })}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] sm:text-xs font-semibold text-slate-700 mt-3 pt-2 border-t border-slate-100 leading-relaxed">
                        {t("abc.workloadDesc")}
                      </p>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
                      <div className="flex flex-col items-center text-center">
                        <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 mb-2">
                          {t("abc.meterAndTag")}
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
                          {t("abc.labelDesc")}
                        </span>
                      </div>
                    </div>

                    <div className="bg-slate-900 text-white rounded-xl p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] sm:text-xs font-bold text-sky-300 mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] sm:text-[16px]">
                            photo_camera
                          </span>
                          <span>{t("abc.aiRead")}</span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-slate-300 mb-2">
                          {t("abc.convertToNumbers")}
                        </p>
                        <ul className="text-[11px] sm:text-xs font-semibold text-white space-y-1 mb-3">
                          <li className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                            <span>{t("abc.readMeter")}</span>
                          </li>
                          <li className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                            <span>{t("abc.readLabel")}</span>
                          </li>
                        </ul>
                        <div className="border-2 border-dashed border-amber-400 rounded-lg p-2 text-center bg-white/5">
                          <span className="font-mono text-xs sm:text-sm font-black tracking-widest text-amber-300">
                            [ 001894 ]
                          </span>
                        </div>
                      </div>
                      <p className="text-[10px] sm:text-[11px] font-semibold text-sky-200 mt-3 pt-2 border-t border-white/10 text-center">
                        {t("abc.linkDatabase")}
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
                          {t("abc.webSub")}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-[11px] sm:text-xs font-bold shadow-xs">
                      <span className="material-symbols-outlined text-[16px] sm:text-[18px] text-[#0284c7]">
                        admin_panel_settings
                      </span>
                      <div className="leading-tight">
                        <div>{t("abc.adminRole")}</div>
                        <div className="text-[10px] text-slate-500 font-normal">
                          {t("abc.waterCommittee")}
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
                          <span>{t("abc.centralData")}</span>
                        </div>
                        <div className="space-y-1.5 mb-3">
                          <div className="h-2.5 w-full bg-sky-100 rounded" />
                          <div className="h-2.5 w-4/5 bg-slate-100 rounded" />
                          <div className="h-2.5 w-5/6 bg-slate-100 rounded" />
                          <div className="h-2.5 w-3/4 bg-emerald-100 rounded" />
                        </div>
                      </div>
                      <p className="text-[11px] sm:text-xs font-semibold text-slate-700 pt-2 border-t border-slate-100 leading-relaxed">
                        {t("abc.centralDataDesc")}
                      </p>
                    </div>

                    <div className="sm:col-span-6 bg-white rounded-xl border-2 border-[#0284c7]/40 p-3.5 sm:p-4 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] sm:text-[11px] font-bold">
                            {t("abc.sendPdf")}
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
                            <span>{t("abc.attachPhotos")}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-700 font-semibold pt-1 border-t border-slate-200">
                            <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-emerald-600">
                              qr_code_2
                            </span>
                            <span>{t("abc.scanQr")}</span>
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
                {t("abc.invoiceSample")}
              </h2>
              <span className="px-2.5 sm:px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[11px] sm:text-xs font-bold text-[#0284c7]">
                {t("abc.autoBilling")}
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
                          {t("abc.villageName")}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
                          <strong className="text-slate-700">
                            {t("abc.address")}:
                          </strong>{" "}
                          {t("abc.villageAddress")}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="text-base sm:text-lg font-extrabold text-slate-900">
                        {t("abc.invoiceTitle")}
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-600 mt-1 space-y-0.5 font-mono">
                        <div>{t("abc.invoiceNo")} 256907AA001</div>
                        <div>{t("abc.invoiceDate")} 03/07/2569</div>
                        <div>{t("abc.dueDate")} 15/08/2569</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                    <div className="space-y-1">
                      <div>
                        <span className="text-slate-500">
                          {t("abc.houseNo")}:
                        </span>{" "}
                        <strong className="text-slate-900">161</strong>
                      </div>
                      <div>
                        <span className="text-slate-500">
                          {t("abc.resident")}:
                        </span>{" "}
                        <strong className="text-slate-900">
                          {t("abc.residentName")}
                        </strong>
                      </div>
                    </div>
                    <div className="sm:text-right">
                      <div className="text-[11px] sm:text-xs text-slate-500">
                        {t("abc.billRound")}
                      </div>
                      <div className="font-bold text-slate-900">
                        {t("abc.billMonth")}
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-[11px] sm:text-sm border-collapse min-w-[420px]">
                      <thead>
                        <tr className="bg-slate-100 border-y border-slate-300 text-slate-800">
                          <th className="py-2 px-2.5 sm:px-3 text-left font-bold">
                            {t("abc.colNo")}
                          </th>
                          <th className="py-2 px-2.5 sm:px-3 text-left font-bold">
                            {t("abc.colDetail")}
                          </th>
                          <th className="py-2 px-2.5 sm:px-3 text-right font-bold">
                            {t("abc.colUnits")}
                          </th>
                          <th className="py-2 px-2.5 sm:px-3 text-right font-bold">
                            {t("abc.colUnitPrice")}
                          </th>
                          <th className="py-2 px-2.5 sm:px-3 text-right font-bold">
                            {t("abc.colAmount")}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-200">
                          <td className="py-2 px-2.5 sm:px-3">1</td>
                          <td className="py-2 px-2.5 sm:px-3 font-medium">
                            {t("abc.waterFee")}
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
                      <span>{t("abc.thisMonthAmount")}</span>
                      <span className="font-mono font-semibold text-slate-900">
                        238
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600 px-2.5 sm:px-3">
                      <span>{t("abc.overdue")}</span>
                      <span className="font-mono font-semibold text-slate-900">
                        0
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 border-y border-slate-300 py-2 px-2.5 sm:px-3 font-extrabold text-slate-900">
                      <span>{t("abc.grandTotal")}</span>
                      <span>{t("abc.amountInWords")}</span>
                      <span className="font-mono text-sm sm:text-base">238</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 items-center text-[11px] sm:text-xs">
                    <div className="space-y-1 text-slate-600">
                      <div className="font-bold text-slate-900">
                        {t("abc.paymentChannel")}
                      </div>
                      <div>{t("abc.accountName")}: -</div>
                      <div>{t("abc.bank")}: -</div>
                      <div>{t("abc.accountNo")}: -</div>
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
                        {t("abc.issuer")}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ฝั่งขวา: หลักฐานการจดมิเตอร์ */}
                <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
                  <div className="text-center">
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                      {t("abc.evidenceTitle")}
                    </h4>
                    <div className="text-[11px] sm:text-xs font-bold text-slate-700 mt-1">
                      {t("abc.waterMeter")} AA001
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
                          {t("abc.prevMeterTitle")}
                        </div>
                        <div className="text-slate-600">
                          {t("abc.meter")} AA001
                        </div>
                        <div className="font-semibold text-[#0284c7]">
                          {t("abc.prevValue", { v: 7109 })}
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
                          {t("abc.currMeterTitle")}
                        </div>
                        <div className="text-slate-600">
                          {t("abc.meter")} AA001
                        </div>
                        <div className="font-semibold text-[#0284c7]">
                          {t("abc.currValue", { v: 7143 })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-center text-[11px] sm:text-xs text-emerald-800 font-semibold">
                    {t("abc.autoDiff")}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. ความแม่นยำกว่า 95% */}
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
                alt={t("abc.accuracyAlt")}
                className="w-full h-auto block object-contain"
              />
            </div>

            <p className="text-center text-xs sm:text-sm font-bold text-slate-700">
              {t("abc.accuracyCaption")}
            </p>
          </section>

          {/* 6. ระบบการใช้งานเพิ่มเติมในอนาคต */}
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
                alt={t("abc.futureAlt")}
                className="w-full h-auto block object-contain"
              />
            </div>

            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#0ea5e9] underline decoration-2 underline-offset-8">
                {t("abc.futureTitle")}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-6">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                        {t("abc.meterLocation")}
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
                          {t("abc.pin", { pin })}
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
                      {t("abc.communityReport")}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                      {t("abc.communityReportDesc")}{" "}
                      <strong>{t("abc.year2548")}</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-6">
                <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-3 sm:mb-4">
                    {t("abc.lineOaTitle")}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center">
                    <div className="bg-white rounded-xl p-3 border border-emerald-200 shadow-xs">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#06C755] text-white font-black text-base sm:text-lg flex items-center justify-center mx-auto mb-1.5">
                        L
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold text-slate-800">
                        {t("abc.sendViaLine")}
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                      <span className="text-[11px] sm:text-xs font-extrabold text-emerald-700 mb-1">
                        {t("abc.autoProcess")}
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
                        {t("abc.saveToSystem")}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {t("abc.costCalcTitle")}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-[11px] sm:text-xs text-slate-700">
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0284c7] text-[16px] sm:text-[18px] shrink-0">
                        notifications_active
                      </span>
                      <span>{t("abc.feature1")}</span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0284c7] text-[16px] sm:text-[18px] shrink-0">
                        build
                      </span>
                      <span>{t("abc.feature2")}</span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0284c7] text-[16px] sm:text-[18px] shrink-0">
                        water_ec
                      </span>
                      <span>{t("abc.feature3")}</span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0284c7] text-[16px] sm:text-[18px] shrink-0">
                        bolt
                      </span>
                      <span>{t("abc.feature4")}</span>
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
              {t("abc.exampleTitle")}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center pb-6 sm:pb-8 border-b border-slate-200">
              <div className="lg:col-span-4 rounded-2xl bg-sky-50 border border-sky-200 p-4 sm:p-5 text-center">
                <div className="text-sm sm:text-base font-extrabold text-slate-900 mb-2 sm:mb-3">
                  {t("abc.avgUsageTitle")}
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
                  {t("abc.avgUsageValue")}
                </div>
              </div>

              <div className="lg:col-span-4 text-center space-y-1 sm:space-y-1.5">
                <div className="text-lg sm:text-xl font-black text-slate-900">
                  {t("abc.oneCommunity")}
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#0284c7]">
                  {t("abc.hundredHouses")}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
                  {t("abc.avgPerHouse")}{" "}
                  <strong className="text-[#dc2626]">15</strong>{" "}
                  {t("abc.unitsWord")} • {t("abc.waterPerUnit")}{" "}
                  <strong className="text-[#dc2626]">7</strong>{" "}
                  {t("abc.bahtWord")}
                  <br />
                  {t("abc.totalPerHouse")} <strong>105</strong>{" "}
                  {t("abc.bahtWord")} • {t("abc.totalCommunity")}{" "}
                  <strong>1,500</strong> {t("abc.unitsWord")}
                </p>
              </div>

              <div className="lg:col-span-4 text-center">
                <div className="text-base sm:text-lg font-extrabold text-slate-900 mb-2">
                  {t("abc.totalWaterCost")}
                </div>
                <div className="rounded-2xl border-2 border-[#0284c7] bg-sky-50/50 py-3 sm:py-4 px-4 sm:px-5">
                  <span className="text-xl sm:text-3xl font-black text-[#0ea5e9]">
                    {t("abc.totalWaterValue")}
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
                    {t("abc.tagLabelAll")}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 text-center">
                <div className="text-base sm:text-lg font-extrabold text-slate-900 mb-2">
                  {t("abc.servicePrice")}
                </div>
                <div className="rounded-2xl border-2 border-slate-400 bg-slate-50 py-2.5 sm:py-3 px-4 sm:px-5">
                  <div className="text-xl sm:text-3xl font-black text-[#dc2626]">
                    {t("abc.price15")}
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-600">
                    {t("abc.perMeterMonthHouse")}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 text-center">
                <div className="text-base sm:text-lg font-extrabold text-slate-900 mb-2">
                  {t("abc.committeePays")}
                </div>
                <div className="rounded-2xl border-2 border-[#dc2626]/60 bg-rose-50/50 py-2.5 sm:py-3 px-4 sm:px-5">
                  <span className="text-xl sm:text-3xl font-black text-[#dc2626]">
                    {t("abc.committeeValue")}
                  </span>
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#dc2626] mt-2">
                  {t("abc.onlyPercent")}
                </div>
              </div>
            </div>
          </section>

          {/* 8. ABC HOMEY DEMO TEST & ทดลองใช้ฟรี 3 เดือน */}
          <section
            className="w-full rounded-2xl bg-white border border-[#bae6fd]/70 p-5 sm:p-8 lg:p-10 space-y-6"
            style={{
              boxShadow:
                "0 10px 30px -5px rgba(14, 165, 233, 0.12), 0 4px 12px -2px rgba(14, 165, 233, 0.08)",
            }}
          >
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0ea5e9] text-center">
              {t("abc.demoTitle")}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src="/A8.jpg"
                  alt={t("abc.demoAlt")}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="rounded-xl overflow-hidden border border-sky-200 bg-sky-50/50">
                <img
                  src="/A9.jpg"
                  alt={t("abc.trialAlt")}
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
                  {t("abc.freeTrialTitle")}
                </h3>
                <p className="text-sky-100 text-xs sm:text-base max-w-xl leading-relaxed">
                  {t("abc.freeTrialDesc")}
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
                  <span>{t("abc.claimTrial")}</span>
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