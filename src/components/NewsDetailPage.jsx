import React, { useMemo, useState, useEffect } from "react";

const fallbackArticles = [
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

function getAllPublishedArticles() {
  let published = [];
  let remainingDefaults = fallbackArticles;
  try {
    const stored = localStorage.getItem("the8thfloor_news");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        const storedIds = new Set(parsed.map((item) => String(item.id)));
        published = parsed.filter((item) => item.status === "published" && !["default-1", "default-2", "default-3"].includes(String(item.id)));
        remainingDefaults = fallbackArticles.filter(
          (d) => !storedIds.has(String(d.id))
        );
      }
    }
  } catch (err) {
    console.error("Failed to read published news:", err);
  }
  return [...published, ...remainingDefaults].sort(
    (a, b) => (b.timestampMs || b.id || 0) - (a.timestampMs || a.id || 0)
  );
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
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    const onUpdated = () => setRefreshTick((n) => n + 1);
    window.addEventListener("the8thfloor_news_updated", onUpdated);
    window.addEventListener("storage", onUpdated);
    return () => {
      window.removeEventListener("the8thfloor_news_updated", onUpdated);
      window.removeEventListener("storage", onUpdated);
    };
  }, []);

  const allArticles = useMemo(
    () => getAllPublishedArticles(),
    [article, refreshTick]
  );

  const currentArticle = useMemo(() => {
    if (article) {
      return allArticles.find((a) => a.id === article.id) || article;
    }
    return allArticles[0] || fallbackArticles[0];
  }, [article, allArticles]);

  const relatedArticles = useMemo(() => {
    return allArticles
      .filter((item) => item.id !== currentArticle?.id)
      .slice(0, 3);
  }, [allArticles, currentArticle]);

  const blocks = useMemo(
    () => getContentBlocks(currentArticle),
    [currentArticle]
  );

  const firstImageBlock = useMemo(
    () => blocks.find((b) => b.type === "image" && b.imageUrl) || null,
    [blocks]
  );

  const coverImage = firstImageBlock?.imageUrl || currentArticle?.image || "";
  const coverCaption = firstImageBlock?.caption?.trim() || "";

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
            <span>ย้อนกลับ</span>
          </button>
        </div>

        <article>
          <h1 className="text-2xl sm:text-[38px] font-extrabold text-[#1e293b] leading-[1.25] tracking-tight mb-3">
            {currentArticle?.title}
          </h1>

          <div className="text-xs sm:text-sm font-medium text-[#0284c7] mb-7">
            {"By"}{" "}
            {currentArticle?.author || "ศิริพร วัฒนากุล"} /{" "}
            {currentArticle?.date}
          </div>

          {coverImage && (
            <figure className="mb-10 rounded-xl overflow-hidden shadow-lg border border-neutral-200/80 bg-neutral-50">
              <img
                src={coverImage}
                alt={coverCaption || currentArticle.title}
                className="w-full max-h-[480px] object-cover"
              />
              {coverCaption && (
                <figcaption className="px-4 py-2.5 text-center text-xs sm:text-sm text-neutral-500 bg-white border-t border-neutral-200/70">
                  {coverCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="space-y-6 text-base sm:text-[17px] text-[#1e293b] leading-[1.85]">
            {blocks.map((block, idx) => {
              // ข้ามรูปภาพแรกหากถูกใช้แสดงเป็นภาพปกด้านบนแล้ว เพื่อไม่ให้ซ้ำ
              const firstImageIdx = blocks.findIndex(
                (b) => b.type === "image" && b.imageUrl
              );
              if (
                block.type === "image" &&
                idx === firstImageIdx &&
                block.imageUrl === coverImage
              ) {
                return null;
              }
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
                  alt={`ภาพประกอบ - ${currentArticle.title}`}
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
              <span>ติดต่อสอบถามเรื่องนี้</span>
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
            ข่าวสารอื่นๆ ที่น่าสนใจ
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((rawRel) => {
              const rel = rawRel;
              const relIsHomey = rawRel.serviceType === "ABC Homey";
              const relBadge = relIsHomey ? "bg-[#0ea5e9]" : "bg-[#730f1b]";
              const relLabel = relIsHomey
                ? "ABC Homey"
                : "ข่าวของบริษัท";

              const relFirstImg = Array.isArray(rawRel.blocks)
                ? rawRel.blocks.find((b) => b.type === "image" && b.imageUrl)
                : null;
              const relImage = relFirstImg?.imageUrl || rel.image;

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
                      src={relImage}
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
                      <span>อ่านเพิ่มเติม</span>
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