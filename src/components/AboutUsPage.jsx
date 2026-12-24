import React, { useEffect, useRef, useState } from "react";
import PageHero from "./PageHero";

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

  const photoBlock = item.image ? (
    <figure className="w-full mb-6 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
      <img
        src={`${import.meta.env.BASE_URL}${item.image}`}
        alt={`${item.year} - ${item.subtitle}`}
        className="block w-full h-auto object-contain"
        loading="lazy"
        decoding="async"
      />
    </figure>
  ) : null;


  const contentBlock = (
    <div
      className={`w-full max-w-[460px] pb-5 ${
        isLeft
          ? "md:ml-auto md:pr-6 lg:pr-10 text-left"
          : "md:mr-auto md:pl-6 lg:pl-10 text-left"
      }`}
    >
      {photoBlock}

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
      <div className="hidden md:grid md:grid-cols-2 items-start">
        {/* คอลัมน์ซ้าย */}
        <div className="relative">
          {isLeft ? (
            <>
              {contentBlock}
              <div className="relative w-full flex items-center">
                <span className="w-3 h-3 rounded-full bg-neutral-900 shrink-0 -ml-1.5" />
                <div className="h-[2px] flex-grow bg-neutral-900" />
              </div>
            </>
          ) : (
            null
          )}
        </div>

        {/* คอลัมน์ขวา */}
        <div className="relative">
          {!isLeft ? (
            <>
              {contentBlock}
              <div className="relative w-full flex items-center">
                <div className="h-[2px] flex-grow bg-neutral-900" />
                <span className="w-3 h-3 rounded-full bg-neutral-900 shrink-0 -mr-1.5" />
              </div>
            </>
          ) : (
            null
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
  const timelineItems = [
    {
      year: "มากกว่า 20 ปี",
      subtitle: "ประสบการณ์ในการเป็นที่ปรึกษาด้านการบริหารจัดการพลังงานในโรงงาน",
      org: "ความเชี่ยวชาญของเรา",
      badge: "ENERGY CONSULTING & MANAGEMENT",
      icon: "bolt",
      accentColor: "#73141f",
      bullets: [
        "การวิเคราะห์การใช้พลังงาน",
        "การอนุรักษ์พลังงาน",
        "การจัดการด้านพลังงาน",
      ],
    },
    {
      year: "พ.ศ. 2555",
      subtitle: "ศูนย์วิจัยเทคโนโลยีพลังงานเพื่อสิ่งแวดล้อม (ETE) คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่",
      org: "ความเป็นมา • จากศูนย์วิจัย สู่สตาร์ทอัป",
      badge: "ETE • CMU ENGINEERING",
      icon: "account_balance",
      image: "bg-2555.webp",
      accentColor: "#730f1b",
      bullets: ["เป็นที่ปรึกษาด้านการตรวจวิเคราะห์การใช้พลังงาน", "ให้คำปรึกษาด้านการอนุรักษ์พลังงานและการจัดการพลังงานในอาคารธุรกิจและโรงงานอุตสาหกรรมทั่วประเทศ"],
    },
    {
      year: "พ.ศ. 2565",
      subtitle: "คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่",
      org: "ความเป็นมา • จากศูนย์วิจัย สู่สตาร์ทอัป",
      badge: "บพข. (PMUC) RESEARCH GRANT",
      icon: "memory",
      image: "bg-2565.webp",
      accentColor: "#0284c7",
      bullets: ["ได้รับงบประมาณจากหน่วยบริหารและจัดการทุนด้านการเพิ่มความสามารถในการแข่งขันของประเทศ (บพข.) เพื่อดำเนินโครงการแพลตฟอร์มปัญญาประดิษฐ์สำหรับการตรวจวัดค่าและบริหารจัดการพลังงานในสถานประกอบการประเภท SMEs", "มีผลงานวิจัย ABC Gauge Reader Platform"],
    },
    {
      year: "พฤศจิกายน พ.ศ. 2565",
      subtitle: "แยกตัวออกมาเป็นบริษัท (Spin-off)",
      org: "ความเป็นมา • จากศูนย์วิจัย สู่สตาร์ทอัป",
      badge: "THE 8TH FLOOR • ANG KAEW HOLDING",
      icon: "rocket_launch",
      image: "bg-2566.webp",
      accentColor: "#730f1b",
      bullets: ["นำผลงานจากโครงการวิจัยไปขยายผลเชิงพาณิชย์ โดยก่อตั้ง บริษัท ดิเอทฟลอร์ จำกัด (THE 8TH FLOOR CO., LTD.)", "ปัจจุบันเป็นบริษัทในเครือโฮลดิ้งของมหาวิทยาลัยเชียงใหม่ (บริษัท อ่างแก้ว โฮลดิ้ง จำกัด)"],
    },
  ];

  return (
    <div
      className="relative overflow-hidden bg-white text-neutral-900 min-h-screen antialiased selection:bg-[#730f1b] selection:text-white"
      style={{ fontFamily: "'Prompt', 'Inter', sans-serif" }}
    >
      <PageHero
        badge="ABOUT US"
        title="เกี่ยวกับเรา"
        description="บริษัท ดิเอทฟลอร์ จำกัด เป็นบริษัทสตาร์ตอัปที่ริเริ่มจากงานวิจัยของคณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ โดยพัฒนาเทคโนโลยีการประมวลผลภาพและปัญญาประดิษฐ์ (Image Processing and Artificial Intelligence) เพื่อแปลงข้อมูลภาพเป็นตัวเลขและนำไปประมวลผลในรูปแบบต่าง ๆ โดยผู้ใช้งานไม่ต้องลงทุนติดตั้งอุปกรณ์เพิ่มเติม เพียงใช้โทรศัพท์มือถือถ่ายภาพ"
      />

      <style>{`
        @keyframes floatAboutBg {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -20px, 0) scale(1.06); }
        }
        .animate-float-about-bg {
          animation: floatAboutBg 10s ease-in-out infinite;
        }
        .animate-float-about-bg-delayed {
          animation: floatAboutBg 12s ease-in-out 2s infinite;
        }
      `}</style>

      {/* แสงเรืองพื้นหลังแบบนุ่มนวล */}
      <div className="pointer-events-none absolute top-24 -right-24 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl animate-float-about-bg" />
      <div className="pointer-events-none absolute top-80 -left-24 w-80 h-80 rounded-full bg-sky-100/50 blur-3xl animate-float-about-bg-delayed" />

      {/* SECTION: About Us & Background Timeline */}
      <section className="relative z-10 overflow-hidden pt-12 sm:pt-16 pb-16 sm:pb-24 bg-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl animate-float-about-bg" />

        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="border-b border-neutral-200 pb-6 space-y-2">
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900">
                บริษัท ดิเอทฟลอร์ จำกัด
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