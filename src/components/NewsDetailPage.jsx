import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";

const fallbackArticles = [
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
    content:
      "เชิดชูเกียรติผลงานเทคโนโลยีอัจฉริยะที่ช่วยยกระดับการบริหารโครงสร้างพื้นฐานสาธารณะและสิ่งแวดล้อม ครอบคลุมทั้งระบบบริหารจัดการน้ำประปาชุมชน ระบบตรวจวัดและควบคุมระยะไกล และโซลูชันเพื่อความยั่งยืน\n\nทีมงาน The 8th Floor Co., Ltd. ยังคงมุ่งมั่นพัฒนาเทคโนโลยีที่ใช้งานได้จริงในพื้นที่จริง เพื่อให้ชุมชนและองค์กรเติบโตไปพร้อมกับระบบดิจิทัลที่เชื่อถือได้",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuANOTgpMjImVuhAhdASDkhvTPqdTcrq3Rpm0r2tNJlu1WgvzFr6LXILuo6uT4uYxwFkTyaGHjEDwzCwUdPeVdb3gZFC17eMk52QDcQ-sdanm0l0VUPe3aeE5FS9V71Tday6veWj6VQUrdwngo7gFtB_B_L_4zM0_wXj1UpWw5irknUbHaKKPN7Clb5kbyi83e-w-w1GLpb-RjQ0u7yGYe25Jh-qpzTnI-SscOeGbgI",
  },
];

function getAllPublishedArticles() {
  let published = [];
  try {
    const stored = localStorage.getItem("the8thfloor_news");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        published = parsed.filter((item) => item.status === "published");
      }
    }
  } catch (err) {
    console.error("Failed to read published news:", err);
  }
  return [...published, ...fallbackArticles].sort(
    (a, b) => (b.timestampMs || b.id || 0) - (a.timestampMs || a.id || 0)
  );
}

// สร้างข้อมูลสำหรับ "แสดงผล" ตามภาษา (ไม่แก้ item ต้นฉบับ)
function localizeArticle(item, t, lang) {
  if (!item) return item;
  const isDefault = String(item.id || "").startsWith("default-");

  if (isDefault) {
    const k = `main.news.${item.id}`;
    const p1 = t(`${k}.content`, "");
    const p2 = t(`${k}.content2`, "");
    return {
      ...item,
      title: t(`${k}.title`, item.title),
      date: t(`${k}.date`, item.date),
      category: t(`${k}.category`, item.category),
      author: t("news.defaultAuthor", item.author),
      content: p1 && p2 ? `${p1}\n\n${p2}` : p1 || item.content,
      tags: [0, 1, 2].map((i) => t(`${k}.tags.${i}`, item.tags?.[i] || "")).filter(Boolean),
    };
  }

  if (lang === "en") {
    return {
      ...item,
      title: item.title_en || item.title,
      content: item.content_en || item.content,
      category: item.category_en || item.category,
      blocks: Array.isArray(item.blocks)
        ? item.blocks.map((b) => ({
            ...b,
            text: b.text_en || b.text,
            caption: b.caption_en || b.caption,
          }))
        : item.blocks,
    };
  }

  return item;
}

function getContentBlocks(article) {
  if (Array.isArray(article?.blocks) && article.blocks.length > 0) {
    return article.blocks;
  }

  const raw = (article?.content || "").trim();
  if (!raw) return [];

  return raw.split(/\n\s*\n/).map((chunk, idx) => {
    const trimmed = chunk.trim();
    const isSubheading = /^\d+\.\s+.+/.test(trimmed) && !trimmed.includes("\n");
    return {
      id: `para-${idx}`,
      type: isSubheading ? "heading" : "paragraph",
      text: trimmed,
    };
  });
}

export default function NewsDetailPage({
  article,
  onBack,
  onSelectArticle,
  onNavigate,
}) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === "en" ? "en" : "th";

  const allArticles = useMemo(() => getAllPublishedArticles(), [article]);

  const rawCurrent = useMemo(() => {
    if (article) return article;
    return allArticles[0] || fallbackArticles[0];
  }, [article, allArticles]);

  const currentArticle = useMemo(
    () => localizeArticle(rawCurrent, t, lang),
    [rawCurrent, t, lang]
  );

  const relatedArticles = useMemo(() => {
    return allArticles
      .filter((item) => item.id !== rawCurrent?.id)
      .slice(0, 3);
  }, [allArticles, rawCurrent]);

  const blocks = useMemo(
    () => getContentBlocks(currentArticle),
    [currentArticle]
  );

  return (
    <main
      className="w-full pt-24 pb-20 bg-white min-h-[calc(100vh-80px)]"
      style={{ fontFamily: "'Prompt', 'Inter', sans-serif" }}
    >
      <div className="max-w-[820px] mx-auto px-4 sm:px-6">
        {/* ปุ่มย้อนกลับ */}
        <div className="mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-[#730f1b] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_back
            </span>
            <span>{t("news.back")}</span>
          </button>
        </div>

        <article>
          <h1 className="text-2xl sm:text-[38px] font-extrabold text-[#1e293b] leading-[1.25] tracking-tight mb-3">
            {currentArticle?.title}
          </h1>

          <div className="text-xs sm:text-sm font-medium text-[#0284c7] mb-7">
            {t("news.by")}{" "}
            {currentArticle?.author || t("news.defaultAuthor")} /{" "}
            {currentArticle?.date}
          </div>

          {currentArticle?.image && (
            <div className="mb-10 rounded-xl overflow-hidden shadow-lg border border-neutral-200/80 bg-neutral-50">
              <img
                src={currentArticle.image}
                alt={currentArticle.title}
                className="w-full max-h-[480px] object-cover"
              />
            </div>
          )}

          <div className="space-y-6 text-base sm:text-[17px] text-[#1e293b] leading-[1.85]">
            {blocks.map((block, idx) => {
              if (block.type === "heading") {
                return (
                  <h2
                    key={block.id || idx}
                    className="text-xl sm:text-2xl font-extrabold text-[#0f172a] pt-4 leading-snug"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "image" && block.imageUrl) {
                return (
                  <figure
                    key={block.id || idx}
                    className="my-8 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 shadow-sm"
                  >
                    <img
                      src={block.imageUrl}
                      alt={block.caption || currentArticle?.title}
                      className="w-full max-h-[520px] object-contain mx-auto"
                    />
                    {block.caption && (
                      <figcaption className="px-4 py-2.5 text-center text-xs sm:text-sm text-neutral-500 border-t border-neutral-200/70">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return (
                <p key={block.id || idx} className="whitespace-pre-line">
                  {block.text}
                </p>
              );
            })}

            {currentArticle?.extraImage && (
              <div className="pt-2">
                <img
                  src={currentArticle.extraImage}
                  alt={t("news.extraImageAlt", { title: currentArticle.title })}
                  className="w-full max-h-[520px] object-contain rounded-xl border border-neutral-200 bg-neutral-50 shadow-sm"
                />
              </div>
            )}
          </div>

          <div className="mt-12 pt-6 border-t border-neutral-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(currentArticle?.tags?.length
                ? currentArticle.tags
                : ["The 8th Floor", "ABC Homey"]
              ).map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600 text-[11px] sm:text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                if (onNavigate) onNavigate(e, "#contact", "contact");
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#730f1b] hover:bg-[#8e1b24] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>{t("news.contactAbout")}</span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </a>
          </div>
        </article>
      </div>

      {/* ข่าวสารอื่นๆ ที่น่าสนใจ */}
      {relatedArticles.length > 0 && (
        <section className="max-w-[1040px] mx-auto px-4 sm:px-6 mt-16 pt-12 border-t border-neutral-200/80 space-y-5">
          <h2 className="text-lg sm:text-2xl font-bold text-neutral-900">
            {t("news.related")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((rawRel) => {
              const rel = localizeArticle(rawRel, t, lang);
              const relIsHomey = rawRel.serviceType === "ABC Homey";
              const relBadge = relIsHomey ? "bg-[#0ea5e9]" : "bg-[#730f1b]";
              const relLabel = relIsHomey
                ? "ABC Homey"
                : t("main.news.catCorp");

              return (
                <article
                  key={rawRel.id}
                  onClick={() => {
                    if (onSelectArticle) onSelectArticle(rawRel);
                  }}
                  className="bg-white rounded-xl overflow-hidden border border-neutral-200 shadow-2xs hover:shadow-md transition-shadow group flex flex-col cursor-pointer"
                >
                  <div className="h-36 sm:h-40 overflow-hidden bg-neutral-200 relative">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      className={`absolute top-2.5 left-2.5 ${relBadge} text-white text-[10px] font-semibold px-2 py-0.5 rounded`}
                    >
                      {relLabel}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col flex-grow justify-between">
                    <div>
                      <div className="text-[11px] text-neutral-400 mb-1">
                        {rel.date}
                      </div>
                      <h3 className="text-sm font-bold text-neutral-900 group-hover:text-[#730f1b] transition-colors line-clamp-2 leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                    <div className="mt-3 pt-2 border-t border-neutral-100 text-xs font-semibold text-[#730f1b] flex items-center">
                      <span>{t("main.readMore")}</span>
                      <span className="material-symbols-outlined text-[15px] ml-0.5">
                        chevron_right
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}