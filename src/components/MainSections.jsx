import React, { useState, useEffect, useCallback, useRef } from "react";

const defaultNews = [
  {
    id: "default-1",
    date: "20 เม.ย. 2568",
    timestampMs: new Date("2025-04-20T10:00:00").getTime(),
    category: "ข่าวของบริษัท",
    serviceType: "Corporate",
    badgeColor: "bg-[#730f1b]",
    author: "ศิริพร วัฒนากุล",
    tags: ["IoT", "พลังงาน", "อุตสาหกรรม"],
    title:
      "บริษัท ดิเอทฟลอร์ จำกัด ลงนามความร่วมมือวิจัยและพัฒนาอุปกรณ์ IoT เพื่อความยั่งยืน",
    summary:
      "เดินหน้าผลักดันโซลูชันด้านการประหยัดพลังงานและการนำเทคโนโลยีอัตโนมัติมาประยุกต์ใช้ในอุตสาหกรรมไทย",
    content:
      "บริษัท ดิเอทฟลอร์ จำกัด (The 8th Floor Co., Ltd.) เดินหน้าผลักดันโซลูชันด้านการประหยัดพลังงานและการนำเทคโนโลยีอัตโนมัติมาประยุกต์ใช้ในภาคอุตสาหกรรมและสาธารณูปโภค เพื่อเพิ่มประสิทธิภาพการติดตามข้อมูลและลดต้นทุนการดำเนินงานอย่างยั่งยืน",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ",
  },
  {
    id: "default-2",
    date: "18 เม.ย. 2568",
    timestampMs: new Date("2025-04-18T10:00:00").getTime(),
    category: "ข่าวของ ABC Homey",
    serviceType: "ABC Homey",
    badgeColor: "bg-[#0ea5e9]",
    author: "ศิริพร วัฒนากุล",
    tags: ["ABC Homey", "AI OCR", "ประปาหมู่บ้าน"],
    title:
      "เปิดตัวระบบ ABC Homey เวอร์ชันล่าสุด เพิ่มความแม่นยำ AI จดมิเตอร์ทะลุ 98%",
    summary:
      "อัปเกรดระบบ AI OCR สแกนตัวเลขมิเตอร์น้ำพร้อมประมวลผลอัตโนมัติ ใช้งานได้แม้อยู่ในที่แสงน้อย",
    content:
      "อัปเกรดระบบ AI OCR สแกนตัวเลขมิเตอร์น้ำและป้ายรหัส Label พร้อมประมวลผลอัตโนมัติ ใช้งานได้แม้อยู่ในสภาพหน้าปัดหลากหลาย ช่วยลดระยะเวลาการทำงานและจัดทำฐานข้อมูลสำหรับออกใบแจ้งหนี้ได้อย่างเป็นระบบ",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCbnTpg9Fp9vea74GvNzq7iWySA0WIpCWWQf4-HahQCSjJhfDvGr-TIAJdDkWksmxlZqFvQJWq_jTYITXwOBRUHAYyEOVCHoRQGyXbvj8jyYbUT2r-p_4mMsjkHQsCTEuNA6UvkBvSj5ct_aDjRoozw6i0jWWIpcFFB24cjE73Nywv3c2gjNsNrt5SZEGy38N9yf5QnKcPcQtb4WFuqlKKlHP9wvuaeCxz1WupbkAiG",
  },
  {
    id: "default-3",
    date: "12 มี.ค. 2568",
    timestampMs: new Date("2025-03-12T10:00:00").getTime(),
    category: "ข่าวของบริษัท",
    serviceType: "Corporate",
    badgeColor: "bg-[#730f1b]",
    author: "ศิริพร วัฒนากุล",
    tags: ["Smart City", "รางวัล", "นวัตกรรม"],
    title:
      "The 8th Floor ได้รับรางวัลนวัตกรรมดีเด่นด้าน Smart City Solutions ประจำปี",
    summary:
      "เชิดชูเกียรติผลงานเทคโนโลยีอัจฉริยะที่ช่วยยกระดับการบริหารโครงสร้างพื้นฐานสาธารณะและสิ่งแวดล้อม",
    content:
      "เชิดชูเกียรติผลงานเทคโนโลยีอัจฉริยะที่ช่วยยกระดับการบริหารโครงสร้างพื้นฐานสาธารณะและสิ่งแวดล้อม ครอบคลุมทั้งระบบบริหารจัดการน้ำประปาชุมชน ระบบตรวจวัดและควบคุมระยะไกล และโซลูชันเพื่อความยั่งยืน",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuANOTgpMjImVuhAhdASDkhvTPqdTcrq3Rpm0r2tNJlu1WgvzFr6LXILuo6uT4uYxwFkTyaGHjEDwzCwUdPeVdb3gZFC17eMk52QDcQ-sdanm0l0VUPe3aeE5FS9V71Tday6veWj6VQUrdwngo7gFtB_B_L_4zM0_wXj1UpWw5irknUbHaKKPN7Clb5kbyi83e-w-w1GLpb-RjQ0u7yGYe25Jh-qpzTnI-SscOeGbgI",
  },
];

function getStatsFromStorage() {
  return {
    activeUsers: localStorage.getItem("stat_active_users") || "300",
    pilotUsers: localStorage.getItem("stat_pilot_users") || "250",
  };
}

function getSortedHomeNews() {
  try {
    const stored = localStorage.getItem("the8thfloor_news");
    if (stored) {
      const parsed = JSON.parse(stored);
      const published = Array.isArray(parsed)
        ? parsed.filter((item) => item.status === "published")
        : [];
      if (published.length > 0) {
        const combined = [...published, ...defaultNews].sort(
          (a, b) => (b.timestampMs || b.id || 0) - (a.timestampMs || a.id || 0)
        );
        return combined.slice(0, 3);
      }
    }
  } catch (e) {
    // ignore error
  }
  return defaultNews.slice(0, 3);
}

function HomeNewsCard({ item, index, onOpenNewsDetail, onNavigate }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
    setTilt({
      rotateY: ((x - rect.width / 2) / (rect.width / 2)) * 3.5,
      rotateX: -((y - rect.height / 2) / (rect.height / 2)) * 3.5,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isHomey = item.serviceType === "ABC Homey";
  const accentColor = isHomey ? "#0ea5e9" : "#730f1b";
  const badgeClass = isHomey ? "bg-[#0ea5e9]" : "bg-[#730f1b]";
  const badgeLabel = isHomey ? "ABC Homey" : "ข่าวของบริษัท";
  const borderClass = isHomey
    ? "border-sky-200 hover:border-[#0ea5e9]"
    : "border-neutral-200 hover:border-[#730f1b]/60";
  const titleHoverClass = isHomey
    ? "group-hover:text-[#0284c7]"
    : "group-hover:text-[#730f1b]";
  const shadowStyle = isHovered
    ? isHomey
      ? "0 18px 36px -14px rgba(14, 165, 233, 0.25)"
      : "0 18px 36px -14px rgba(115, 15, 27, 0.2)"
    : undefined;
  const spotlightGradient = isHomey
    ? `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(14, 165, 233, 0.12), transparent 70%)`
    : `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(115, 15, 27, 0.08), transparent 70%)`;

  return (
    <article
      ref={cardRef}
      onClick={(e) => {
        if (onOpenNewsDetail) {
          e.preventDefault();
          onOpenNewsDetail(item);
        } else if (onNavigate) {
          onNavigate(e, "#news", "news");
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transitionDelay: visible ? `${index * 120}ms` : "0ms",
        transform: visible
          ? `perspective(950px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
              isHovered ? "-6px" : "0px"
            })`
          : "translateY(28px)",
        boxShadow: shadowStyle,
      }}
      className={`group relative overflow-hidden bg-white rounded-xl border ${borderClass} flex flex-col cursor-pointer transition-all duration-500 ease-out shadow-sm ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* แสง Spotlight ตามเมาส์ */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: spotlightGradient,
        }}
      />

      {/* แถบสีด้านบนเมื่อ Hover (สีฟ้าสำหรับ ABC Homey / สีแดงเข้มสำหรับข่าวของบริษัท) */}
      <div
        className="absolute top-0 left-0 z-30 h-1 w-0 group-hover:w-full transition-all duration-500 ease-out"
        style={{ backgroundColor: accentColor }}
      />

      <div className="h-36 sm:h-48 overflow-hidden bg-neutral-200 relative">
        <img
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          src={
            item.image ||
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ"
          }
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = isHomey ? "/A5.jpg" : "/A1.png";
          }}
        />
        <span
          className={`absolute top-2.5 left-2.5 sm:top-3 sm:left-3 ${badgeClass} text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded`}
        >
          {badgeLabel}
        </span>
      </div>

      <div className="p-3.5 sm:p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="text-[10px] sm:text-xs text-neutral-400 mb-1 sm:mb-2">
            {item.date}
          </div>
          <h4
            className={`text-xs sm:text-base font-bold text-neutral-900 ${titleHoverClass} transition-colors mb-1 sm:mb-2 leading-snug`}
          >
            {item.title}
          </h4>
          <p className="text-neutral-600 text-[11px] sm:text-sm line-clamp-2 sm:line-clamp-3 leading-relaxed">
            {item.summary}
          </p>
        </div>

        <div
          className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-neutral-100 flex items-center text-[11px] sm:text-xs font-semibold group-hover:translate-x-1 transition-transform"
          style={{ color: accentColor }}
        >
          <span>Read More</span>
          <span className="material-symbols-outlined text-[14px] sm:text-[16px] ml-1">
            chevron_right
          </span>
        </div>
      </div>
    </article>
  );
}

export default function MainSections({
  onNavigate,
  onOpenDetails,
  onOpenNewsDetail,
}) {
  const [stats, setStats] = useState(() => getStatsFromStorage());
  const [latestNews, setLatestNews] = useState(() => getSortedHomeNews());

  const syncAll = useCallback(() => {
    setStats(getStatsFromStorage());
    setLatestNews(getSortedHomeNews());
  }, []);

  useEffect(() => {
    window.addEventListener("the8thfloor_news_updated", syncAll);
    window.addEventListener("storage", syncAll);
    return () => {
      window.removeEventListener("the8thfloor_news_updated", syncAll);
      window.removeEventListener("storage", syncAll);
    };
  }, [syncAll]);

  return (
    <>
      <style>{`
        @keyframes floatSectionGlow {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -20px, 0) scale(1.05); }
        }
        .animate-float-section-glow {
          animation: floatSectionGlow 10s ease-in-out infinite;
        }
      `}</style>

      {/* VALUE PROPOSITION & STATISTICS */}
      <section className="py-12 sm:py-20 lg:py-24 bg-white" id="about">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 text-center">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#730f1b] mb-2 sm:mb-3 inline-block">
            PROVEN IMPACT &amp; ADOPTION
          </span>
          <h2 className="text-xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 leading-tight max-w-4xl mx-auto mb-3.5 sm:mb-6 tracking-tight">
            Outdated tech slowing you down?
            <br />
            The 8th Floor has the answer.
            <br />
            Modernize with us!
          </h2>
          <p className="text-neutral-600 text-xs sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-12">
            บริษัท ดิเอทฟลอร์ จำกัดเป็นบริษัท Start up ที่ริเริ่มจากงานวิจัยของคณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่
          </p>

          <div className="grid grid-cols-2 gap-3 sm:gap-8 max-w-2xl mx-auto">
            <div className="bg-neutral-50/70 border border-neutral-200/70 rounded-xl sm:rounded-2xl p-4 sm:p-8 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-baseline gap-1 mb-1 sm:mb-2">
                <span className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#730f1b] tracking-tight">
                  {stats.activeUsers}+
                </span>
              </div>
              <span className="text-xs sm:text-sm font-bold text-neutral-900 mb-0.5 sm:mb-1">
                ผู้ใช้งานจริง
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-neutral-500 uppercase tracking-wider leading-snug">
                ครัวเรือนและองค์กรที่ใช้งานจริง
              </span>
            </div>

            <div className="bg-neutral-50/70 border border-neutral-200/70 rounded-xl sm:rounded-2xl p-4 sm:p-8 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-baseline gap-1 mb-1 sm:mb-2">
                <span className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#730f1b] tracking-tight">
                  {stats.pilotUsers}+
                </span>
              </div>
              <span className="text-xs sm:text-sm font-bold text-neutral-900 mb-0.5 sm:mb-1">
                ผู้ทดลองใช้
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-neutral-500 uppercase tracking-wider leading-snug">
                หน่วยงานและพื้นที่ทดลองใช้งาน
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FIELD OPERATIONS & DEPLOYMENT */}
      <section
        className="py-10 sm:py-16 bg-neutral-50/60 border-t border-b border-neutral-200/70"
        id="field-proof"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#730f1b] mb-1 sm:mb-2 inline-block">
              Real Operations &amp; Verification
            </span>
            <h3 className="text-lg sm:text-2xl md:text-3xl font-bold text-neutral-900 tracking-tight">
              ภาพบรรยากาศการลงพื้นที่จริง (Field Operations &amp; Deployment)
            </h3>
            <p className="text-neutral-600 text-xs sm:text-sm mt-1.5 sm:mt-2 leading-relaxed">
              ทีมวิศวกรและผู้เชี่ยวชาญร่วมทดสอบหน้างานจริงเพื่อส่งมอบโซลูชันที่เสถียรและตอบโจทย์สูงสุด
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-[1240px] mx-auto">
            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="h-36 sm:h-56 overflow-hidden bg-neutral-200 relative">
                <img
                  alt="ลงพื้นที่ทดสอบระบบมิเตอร์น้ำประปาอัจฉริยะ AI (ABC Homey)"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://lh3.googleusercontent.com/aida/ALJJyrCbnTpg9Fp9vea74GvNzq7iWySA0WIpCWWQf4-HahQCSjJhfDvGr-TIAJdDkWksmxlZqFvQJWq_jTYITXwOBRUHAYyEOVCHoRQGyXbvj8jyYbUT2r-p_4mMsjkHQsCTEuNA6UvkBvSj5ct_aDjRoozw6i0jWWIpcFFB24cjE73Nywv3c2gjNsNrt5SZEGy38N9yf5QnKcPcQtb4WFuqlKKlHP9wvuaeCxz1WupbkAiG"
                />
                <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#730f1b] text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded shadow-sm">
                  ABC Homey
                </span>
              </div>
              <div className="p-3.5 sm:p-5 flex flex-col flex-grow justify-between">
                <div>
                  <div className="text-[11px] sm:text-xs font-medium text-[#730f1b] mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] sm:text-[16px]">
                      location_on
                    </span>
                    <span>จุดประปาหมู่บ้าน อ.แม่แจ่ม</span>
                  </div>
                  <h4 className="text-xs sm:text-base font-bold text-neutral-900 leading-snug mb-1 sm:mb-2 group-hover:text-[#730f1b] transition-colors">
                    ลงพื้นที่ทดสอบระบบมิเตอร์น้ำประปาอัจฉริยะ AI (ABC Homey)
                  </h4>
                  <p className="text-neutral-600 text-[11px] sm:text-sm leading-relaxed">
                    การตรวจวัดค่าน้ำประปาและอบรมเจ้าหน้าที่ อปท. ประจำหมู่บ้าน
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="h-36 sm:h-56 overflow-hidden bg-neutral-200 relative">
                <img
                  alt="ตรวจสอบระบบวัดเกจและท่อส่งแรงดันในโรงงานอุตสาหกรรม"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://lh3.googleusercontent.com/aida/ALJJyrCeyPHuFT2YOH30gXtsRCw9LBHfUWS0Pibsh5-pxlg5J-DJGhPIYROxGCP9XAxW_70Sssb6AbzksCZCj0SBFyLaTbVKt6FgQiJ3E2LU64ccXEyZkhBQjl6hSI27SdW2jWB8QdpZB8d7ck79CyIJcjwoJZJ64AbWjYkmCxQ6piEJErGkS-RljDntN1vgC_FCm0VQMMy39agu7ba-OtV5VUNLIWHDoU6jHrhbnbOdj_5Y"
                />
                <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#730f1b] text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded shadow-sm">
                  Industrial IoT
                </span>
              </div>
              <div className="p-3.5 sm:p-5 flex flex-col flex-grow justify-between">
                <div>
                  <div className="text-[11px] sm:text-xs font-medium text-[#730f1b] mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] sm:text-[16px]">
                      location_on
                    </span>
                    <span>นิคมอุตสาหกรรม จ.ลำพูน</span>
                  </div>
                  <h4 className="text-xs sm:text-base font-bold text-neutral-900 leading-snug mb-1 sm:mb-2 group-hover:text-[#730f1b] transition-colors">
                    ตรวจสอบระบบวัดเกจและท่อส่งแรงดันในโรงงานอุตสาหกรรม
                  </h4>
                  <p className="text-neutral-600 text-[11px] sm:text-sm leading-relaxed">
                    ทีมวิศวกรลงพื้นที่เก็บข้อมูลและทดสอบการอ่านค่าเกจวัดแรงดันและไอน้ำ
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="h-36 sm:h-56 overflow-hidden bg-neutral-200 relative">
                <img
                  alt="ติดตั้งและตรวจสอบโรงอบแห้งพลังงานแสงอาทิตย์อัจฉริยะ"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://lh3.googleusercontent.com/aida/ALJJyrAcZtCDLSKQq6SBq1VjDVj37Z-loM_SXO_xi9Cpfmyq1UibQbKHRM-BeTd4pUSRy-O6cLYUqtphw6ZpJ37A0XFf4zvIhvaHENTTYgX-4XIICBfoRKldl7GxVaeDx24t-exgiSoKqZKTFfhLEOszY1GXypvy0KuUGXWoLmAvvZpohE94HQdGlPCK5DB7Ul76apgOhXeNrvEv32ADcO6MGZZMoGbWFvnfUOAHczvuSqS2"
                />
                <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#730f1b] text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded shadow-sm">
                  SGD Smart Dome
                </span>
              </div>
              <div className="p-3.5 sm:p-5 flex flex-col flex-grow justify-between">
                <div>
                  <div className="text-[11px] sm:text-xs font-medium text-[#730f1b] mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] sm:text-[16px]">
                      location_on
                    </span>
                    <span>ศูนย์เรียนรู้เกษตรอัจฉริยะ จ.เชียงใหม่</span>
                  </div>
                  <h4 className="text-xs sm:text-base font-bold text-neutral-900 leading-snug mb-1 sm:mb-2 group-hover:text-[#730f1b] transition-colors">
                    ติดตั้งและตรวจสอบโรงอบแห้งพลังงานแสงอาทิตย์อัจฉริยะ
                  </h4>
                  <p className="text-neutral-600 text-[11px] sm:text-sm leading-relaxed">
                    ตรวจเช็กเซนเซอร์วัดอุณหภูมิ ความชื้น และการทำงานของระบบพัดลมอัตโนมัติ
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="py-12 sm:py-20 lg:py-24 bg-white" id="services">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-neutral-900 mb-5 sm:mb-10 tracking-tight">
            Our Services
          </h2>

          <div className="flex flex-col gap-6 sm:gap-10">
            <div
              className="w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl bg-gradient-to-r from-[#0284c7] via-[#0277bd] to-[#0369a1] text-white p-5 sm:p-10 lg:p-14 relative flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-8 transition-all duration-300 hover:shadow-2xl"
              id="abc-homey"
            >
              <div className="w-full md:w-3/5 z-10 flex flex-col items-start">
                <h3 className="text-xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 tracking-tight">
                  ABC Homey
                </h3>
                <p className="text-sky-100 text-xs sm:text-base lg:text-lg mb-5 sm:mb-8 leading-relaxed max-w-xl">
                  Application for smart water meter reading with AI OCR, building automation, and facility orchestration (ระบบจดมิเตอร์น้ำอัจฉริยะและบริหารจัดการสาธารณูปโภค)
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={onOpenDetails}
                    className="px-4 sm:px-6 py-2 sm:py-2.5 rounded bg-white text-neutral-900 font-semibold text-xs sm:text-sm hover:bg-neutral-100 shadow transition-colors cursor-pointer inline-flex items-center"
                  >
                    Details
                  </button>
                  <a
                    className="inline-flex items-center gap-1.5 sm:gap-2 text-white hover:text-sky-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    href="#abc-homey-video"
                    onClick={(e) => e.preventDefault()}
                  >
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[15px] sm:text-[18px]">
                        play_arrow
                      </span>
                    </span>
                    <span>Watch the Video</span>
                  </a>
                </div>
              </div>

              <div className="w-full md:w-2/5 flex justify-center md:justify-end z-10">
                <div className="w-32 h-32 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-2xl sm:rounded-3xl bg-[#0ea5e9] p-3.5 sm:p-6 shadow-xl sm:shadow-2xl flex flex-col items-center justify-center border-2 sm:border-4 border-white/20 relative select-none">
                  <div className="w-full h-full flex flex-col items-center justify-center text-center">
                    <div className="flex items-center justify-center gap-1 sm:gap-1.5 text-white mb-1 sm:mb-2">
                      <span className="material-symbols-outlined text-[20px] sm:text-[28px]">
                        home_iot_device
                      </span>
                      <span className="material-symbols-outlined text-[18px] sm:text-[24px]">
                        bolt
                      </span>
                    </div>
                    <div className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
                      ABC
                    </div>
                    <div className="text-[9px] sm:text-xs font-semibold tracking-wider text-sky-100 mt-0.5 sm:mt-1 uppercase">
                      HOMEY SYSTEM
                    </div>
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                      <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white" />
                      <div className="h-1 sm:h-1.5 w-10 sm:w-14 bg-white rounded-full" />
                      <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS SECTION */}
      <section
        className="relative overflow-hidden py-12 sm:py-20 bg-neutral-50/70 border-t border-neutral-200/70"
        id="news"
      >
        <div className="pointer-events-none absolute top-10 -right-24 w-80 h-80 rounded-full bg-sky-100/50 blur-3xl animate-float-section-glow" />
        <div className="pointer-events-none absolute bottom-10 -left-24 w-80 h-80 rounded-full bg-rose-100/45 blur-3xl animate-float-section-glow" />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-2 mb-6 sm:mb-10">
            <div className="flex items-center gap-2 sm:gap-3">
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight whitespace-nowrap">
                News &amp; Updates
              </h2>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#730f1b]/15 text-[#730f1b]">
                ข่าวของบริษัท &amp; ABC Homey
              </span>
            </div>
            <a
              className="px-3.5 sm:px-5 py-1.5 sm:py-2 rounded bg-[#730f1b] hover:opacity-90 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm whitespace-nowrap"
              href="#news"
              onClick={(e) => onNavigate(e, "#news", "news")}
            >
              View All
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {latestNews.map((item, idx) => (
              <HomeNewsCard
                key={item.id || idx}
                item={item}
                index={idx}
                onOpenNewsDetail={onOpenNewsDetail}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}