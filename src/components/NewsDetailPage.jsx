import React, { useMemo } from "react";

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
    summary:
      "เดินหน้าผลักดันโซลูชันด้านการประหยัดพลังงานและการนำเทคโนโลยีอัตโนมัติมาประยุกต์ใช้ในอุตสาหกรรมไทย",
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
      "อัปเกรดระบบ AI OCR สแกนตัวเลขมิเตอร์น้ำพร้อมประมวลผลอัตโนมัติ ใช้งานได้แม้อยู่ในที่แสงน้อย",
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
      "เชิดชูเกียรติผลงานเทคโนโลยีอัจฉริยะที่ช่วยยกระดับการบริหารโครงสร้างพื้นฐานสาธารณะและสิ่งแวดล้อม",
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

export default function NewsDetailPage({
  article,
  onBack,
  onSelectArticle,
  onNavigate,
}) {
  const allArticles = useMemo(() => getAllPublishedArticles(), [article]);

  const currentArticle = useMemo(() => {
    if (article) return article;
    return allArticles[0] || fallbackArticles[0];
  }, [article, allArticles]);

  const relatedArticles = useMemo(() => {
    return allArticles
      .filter((item) => item.id !== currentArticle?.id)
      .slice(0, 3);
  }, [allArticles, currentArticle]);

  const isHomey = currentArticle?.serviceType === "ABC Homey";
  const badgeClass = isHomey ? "bg-[#0ea5e9]" : "bg-[#8e1b24]";
  const badgeLabel = isHomey ? "ABC Homey" : "ข่าวของบริษัท";

  return (
    <main className="w-full pt-20 bg-[#FAFAFA] min-h-[calc(100vh-80px)]">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-7 sm:py-10">
        <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-800 text-xs sm:text-sm font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_back
            </span>
            <span>ย้อนกลับ</span>
          </button>

          <span className="text-[11px] sm:text-xs text-neutral-400">
            {badgeLabel} · {currentArticle?.date}
          </span>
        </div>

        <article className="bg-white rounded-2xl border border-neutral-200/90 shadow-sm overflow-hidden">
          {currentArticle?.image && (
            <div className="w-full h-52 sm:h-80 lg:h-[420px] bg-neutral-200 overflow-hidden relative">
              <img
                src={currentArticle.image}
                alt={currentArticle.title}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute top-3.5 left-3.5 sm:top-5 sm:left-5 ${badgeClass} text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm`}
              >
                {badgeLabel}
              </span>
            </div>
          )}

          <div className="p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6">
            <div className="space-y-2.5 border-b border-neutral-100 pb-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                <span className="font-semibold text-[#8e1b24]">
                  {currentArticle?.date}
                </span>
                <span>•</span>
                <span>
                  ผู้เขียน: {currentArticle?.author || "ศิริพร วัฒนากุล"}
                </span>
              </div>

              <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 leading-snug tracking-tight">
                {currentArticle?.title}
              </h1>
            </div>

            {currentArticle?.summary && (
              <p className="text-sm sm:text-lg font-semibold text-neutral-800 leading-relaxed bg-neutral-50 border-l-4 border-[#800020] p-3.5 sm:p-4 rounded-r-xl">
                {currentArticle.summary}
              </p>
            )}

            <div className="text-xs sm:text-base text-neutral-700 leading-relaxed sm:leading-loose whitespace-pre-line space-y-4">
              {currentArticle?.content || currentArticle?.summary}
            </div>

            {currentArticle?.extraImage && (
              <div className="pt-2">
                <img
                  src={currentArticle.extraImage}
                  alt={`ภาพประกอบ - ${currentArticle.title}`}
                  className="w-full max-h-[420px] object-contain rounded-xl border border-neutral-200 bg-neutral-50"
                />
              </div>
            )}

            <div className="pt-5 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {(currentArticle?.tags || ["The 8th Floor", "ABC Homey"]).map(
                  (tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600 text-[11px] sm:text-xs font-medium"
                    >
                      #{tag}
                    </span>
                  )
                )}
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  if (onNavigate) onNavigate(e, "#contact", "contact");
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#800020] hover:bg-[#8e1b24] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>ติดต่อสอบถามเรื่องนี้</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="mt-10 sm:mt-12 space-y-4 sm:space-y-5">
            <h2 className="text-lg sm:text-2xl font-bold text-neutral-900">
              ข่าวสารอื่นๆ ที่น่าสนใจ
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {relatedArticles.map((rel) => {
                const relIsHomey = rel.serviceType === "ABC Homey";
                const relBadge = relIsHomey ? "bg-[#0ea5e9]" : "bg-[#8e1b24]";
                const relLabel = relIsHomey ? "ABC Homey" : "ข่าวของบริษัท";

                return (
                  <article
                    key={rel.id}
                    onClick={() => {
                      if (onSelectArticle) onSelectArticle(rel);
                    }}
                    className="bg-white rounded-xl overflow-hidden border border-neutral-200 shadow-2xs hover:shadow-md transition-shadow group flex flex-col cursor-pointer"
                  >
                    <div className="h-32 sm:h-40 overflow-hidden bg-neutral-200 relative">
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
                    <div className="p-3.5 sm:p-4 flex flex-col flex-grow justify-between">
                      <div>
                        <div className="text-[10px] sm:text-xs text-neutral-400 mb-1">
                          {rel.date}
                        </div>
                        <h3 className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-[#8e1b24] transition-colors line-clamp-2 leading-snug">
                          {rel.title}
                        </h3>
                      </div>
                      <div className="mt-3 pt-2 border-t border-neutral-100 text-[11px] font-semibold text-[#8e1b24] flex items-center">
                        <span>Read More</span>
                        <span className="material-symbols-outlined text-[14px] ml-0.5">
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
      </div>
    </main>
  );
}