import React, { useState, useEffect, useCallback, useRef } from "react";
import PageHero from "./PageHero";

const defaultNewsData = [
  {
    id: "numdib-abc-homey-2569",
    date: "15 ธ.ค. 2569",
    timestampMs: new Date("2026-12-15T10:00:00").getTime(),
    category: "ข่าวของ ABC Homey",
    serviceType: "ABC Homey",
    badgeColor: "bg-[#0ea5e9]",
    author: "องค์การบริหารส่วนตำบลน้ำดิบ",
    tags: [
      "ABC Homey",
      "อบต.น้ำดิบ",
      "มหาวิทยาลัยเชียงใหม่",
      "ระบบประปา",
      "AI OCR",
    ],
    title:
      "อบต.น้ำดิบ ร่วมกับ คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ พัฒนาระบบจัดเก็บค่าน้ำประปาด้วย ABC Homey",
    content:
      "อบต.น้ำดิบ ร่วมกับ คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ จัดประชุมซักซ้อมความเข้าใจในการจัดทำบันทึกข้อตกลงความร่วมมือทางวิชาการ เพื่อพัฒนาการบริหารจัดการระบบจัดเก็บค่าน้ำประปาของหมู่บ้านในตำบลน้ำดิบ โดยนำแอปพลิเคชัน ABC Homey มาใช้เพื่อเพิ่มความทันสมัย สะดวก และรวดเร็วในการบริหารจัดการ",
    image: `${import.meta.env.BASE_URL}Q2.webp`,
    blocks: [
      {
        type: "paragraph",
        text:
          "วันที่ 15 ธันวาคม พ.ศ. 2569 องค์การบริหารส่วนตำบลน้ำดิบ ร่วมกับ คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ จัดประชุมซักซ้อมความเข้าใจในการจัดทำบันทึกข้อตกลงความร่วมมือทางวิชาการ เพื่อพัฒนาการบริหารจัดการระบบจัดเก็บค่าน้ำประปาของหมู่บ้านในตำบลน้ำดิบ",
      },
      {
        type: "image",
        imageUrl: `${import.meta.env.BASE_URL}Q2.webp`,
        caption:
          "การประชุมสภาองค์การบริหารส่วนตำบลน้ำดิบ เพื่อหารือแนวทางความร่วมมือในการพัฒนาระบบบริหารจัดการน้ำประปา",
      },
      {
        type: "paragraph",
        text:
          "ความร่วมมือดังกล่าวมีเป้าหมายในการนำแอปพลิเคชัน ABC Homey โดย บริษัท ดิเอทฟลอร์ จำกัด ซึ่งเป็น Spin-off จากคณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ มาใช้ในการบริหารจัดการระบบจัดเก็บค่าน้ำประปาของหมู่บ้านในตำบลน้ำดิบ",
      },
      {
        type: "image",
        imageUrl: `${import.meta.env.BASE_URL}Q3.webp`,
        caption:
          "ตัวแทนหน่วยงานร่วมรับมอบอุปกรณ์สำหรับการดำเนินงานด้านระบบจัดเก็บค่าน้ำประปา",
      },
      {
        type: "paragraph",
        text:
          "ระบบ ABC Homey จะช่วยยกระดับการทำงานให้มีความทันสมัย สะดวก และรวดเร็วมากขึ้น พร้อมสนับสนุนการบูรณาการข้อมูลร่วมกับการบริหารจัดการระบบประปาขนาดใหญ่ขององค์การบริหารส่วนตำบลน้ำดิบ",
      },
      {
        type: "image",
        imageUrl: `${import.meta.env.BASE_URL}Q4.webp`,
        caption:
          "พื้นที่ระบบประปาขององค์การบริหารส่วนตำบลน้ำดิบ จังหวัดลำพูน",
      },
      {
        type: "image",
        imageUrl: `${import.meta.env.BASE_URL}Q5.webp`,
        caption:
          "การลงพื้นที่สำรวจระบบประปา เพื่อเตรียมความพร้อมสำหรับการพัฒนาระบบบริหารจัดการ",
      },
      {
        type: "paragraph",
        text:
          "การประชุมจัดขึ้นในวาระการประชุมสภาองค์การบริหารส่วนตำบลน้ำดิบ สมัยวิสามัญ ที่ 3/2569 ครั้งที่ 2 ณ ห้องประชุมน้ำฮ่อง อบต.น้ำดิบ อำเภอป่าซาง จังหวัดลำพูน",
      },
      {
        type: "paragraph",
        text:
          "การประยุกต์ใช้ ABC Homey ในครั้งนี้เป็นอีกหนึ่งแนวทางในการนำเทคโนโลยีดิจิทัลและ AI มาช่วยเพิ่มประสิทธิภาพการบริหารจัดการระบบน้ำประปาชุมชน ตั้งแต่การจดมิเตอร์ การจัดเก็บข้อมูล ไปจนถึงการจัดทำข้อมูลสำหรับการเรียกเก็บค่าน้ำอย่างเป็นระบบ",
      },
    ],
  },
];

function getSortedAllNews() {
  try {
    const stored = localStorage.getItem("the8thfloor_news");
    if (stored) {
      const parsed = JSON.parse(stored);
      const published = Array.isArray(parsed)
        ? parsed.filter((item) => item.status === "published" && !["default-1", "default-2", "default-3"].includes(String(item.id)))
        : [];
      if (published.length > 0) {
        return [...published, ...defaultNewsData.filter((d) => !published.some((item) => String(item.id) === String(d.id)))].sort(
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

  const view = item;

  const isHomey = item.serviceType === "ABC Homey";
  const accentColor = isHomey ? "#0ea5e9" : "#730f1b";
  const categoryLabel =
    view.category ||
    (isHomey ? "ข่าวของ ABC Homey" : "ข่าวของบริษัท");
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

  const snippet = getNewsSnippet(view, 112);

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
            อ่านเพิ่มเติม
          </button>
        </div>
      </div>
    </article>
  );
}

export default function NewsPage({ onOpenNewsDetail }) {
  const [articles, setArticles] = useState(() => getSortedAllNews());
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);
  const filterDropdownRef = useRef(null);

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

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(e.target)
      ) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filterOptions = [
    {
      value: "all",
      label: `ทั้งหมด (${articles.length})`,
      dotColor: "#171717",
    },
    {
      value: "homey",
      label: "ข่าวของ ABC Homey",
      dotColor: "#0ea5e9",
    },
    {
      value: "company",
      label: "ข่าวของบริษัท",
      dotColor: "#730f1b",
    },
  ];

  const activeFilterOption =
    filterOptions.find((opt) => opt.value === selectedFilter) ||
    filterOptions[0];

  const filteredArticles = articles.filter((item) => {
    const isHomey = item.serviceType === "ABC Homey";
    if (selectedFilter === "homey") return isHomey;
    if (selectedFilter === "company") return !isHomey;
    return true;
  });

  return (
    <main className="relative overflow-hidden w-full bg-[#FAFAFA] min-h-[calc(100vh-80px)]">
      <PageHero
        badge="NEWS & UPDATES"
        title="ข่าวสารและบทความ"
        description="ติดตามข่าวสาร กิจกรรม การลงพื้นที่ และบทความที่เกี่ยวข้องกับ ABC Homey รวมถึงความเคลื่อนไหวด้านการพัฒนาเทคโนโลยีสำหรับการบริหารจัดการระบบประปาหมู่บ้าน"
      />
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
          className={`relative z-30 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-10 transition-all duration-700 ease-out ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              ข่าวสาร
            </h1>
          </div>

          {/* ตัวกรองหมวดหมู่แบบ Dropdown */}
          <div className="relative inline-block z-30" ref={filterDropdownRef}>
            <button
              type="button"
              onClick={() => setIsFilterOpen((prev) => !prev)}
              aria-expanded={isFilterOpen}
              aria-haspopup="listbox"
              className="min-w-[200px] h-10 px-4 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200 shadow-xs text-xs sm:text-sm font-semibold text-neutral-800 flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: activeFilterOption.dotColor }}
                />
                <span className="truncate">{activeFilterOption.label}</span>
              </span>
              <span
                className={`material-symbols-outlined text-[18px] text-neutral-500 transition-transform duration-200 ${
                  isFilterOpen ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>

            {isFilterOpen && (
              <div
                role="listbox"
                className="absolute left-0 md:left-auto md:right-0 mt-1.5 w-full min-w-[220px] bg-white rounded-xl shadow-lg border border-neutral-200 py-1.5 z-50"
              >
                {filterOptions.map((opt) => {
                  const isActive = selectedFilter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setSelectedFilter(opt.value);
                        setIsFilterOpen(false);
                      }}
                      className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-neutral-100 text-neutral-900 font-semibold"
                          : "text-neutral-700 hover:bg-neutral-50"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: opt.dotColor }}
                        />
                        <span className="truncate">{opt.label}</span>
                      </span>
                      {isActive && (
                        <span className="material-symbols-outlined text-[16px] text-neutral-900 shrink-0">
                          check
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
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
