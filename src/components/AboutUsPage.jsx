import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

function TimelineNode({ item, index, isLeft }) {
  const nodeRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = nodeRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const accentColor = item.accentColor || "#730f1b";

  const contentBlock = (
    <div
      className={`w-full max-w-[460px] pb-5 ${
        isLeft
          ? "md:ml-auto md:pr-6 lg:pr-10 text-left"
          : "md:mr-auto md:pl-6 lg:pl-10 text-left"
      }`}
    >
      {/* แถวบน: ตัวเลขปี/ช่วงเวลาขนาดใหญ่คู่กับไอคอนลายเส้น */}
      <div className="flex items-end gap-4 mb-3">
        {isLeft ? (
          <>
            <span
              className="text-3xl sm:text-5xl font-black tracking-tight leading-none"
              style={{ color: accentColor }}
            >
              {item.year}
            </span>
            <span
              className="material-symbols-outlined text-[38px] sm:text-[46px] font-light leading-none select-none"
              style={{
                color: accentColor,
                fontVariationSettings: "'FILL' 0, 'wght' 250",
              }}
            >
              {item.icon}
            </span>
          </>
        ) : (
          <>
            <span
              className="material-symbols-outlined text-[38px] sm:text-[46px] font-light leading-none select-none"
              style={{
                color: accentColor,
                fontVariationSettings: "'FILL' 0, 'wght' 250",
              }}
            >
              {item.icon}
            </span>
            <span
              className="text-3xl sm:text-5xl font-black tracking-tight leading-none"
              style={{ color: accentColor }}
            >
              {item.year}
            </span>
          </>
        )}
      </div>

      {/* หัวข้อหลัก */}
      <h3
        className="text-sm sm:text-base font-extrabold uppercase tracking-wide leading-snug mb-1"
        style={{ color: accentColor }}
      >
        {item.subtitle}
      </h3>

      {/* หน่วยงาน / คำอธิบายรอง */}
      {item.org && (
        <div className="text-xs sm:text-sm font-medium italic text-neutral-500 mb-2.5">
          {item.org}
        </div>
      )}

      {/* รายละเอียดเนื้อหา */}
      <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-800 leading-relaxed">
        {item.bullets.map((bullet, bIdx) => (
          <li key={bIdx} className="flex items-start gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* ป้ายอ้างอิง */}
      <div className="mt-3 text-[10px] sm:text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
        {item.badge}
      </div>
    </div>
  );

  return (
    <div
      ref={nodeRef}
      style={{
        transitionDelay: visible ? `${index * 120}ms` : "0ms",
      }}
      className={`relative transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* มุมมองเดสก์ท็อป (md ขึ้นไป) */}
      <div className="hidden md:grid md:grid-cols-2 items-end">
        {/* คอลัมน์ซ้าย */}
        <div className="relative">
          {isLeft && (
            <>
              {contentBlock}
              <div className="relative w-full flex items-center">
                <span className="w-3 h-3 rounded-full bg-neutral-900 shrink-0 -ml-1.5" />
                <div className="h-[2px] flex-grow bg-neutral-900" />
              </div>
            </>
          )}
        </div>

        {/* คอลัมน์ขวา */}
        <div className="relative">
          {!isLeft && (
            <>
              {contentBlock}
              <div className="relative w-full flex items-center">
                <div className="h-[2px] flex-grow bg-neutral-900" />
                <span className="w-3 h-3 rounded-full bg-neutral-900 shrink-0 -mr-1.5" />
              </div>
            </>
          )}
        </div>
      </div>

      {/* มุมมองมือถือ / แท็บเล็ตเล็ก */}
      <div className="block md:hidden pl-6">
        {contentBlock}
        <div className="relative w-full flex items-center -ml-6">
          <div className="h-[2px] flex-grow bg-neutral-900" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-900 shrink-0" />
        </div>
      </div>
    </div>
  );
}

export default function AboutUsPage({ onNavigate }) {
  const { t } = useTranslation();

  const timelineItems = [
    {
      year: t("about.t1.year"),
      subtitle: t("about.t1.subtitle"),
      org: t("about.t1.org"),
      badge: "ENERGY CONSULTING & MANAGEMENT",
      icon: "bolt",
      accentColor: "#73141f",
      bullets: [
        t("about.t1.b1"),
        t("about.t1.b2"),
        t("about.t1.b3"),
      ],
    },
    {
      year: t("about.t2.year"),
      subtitle: t("about.t2.subtitle"),
      org: t("about.background"),
      badge: "ETE • CMU ENGINEERING",
      icon: "account_balance",
      accentColor: "#730f1b",
      bullets: [t("about.t2.b1"), t("about.t2.b2")],
    },
    {
      year: t("about.t3.year"),
      subtitle: t("about.t3.subtitle"),
      org: t("about.background"),
      badge: t("about.t3.badge"),
      icon: "memory",
      accentColor: "#0284c7",
      bullets: [t("about.t3.b1"), t("about.t3.b2")],
    },
    {
      year: t("about.t4.year"),
      subtitle: t("about.t4.subtitle"),
      org: t("about.background"),
      badge: "THE 8TH FLOOR • ANG KAEW HOLDING",
      icon: "rocket_launch",
      accentColor: "#730f1b",
      bullets: [t("about.t4.b1"), t("about.t4.b2")],
    },
  ];

  return (
    <div
      className="bg-white text-neutral-900 min-h-screen antialiased selection:bg-[#730f1b] selection:text-white"
      style={{ fontFamily: "'Prompt', 'Inter', sans-serif" }}
    >
      {/* SECTION: About Us & Background Timeline */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 pb-16 sm:pb-24 bg-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl" />

        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="border-b border-neutral-200 pb-6 space-y-2">
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900">
                {t("hero.company")}
              </h1>
            </div>
          </div>

          {/* พื้นที่เส้น Timeline */}
          <div className="relative py-6">
            <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-neutral-900">
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-neutral-900" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-neutral-900" />
            </div>

            <div className="block md:hidden absolute left-1.5 top-0 bottom-0 w-[2px] bg-neutral-900">
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-neutral-900" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-neutral-900" />
            </div>

            <div className="space-y-8 md:space-y-4">
              {timelineItems.map((item, idx) => (
                <TimelineNode
                  key={idx}
                  item={item}
                  index={idx}
                  isLeft={idx % 2 === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}