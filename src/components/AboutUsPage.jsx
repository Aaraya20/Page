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

  const contentBlock = (
    <div
      className={`w-full max-w-[460px] pb-5 ${
        isLeft
          ? "md:ml-auto md:pr-6 lg:pr-10 text-left"
          : "md:mr-auto md:pl-6 lg:pl-10 text-left"
      }`}
    >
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

      <h3
        className="text-sm sm:text-base font-extrabold tracking-wide leading-snug mb-1"
        style={{ color: accentColor }}
      >
        {item.subtitle}
      </h3>

      {item.org && (
        <div className="text-xs sm:text-sm font-medium italic text-neutral-500 mb-2.5">
          {item.org}
        </div>
      )}

      <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-800 leading-relaxed">
        {item.bullets.map((bullet, bulletIndex) => (
          <li key={bulletIndex} className="flex items-start gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {item.image && (
        <img
          src={item.image}
          alt={item.imageAlt || item.subtitle}
          className="mt-4 w-full rounded-xl object-cover shadow-sm"
        />
      )}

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
      <div className="hidden md:grid md:grid-cols-2 items-end">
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
      subtitle: "ประสบการณ์ด้านการบริหารจัดการพลังงานในโรงงาน",
      org: "ความเชี่ยวชาญของเรา",
      badge: "ENERGY CONSULTING & MANAGEMENT",
      icon: "bolt",
      accentColor: "#73141f",
      bullets: [
        "การตรวจวิเคราะห์การใช้พลังงาน",
        "การอนุรักษ์พลังงาน",
        "การจัดการด้านพลังงานในอาคารธุรกิจและโรงงานอุตสาหกรรม",
      ],
      image: "/images/energy-research.webp",
      imageAlt: "การตรวจวิเคราะห์และจัดการพลังงานในโรงงาน",
    },
    {
      year: "พ.ศ. 2555",
      subtitle:
        "ศูนย์วิจัยเทคโนโลยีพลังงานเพื่อสิ่งแวดล้อม (ETE) คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่",
      org: "จากศูนย์วิจัย สู่การพัฒนาโซลูชันด้านพลังงาน",
      badge: "ETE • CMU ENGINEERING",
      icon: "account_balance",
      accentColor: "#730f1b",
      bullets: [
        "ให้คำปรึกษาด้านการตรวจวิเคราะห์การใช้พลังงาน",
        "ให้บริการด้านการอนุรักษ์พลังงานและการจัดการพลังงาน",
        "สนับสนุนอาคารธุรกิจและโรงงานอุตสาหกรรมทั่วประเทศ",
      ],
      image: "/images/energy-research.webp",
      imageAlt: "ศูนย์วิจัยเทคโนโลยีพลังงานเพื่อสิ่งแวดล้อม",
    },
    {
      year: "พ.ศ. 2565",
      subtitle: "ต่อยอดงานวิจัยสู่การพัฒนาแพลตฟอร์มด้านพลังงาน",
      org: "การพัฒนาเทคโนโลยีเพื่อเพิ่มประสิทธิภาพการใช้พลังงาน",
      badge: "PMUC RESEARCH GRANT",
      icon: "memory",
      accentColor: "#0284c7",
      bullets: [
        "ได้รับการสนับสนุนงบประมาณเพื่อเพิ่มขีดความสามารถในการแข่งขันของประเทศ",
        "พัฒนาแพลตฟอร์มสำหรับการตรวจวัดและบริหารจัดการพลังงานในสถานประกอบการ SMEs",
        "พัฒนาผลงานวิจัย ABC Gauge Reader Platform",
      ],
      image: "/images/abc-gauge-reader.webp",
      imageAlt: "แพลตฟอร์ม ABC Gauge Reader",
    },
    {
      year: "พฤศจิกายน พ.ศ. 2565",
      subtitle: "ก่อตั้งบริษัทในรูปแบบ Spin-off",
      org: "จากผลงานวิจัย สู่ธุรกิจที่ให้บริการเชิงพาณิชย์",
      badge: "THE 8TH FLOOR • ANG KAEW HOLDING",
      icon: "rocket_launch",
      accentColor: "#730f1b",
      bullets: [
        "นำผลงานจากโครงการวิจัยไปขยายผลเชิงพาณิชย์",
        "ก่อตั้งบริษัท เดอะเอทฟลอร์ จำกัด (THE 8TH FLOOR CO., LTD.)",
        "ปัจจุบันเป็นบริษัทในเครือของมหาวิทยาลัยเชียงใหม่",
      ],
      image: "/images/abc-homey.webp",
      imageAlt: "บริษัท เดอะเอทฟลอร์ จำกัด",
    },
    {
      year: "ปัจจุบัน",
      subtitle: "พัฒนาแอปพลิเคชัน ABC Homey",
      org: "เทคโนโลยีเพื่อการจัดการพลังงานที่เข้าถึงง่ายและใช้งานได้จริง",
      badge: "ABC HOMEY • SMART ENERGY MANAGEMENT",
      icon: "smartphone",
      accentColor: "#16803c",
      bullets: [
        "พัฒนาแอปพลิเคชัน ABC Homey สำหรับติดตามและบริหารจัดการการใช้พลังงาน",
        "ช่วยให้ผู้ใช้งานตรวจสอบข้อมูลและวิเคราะห์การใช้พลังงานได้สะดวก",
        "สนับสนุนการลดค่าใช้จ่ายและส่งเสริมการใช้พลังงานอย่างมีประสิทธิภาพ",
        "มุ่งพัฒนาเทคโนโลยีด้านพลังงานเพื่อสร้างความยั่งยืนให้กับธุรกิจและสังคม",
      ],
      image: "/images/abc-homey.webp",
      imageAlt: "แอปพลิเคชัน ABC Homey",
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
        description="ประสบการณ์และความเชี่ยวชาญด้านการตรวจวิเคราะห์ อนุรักษ์ และบริหารจัดการพลังงาน พร้อมพัฒนาเทคโนโลยีเพื่อการใช้พลังงานอย่างมีประสิทธิภาพและยั่งยืน"
      />

      <style>{`
        @keyframes floatAboutBg {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }

          50% {
            transform: translate3d(16px, -20px, 0) scale(1.06);
          }
        }

        .animate-float-about-bg {
          animation: floatAboutBg 10s ease-in-out infinite;
        }

        .animate-float-about-bg-delayed {
          animation: floatAboutBg 12s ease-in-out 2s infinite;
        }
      `}</style>

      <div className="pointer-events-none absolute top-24 -right-24 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl animate-float-about-bg" />

      <div className="pointer-events-none absolute top-80 -left-24 w-80 h-80 rounded-full bg-sky-100/50 blur-3xl animate-float-about-bg-delayed" />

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
          <div className="border-b border-neutral-200 pb-6 space-y-2">
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900">
                บริษัท เดอะเอทฟลอร์ จำกัด
              </h1>
            </div>
          </div>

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
              {timelineItems.map((item, index) => (
                <TimelineNode
                  key={index}
                  item={item}
                  index={index}
                  isLeft={index % 2 === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}