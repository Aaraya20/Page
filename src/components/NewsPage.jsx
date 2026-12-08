import React, { useState, useEffect, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";

const defaultNewsData = [
  {
    id: "default-1",
    date: "20 เม.ย. 2568",
    timestampMs: new Date("2025-04-20T10:00:00").getTime(),
    category: "ข่าวของบริษัท",
    serviceType: "Corporate",
    author: "ศิริพร วัฒนากุล",
    tags: ["IoT", "พลังงาน", "อุตสาหกรรม"],
    title:
      "บริษัท ดิเอทฟลอร์ จำกัด ลงนามความร่วมมือวิจัยและพัฒนาอุปกรณ์ IoT เพื่อความยั่งยืน",
    summary:
      "เดินหน้าผลักดันโซลูชันด้านการประหยัดพลังงานและการนำเทคโนโลยีอัตโนมัติมาประยุกต์ใช้ในอุตสาหกรรมไทย เพื่อยกระดับมาตรฐานการบริหารจัดการพลังงานอย่างยั่งยืน",
    content:
      "บริษัท ดิเอทฟลอร์ จำกัด (The 8th Floor Co., Ltd.) เดินหน้าผลักดันโซลูชันด้านการประหยัดพลังงานและการนำเทคโนโลยีอัตโนมัติมาประยุกต์ใช้ในภาคอุตสาหกรรมและสาธารณูปโภค เพื่อเพิ่มประสิทธิภาพการติดตามข้อมูลและลดต้นทุนการดำเนินงานอย่างยั่งยืน\n\nความร่วมมือครั้งนี้มุ่งเน้นการพัฒนาอุปกรณ์ตรวจวัดและระบบประมวลผลอัจฉริยะที่สามารถทำงานร่วมกับระบบโครงสร้างพื้นฐานเดิมได้จริง พร้อมสนับสนุนการตรวจสอบข้อมูลย้อนหลังและการบริหารจัดการทรัพยากรอย่างโปร่งใส",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ",
  },
  {
    id: "default-2",
    date: "18 เม.ย. 2568",
    timestampMs: new Date("2025-04-18T10:00:00").getTime(),
    category: "ข่าวของ ABC Homey",
    serviceType: "ABC Homey",
    author: "ศิริพร วัฒนากุล",
    tags: ["ABC Homey", "AI OCR", "ประปาหมู่บ้าน"],
    title:
      "เปิดตัวระบบ ABC Homey เวอร์ชันล่าสุด เพิ่มความแม่นยำ AI จดมิเตอร์ทะลุ 98%",
    summary:
      "อัปเกรดระบบ AI OCR สแกนตัวเลขมิเตอร์น้ำพร้อมประมวลผลอัตโนมัติ ใช้งานได้แม้อยู่ในที่แสงน้อย ลดภาระงานจดบันทึกและเพิ่มความโปร่งใสในการออกบิล",
    content:
      "อัปเกรดระบบ AI OCR สแกนตัวเลขมิเตอร์น้ำและป้ายรหัส Label พร้อมประมวลผลอัตโนมัติ ใช้งานได้แม้อยู่ในสภาพหน้าปัดหลากหลาย ช่วยลดระยะเวลาการทำงานและจัดทำฐานข้อมูลสำหรับออกใบแจ้งหนี้ได้อย่างเป็นระบบ\n\nรองรับการทำงานทั้งบน Mobile Application สำหรับเจ้าหน้าที่ลงพื้นที่ และ Web Application สำหรับคณะกรรมการประปาหรือผู้ดูแลบัญชีในการตรวจสอบประวัติย้อนหลังและออกรายงาน",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCbnTpg9Fp9vea74GvNzq7iWySA0WIpCWWQf4-HahQCSjJhfDvGr-TIAJdDkWksmxlZqFvQJWq_jTYITXwOBRUHAYyEOVCHoRQGyXbvj8jyYbUT2r-p_4mMsjkHQsCTEuNA6UvkBvSj5ct_aDjRoozw6i0jWWIpcFFB24cjE73Nywv3c2gjNsNrt5SZEGy38N9yf5QnKcPcQtb4WFuqlKKlHP9wvuaeCxz1WupbkAiG",
  },
  {
    id: "default-3",
    date: "12 มี.ค. 2568",
    timestampMs: new Date("2025-03-12T10:00:00").getTime(),
    category: "ข่าวของบริษัท",
    serviceType: "Corporate",
    author: "ศิริพร วัฒนากุล",
    tags: ["Smart City", "รางวัล", "นวัตกรรม"],
    title:
      "The 8th Floor ได้รับรางวัลนวัตกรรมดีเด่นด้าน Smart City Solutions ประจำปี",
    summary:
      "เชิดชูเกียรติผลงานเทคโนโลยีอัจฉริยะที่ช่วยยกระดับการบริหารโครงสร้างพื้นฐานสาธารณะและสิ่งแวดล้อม ทั้งระบบประปาชุมชน โรงอบแห้งพลังงานแสงอาทิตย์ และ IoT Telemetry",
    content:
      "เชิดชูเกียรติผลงานเทคโนโลยีอัจฉริยะที่ช่วยยกระดับการบริหารโครงสร้างพื้นฐานสาธารณะและสิ่งแวดล้อม ครอบคลุมทั้งระบบบริหารจัดการน้ำประปาชุมชน ระบบตรวจวัดและควบคุมระยะไกล และโซลูชันเพื่อความยั่งยืน\n\nทีมงาน The 8th Floor Co., Ltd. ยังคงมุ่งมั่นพัฒนาเทคโนโลยีที่ใช้งานได้จริงในพื้นที่จริง เพื่อให้ชุมชนและองค์กรเติบโตไปพร้อมกับระบบดิจิทัลที่เชื่อถือได้",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuANOTgpMjImVuhAhdASDkhvTPqdTcrq3Rpm0r2tNJlu1WgvzFr6LXILuo6uT4uYxwFkTyaGHjEDwzCwUdPeVdb3gZFC17eMk52QDcQ-sdanm0l0VUPe3aeE5FS9V71Tday6veWj6VQUrdwngo7gFtB_B_L_4zM0_wXj1UpWw5irknUbHaKKPN7Clb5kbyi83e-w-w1GLpb-RjQ0u7yGYe25Jh-qpzTnI-SscOeGbgI",
  },
];

function getSortedAllNews() {
  try {
    const stored = localStorage.getItem("the8thfloor_news");
    if (stored) {
      const parsed = JSON.parse(stored);
      const published = Array.isArray(parsed)
        ? parsed.filter((item) => item.status === "published")
        : [];
      if (published.length > 0) {
        return [...published, ...defaultNewsData].sort(
          (a, b) => (b.timestampMs || b.id || 0) - (a.timestampMs || a.id || 0)
        );
      }
    }
  } catch (e) {
    // ignore error
  }
  return [...defaultNewsData].sort(
    (a, b) => (b.timestampMs || b.id || 0) - (a.timestampMs || a.id || 0)
  );
}

// สร้างข้อมูลสำหรับ "แสดงผล" ตามภาษา (ไม่แก้ item ต้นฉบับที่ส่งไปหน้ารายละเอียด)
function localizeNews(item, t, lang) {
  const isDefault = String(item.id || "").startsWith("default-");

  if (isDefault) {
    const k = `main.news.${item.id}`;
    return {
      ...item,
      title: t(`${k}.title`, item.title),
      content: t(`${k}.content`, item.content),
      date: t(`${k}.date`, item.date),
      category: t(`${k}.category`, item.category),
    };
  }

  if (lang === "en") {
    return {
      ...item,
      title: item.title_en || item.title,
      content: item.content_en || item.content,
      category: item.category_en || item.category,
      blocks: Array.isArray(item.blocks)
        ? item.blocks.map((b) => ({ ...b, text: b.text_en || b.text }))
        : item.blocks,
    };
  }

  return item;
}

// ตัดเนื้อหาข่าวให้ยาวพอดีประมาณ 3 บรรทัด แล้วลงท้ายด้วย ... เสมอ
function getNewsSnippet(item, maxChars = 112) {
  let rawText = "";

  if (Array.isArray(item.blocks) && item.blocks.length > 0) {
    rawText = item.blocks
      .filter((b) => b.type !== "image")
      .map((b) => b.text || b.text_th || "")
      .join(" ");
  }

  if (!rawText) {
    rawText = item.content || item.summary || "";
  }

  const normalized = rawText.replace(/\s+/g, " ").trim();
  if (!normalized) return "";

  if (normalized.length <= maxChars) {
    return `${normalized}...`;
  }

  let cut = normalized.slice(0, maxChars).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > maxChars - 22) {
    cut = cut.slice(0, lastSpace).trimEnd();
  }

  return `${cut}...`;
}

function AnimatedNewsCard({ item, index, onOpenNewsDetail }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === "en" ? "en" : "th";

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

  const view = localizeNews(item, t, lang);

  const isHomey = item.serviceType === "ABC Homey";
  const accentColor = isHomey ? "#0ea5e9" : "#730f1b";
  const categoryLabel =
    view.category ||
    (isHomey ? t("main.news.catHomey") : t("main.news.catCorp"));
  const borderHoverClass = isHomey
    ? "hover:border-[#0ea5e9]/60"
    : "hover:border-[#730f1b]/50";
  const titleHoverClass = isHomey
    ? "group-hover:text-[#0284c7]"
    : "group-hover:text-[#730f1b]";
  const buttonHoverClass = isHomey
    ? "hover:border-[#0ea5e9] hover:bg-[#0ea5e9] hover:text-white"
    : "hover:border-[#730f1b] hover:bg-[#730f1b] hover:text-white";
  const shadowStyle = isHovered
    ? isHomey
      ? "0 18px 36px -14px rgba(14, 165, 233, 0.25)"
      : "0 18px 36px -14px rgba(115, 15, 27, 0.2)"
    : undefined;
  const spotlightGradient = isHomey
    ? `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(14, 165, 233, 0.12), transparent 70%)`
    : `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(115, 15, 27, 0.08), transparent 70%)`;

  const snippet = getNewsSnippet(view, lang === "en" ? 130 : 112);

  return (
    <article
      ref={cardRef}
      onClick={() => {
        if (onOpenNewsDetail) onOpenNewsDetail(item);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transitionDelay: visible ? `${(index % 3) * 120}ms` : "0ms",
        transform: visible
          ? `perspective(950px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
              isHovered ? "-6px" : "0px"
            })`
          : "translateY(28px)",
        boxShadow: shadowStyle,
      }}
      className={`group relative overflow-hidden bg-white rounded-2xl border border-neutral-200 ${borderHoverClass} flex flex-col cursor-pointer transition-all duration-500 ease-out shadow-sm min-w-0 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* แสง Spotlight ตามตำแหน่งเมาส์ */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: spotlightGradient,
        }}
      />

      {/* แถบสีด้านบนเมื่อ Hover */}
      <div
        className="absolute top-0 left-0 z-30 h-1 w-0 group-hover:w-full transition-all duration-500 ease-out"
        style={{ backgroundColor: accentColor }}
      />

      {/* ภาพปกด้านบน */}
      <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100 relative">
        <img
          alt={view.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          src={
            item.image ||
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ"
          }
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = isHomey ? "/A5.jpg" : "/A1.png";
          }}
        />
      </div>

      {/* เนื้อหาในการ์ด */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between min-w-0">
        <div className="min-w-0">
          <h2
            className={`text-lg sm:text-xl font-bold text-[#1e293b] ${titleHoverClass} transition-colors mb-3 leading-snug break-words [overflow-wrap:anywhere]`}
          >
            {view.title}
          </h2>

          {/* แถวไอคอนปฏิทิน + วันที่ และ ไอคอนโฟลเดอร์ + หมวดหมู่ */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 mb-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px] text-slate-400">
                calendar_today
              </span>
              <span>{view.date}</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px] text-slate-400">
                folder
              </span>
              <span>{categoryLabel}</span>
            </span>
          </div>

          {/* เนื้อหาข่าวเล็กน้อยแล้วต่อท้ายด้วย ... */}
          <p className="text-slate-700 text-sm sm:text-[15px] leading-[1.6] mb-6 break-words [overflow-wrap:anywhere]">
            {snippet}
          </p>
        </div>

        {/* ปุ่ม Read More กรอบสี่เหลี่ยมมุมมนด้านขวาล่าง */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onOpenNewsDetail) onOpenNewsDetail(item);
            }}
            className={`px-5 py-2 rounded-lg border border-neutral-300 bg-white text-neutral-800 text-sm font-medium transition-colors cursor-pointer ${buttonHoverClass}`}
          >
            {t("main.readMore")}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function NewsPage({ onOpenNewsDetail }) {
  const { t } = useTranslation();
  const [articles, setArticles] = useState(() => getSortedAllNews());
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [headerVisible, setHeaderVisible] = useState(false);

  const refreshArticles = useCallback(() => {
    setArticles(getSortedAllNews());
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setHeaderVisible(true), 60);
    window.addEventListener("the8thfloor_news_updated", refreshArticles);
    window.addEventListener("storage", refreshArticles);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("the8thfloor_news_updated", refreshArticles);
      window.removeEventListener("storage", refreshArticles);
    };
  }, [refreshArticles]);

  const filteredArticles = articles.filter((item) => {
    const isHomey = item.serviceType === "ABC Homey";
    if (selectedFilter === "homey") return isHomey;
    if (selectedFilter === "company") return !isHomey;
    return true;
  });

  return (
    <main className="relative overflow-hidden w-full pt-20 bg-[#FAFAFA] min-h-[calc(100vh-80px)]">
      <style>{`
        @keyframes floatNewsBg {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -20px, 0) scale(1.05); }
        }
        .animate-float-news-bg {
          animation: floatNewsBg 10s ease-in-out infinite;
        }
      `}</style>

      {/* แสงเรืองพื้นหลังแบบนุ่มนวล */}
      <div className="pointer-events-none absolute top-24 -right-24 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl animate-float-news-bg" />
      <div className="pointer-events-none absolute top-80 -left-24 w-80 h-80 rounded-full bg-sky-100/50 blur-3xl animate-float-news-bg" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-10 transition-all duration-700 ease-out ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              {t("news.pageTitle")}
            </h1>
          </div>

          {/* ตัวกรอง 2 หมวดหมู่ */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedFilter("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                selectedFilter === "all"
                  ? "bg-neutral-900 text-white shadow-xs scale-[1.02]"
                  : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              {t("news.filterAll", { count: articles.length })}
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter("homey")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                selectedFilter === "homey"
                  ? "bg-[#0ea5e9] text-white shadow-xs scale-[1.02]"
                  : "bg-white border border-neutral-200 text-neutral-700 hover:bg-sky-50"
              }`}
            >
              {t("news.filterHomey")}
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter("company")}
              style={
                selectedFilter === "company"
                  ? { backgroundColor: "#730f1b" }
                  : undefined
              }
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                selectedFilter === "company"
                  ? "text-white shadow-xs scale-[1.02]"
                  : "bg-white border border-neutral-200 text-neutral-700 hover:bg-rose-50"
              }`}
            >
              {t("news.filterCompany")}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {filteredArticles.map((item, idx) => (
            <AnimatedNewsCard
              key={item.id || idx}
              item={item}
              index={idx}
              onOpenNewsDetail={onOpenNewsDetail}
            />
          ))}
        </div>
      </div>
    </main>
  );
}