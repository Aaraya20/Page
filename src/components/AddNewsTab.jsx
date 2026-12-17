import React, { useState } from "react";

const createBlockId = () =>
  `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

export default function AddNewsTab({
  adminUser = "Admin",
  onNewsPublished,
  onSaved,
}) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState(adminUser);
  const [serviceType, setServiceType] = useState("Corporate");
  const [blocks, setBlocks] = useState([
    { id: createBlockId(), type: "image", imageUrl: "", caption: "" },
    { id: createBlockId(), type: "paragraph", text: "" },
  ]);
  const [statusLabel, setStatusLabel] = useState("ฉบับร่าง");
  const [toastMessage, setToastMessage] = useState("");
  const [previewArticle, setPreviewArticle] = useState(null);

  const handleFileToDataUrl = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => callback(reader.result);
    reader.readAsDataURL(file);
  };

  const addBlock = (type) => {
    const id = createBlockId();
    if (type === "image") {
      setBlocks((prev) => [
        ...prev,
        { id, type: "image", imageUrl: "", caption: "" },
      ]);
    } else {
      setBlocks((prev) => [...prev, { id, type, text: "" }]);
    }
  };

  // เพิ่มชุด Template รูปภาพ + เนื้อหาข่าว ในคลิกเดียว
  const addImageAndContentTemplate = (withHeading = false) => {
    const newBlocks = [
      { id: createBlockId(), type: "image", imageUrl: "", caption: "" },
    ];
    if (withHeading) {
      newBlocks.push({ id: createBlockId(), type: "heading", text: "" });
    }
    newBlocks.push({ id: createBlockId(), type: "paragraph", text: "" });
    setBlocks((prev) => [...prev, ...newBlocks]);
  };

  const updateBlock = (id, field, value) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, [field]: value } : b))
    );
  };

  const removeBlock = (id) => {
    setBlocks((prev) => (prev.length > 1 ? prev.filter((b) => b.id !== id) : prev));
  };

  const moveBlock = (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= blocks.length) return;
    const copy = [...blocks];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    setBlocks(copy);
  };

  const formatThaiDate = (dateObj) => {
    const months = [
      "ม.ค.",
      "ก.พ.",
      "มี.ค.",
      "เม.ย.",
      "พ.ค.",
      "มิ.ย.",
      "ก.ค.",
      "ส.ค.",
      "ก.ย.",
      "ต.ค.",
      "พ.ย.",
      "ธ.ค.",
    ];
    const day = dateObj.getDate();
    const month = months[dateObj.getMonth()];
    const yearBE = dateObj.getFullYear() + 543;
    return `${day} ${month} ${yearBE}`;
  };

  const buildArticlePayload = (targetStatus) => {
    if (!title.trim()) {
      setToastMessage("กรุณากรอกชื่อข่าวสารก่อนดำเนินการ");
      setTimeout(() => setToastMessage(""), 3000);
      return null;
    }

    const validBlocks = blocks.filter((b) =>
      b.type === "image" ? b.imageUrl.trim() : b.text.trim()
    );

    if (validBlocks.length === 0) {
      setToastMessage("กรุณากรอกเนื้อหาข่าวอย่างน้อย 1 ส่วน");
      setTimeout(() => setToastMessage(""), 3000);
      return null;
    }

    const plainContent = validBlocks
      .filter((b) => b.type !== "image")
      .map((b) => b.text.trim())
      .join("\n\n");

    const firstImageBlock = validBlocks.find(
      (b) => b.type === "image" && b.imageUrl.trim()
    );

    const firstPara =
      validBlocks.find((b) => b.type === "paragraph" && b.text.trim()) ||
      validBlocks.find((b) => b.type !== "image" && b.text.trim());
    const firstLine =
      (firstPara?.text || "")
        .split(/\r?\n/)
        .map((line) => line.replace(/\s+/g, " ").trim())
        .find(Boolean) || "";
    const previewSnippet =
      firstLine.length > 112
        ? `${firstLine.slice(0, 112).trimEnd()}...`
        : firstLine
        ? `${firstLine}...`
        : "";

    const now = new Date();
    const isHomey = serviceType === "ABC Homey";

    return {
      id: `news-${now.getTime()}`,
      date: formatThaiDate(now),
      timestampMs: now.getTime(),
      status: targetStatus,
      category: isHomey ? "ข่าวของ ABC Homey" : "ข่าวของบริษัท",
      serviceType,
      badgeColor: isHomey ? "bg-[#0ea5e9]" : "bg-[#730f1b]",
      author: author.trim() || adminUser,
      tags: isHomey
        ? ["ABC Homey", "Smart Water"]
        : ["The 8th Floor", "ข่าวประชาสัมพันธ์"],
      title: title.trim(),
      content: plainContent,
      previewSnippet,
      blocks: validBlocks,
      image:
        firstImageBlock?.imageUrl.trim() ||
        (isHomey
          ? "https://lh3.googleusercontent.com/aida/ALJJyrCbnTpg9Fp9vea74GvNzq7iWySA0WIpCWWQf4-HahQCSjJhfDvGr-TIAJdDkWksmxlZqFvQJWq_jTYITXwOBRUHAYyEOVCHoRQGyXbvj8jyYbUT2r-p_4mMsjkHQsCTEuNA6UvkBvSj5ct_aDjRoozw6i0jWWIpcFFB24cjE73Nywv3c2gjNsNrt5SZEGy38N9yf5QnKcPcQtb4WFuqlKKlHP9wvuaeCxz1WupbkAiG"
          : "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ"),
    };
  };

  const handleOpenPreview = () => {
    const payload = buildArticlePayload("published");
    if (payload) setPreviewArticle(payload);
  };

  const handleSaveNews = (targetStatus) => {
    const newArticle = buildArticlePayload(targetStatus);
    if (!newArticle) return;
    delete newArticle.previewSnippet;

    try {
      const existingRaw = localStorage.getItem("the8thfloor_news");
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(
        "the8thfloor_news",
        JSON.stringify([newArticle, ...existing])
      );
      window.dispatchEvent(new Event("the8thfloor_news_updated"));
    } catch (err) {
      console.error("Failed to save news:", err);
    }

    if (targetStatus === "published") {
      setPreviewArticle(null);
      setStatusLabel("เผยแพร่แล้ว");
      setToastMessage("เผยแพร่ข่าวสารเรียบร้อยแล้ว");
      setTitle("");
      setBlocks([
        { id: createBlockId(), type: "image", imageUrl: "", caption: "" },
        { id: createBlockId(), type: "paragraph", text: "" },
      ]);
    } else {
      setStatusLabel("ฉบับร่าง");
      setToastMessage("บันทึกฉบับร่างเรียบร้อยแล้ว");
    }

    setTimeout(() => {
      setToastMessage("");
      if (targetStatus === "published") setStatusLabel("ฉบับร่าง");
    }, 3000);

    if (typeof onNewsPublished === "function") onNewsPublished(newArticle);
    if (typeof onSaved === "function") onSaved(newArticle);
  };

  const todayFormatted = formatThaiDate(new Date());
  const isHomey = serviceType === "ABC Homey";

  return (
    <div
      className="space-y-6 pb-16"
      style={{ fontFamily: "'Prompt', 'Inter', sans-serif" }}
    >
      {/* แถบหัวข้อและปุ่มบันทึก / เผยแพร่ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              เพิ่มข่าวสาร
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600 border border-neutral-200">
              {statusLabel}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-neutral-500">
            พิมพ์และจัดวางภาพตามหน้าบทความข่าวจริง กดเพิ่มชุด Template รูปภาพ + เนื้อหาข่าวได้ไม่จำกัด
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {toastMessage && (
            <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
              {toastMessage}
            </span>
          )}
          <button
            type="button"
            onClick={() => handleSaveNews("draft")}
            className="px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            บันทึกฉบับร่าง
          </button>
          <button
            type="button"
            onClick={handleOpenPreview}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px]">
              visibility
            </span>
            <span>ตรวจสอบตัวอย่างและเผยแพร่</span>
          </button>
        </div>
      </div>

      {/* พื้นที่จำลองหน้าข่าวจริง (ซ้าย) + แถบปุ่มเพิ่ม Template (ขวา) */}
      <div className="max-w-[1080px] mx-auto flex flex-col lg:flex-row items-start gap-6">
        <div className="w-full lg:flex-1 max-w-[820px] bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 sm:p-10 space-y-6">
        {/* แถบเลือกหมวดหมู่ข่าวด้านบนบทความ */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500">
              หมวดหมู่ข่าว:
            </span>
            <button
              type="button"
              onClick={() => setServiceType("Corporate")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                !isHomey
                  ? "bg-[#730f1b] text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              ข่าวของบริษัท
            </button>
            <button
              type="button"
              onClick={() => setServiceType("ABC Homey")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                isHomey
                  ? "bg-[#0ea5e9] text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              ข่าวของ ABC Homey
            </button>
          </div>

          <span className="text-[11px] text-neutral-400">
            ตัวอย่างหน้าอ่านข่าวจริง ({title.length}/150 ตัวอักษร)
          </span>
        </div>

        {/* หัวข้อข่าว (สไตล์เดียวกับ h1 หน้าข่าวจริง) */}
        <div>
          <textarea
            rows={2}
            maxLength={150}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="พิมพ์หัวข้อข่าวที่นี่..."
            className="w-full resize-none bg-transparent text-2xl sm:text-[34px] font-extrabold text-[#1e293b] leading-[1.25] tracking-tight placeholder:text-neutral-300 border-b border-transparent hover:border-neutral-200 focus:border-[#2563eb] focus:outline-none pb-1 transition-colors"
          />
        </div>

        {/* ผู้เขียน / วันที่ (สไตล์เดียวกับ By ... / วันที่ หน้าข่าวจริง) */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0284c7]">
          <span>By</span>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="ชื่อผู้เขียน"
            className="bg-sky-50/70 hover:bg-sky-50 focus:bg-white border border-transparent focus:border-[#0284c7] rounded-md px-2 py-0.5 text-xs sm:text-sm font-medium text-[#0284c7] focus:outline-none min-w-[160px]"
          />
          <span>/ {todayFormatted}</span>
        </div>

        {/* คำแนะนำสั้นๆ เรื่องหน้าปกอัตโนมัติ */}
        <div className="rounded-xl bg-sky-50/70 border border-sky-200/80 px-4 py-2.5 text-xs text-sky-900 flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-sky-600 shrink-0">
            info
          </span>
          <span>
            <strong>หน้าปกการ์ดข่าวอัตโนมัติ:</strong> ระบบจะดึง <strong>รูปภาพแรก</strong> และ <strong>เนื้อหาบรรทัดแรก</strong> ในบทความไปแสดงบนหน้าปกการ์ดข่าวให้อัตโนมัติ
          </span>
        </div>

        {/* ส่วนเนื้อหาข่าว (แต่ละบล็อกแสดงหน้าตาเหมือนหน้าข่าวจริง) */}
        <div className="space-y-6 pt-2 text-base sm:text-[17px] text-[#1e293b] leading-[1.85]">
          {blocks.map((block, idx) => {
            const firstImageIdx = blocks.findIndex((b) => b.type === "image");
            const firstParagraphIdx = blocks.findIndex(
              (b) => b.type === "paragraph"
            );
            const isCoverImageBlock =
              block.type === "image" && idx === firstImageIdx;
            const isFirstParagraphBlock =
              block.type === "paragraph" && idx === firstParagraphIdx;

            return (
            <div
              key={block.id}
              className="group relative rounded-xl border border-transparent hover:border-neutral-200 focus-within:border-blue-200 p-2 -mx-2 transition-colors"
            >
              {/* แถบควบคุมบล็อก (เลื่อนขึ้น/ลง/ลบ) */}
              <div className="flex items-center justify-between mb-1.5 opacity-80 group-hover:opacity-100">
                <span className="text-[11px] font-semibold text-neutral-400">
                  ส่วนที่ {idx + 1}:{" "}
                  {isCoverImageBlock
                    ? "รูปภาพแรก (ใช้เป็นภาพปกหน้าข่าวอัตโนมัติ)"
                    : isFirstParagraphBlock
                    ? "เนื้อหาข่าวแรก (บรรทัดแรกแสดงบนการ์ดข่าวอัตโนมัติ)"
                    : block.type === "heading"
                    ? "หัวข้อย่อย"
                    : block.type === "image"
                    ? "รูปภาพประกอบ"
                    : "เนื้อหาข่าว"}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveBlock(idx, -1)}
                    disabled={idx === 0}
                    className="p-1 rounded hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 disabled:opacity-30 cursor-pointer"
                    title="เลื่อนขึ้น"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_upward
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => moveBlock(idx, 1)}
                    disabled={idx === blocks.length - 1}
                    className="p-1 rounded hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 disabled:opacity-30 cursor-pointer"
                    title="เลื่อนลง"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_downward
                    </span>
                  </button>
                  {blocks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBlock(block.id)}
                      className="p-1 rounded hover:bg-red-50 text-red-500 hover:text-red-700 cursor-pointer"
                      title="ลบส่วนนี้"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        delete
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {block.type === "image" ? (
                <div className="rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 shadow-sm">
                  {block.imageUrl ? (
                    <div className="relative">
                      <img
                        src={block.imageUrl}
                        alt={block.caption || "รูปภาพประกอบข่าว"}
                        className="w-full max-h-[480px] object-contain mx-auto bg-neutral-50"
                      />
                      <div className="absolute top-2.5 right-2.5 flex gap-1.5">
                        <label className="px-2.5 py-1 rounded-lg bg-white/95 hover:bg-white text-neutral-800 text-xs font-semibold shadow-sm border border-neutral-200 cursor-pointer">
                          เปลี่ยนรูป
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileToDataUrl(e.target.files?.[0], (url) =>
                                updateBlock(block.id, "imageUrl", url)
                              )
                            }
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => updateBlock(block.id, "imageUrl", "")}
                          className="px-2.5 py-1 rounded-lg bg-white/95 hover:bg-red-50 text-red-600 text-xs font-semibold shadow-sm border border-neutral-200 cursor-pointer"
                        >
                          ล้างรูป
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 text-center space-y-3">
                      <span className="material-symbols-outlined text-[32px] text-neutral-400 block">
                        image
                      </span>
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 max-w-md mx-auto">
                        <input
                          type="text"
                          value={block.imageUrl}
                          onChange={(e) =>
                            updateBlock(block.id, "imageUrl", e.target.value)
                          }
                          placeholder="วางลิงก์รูปภาพ หรืออัปโหลด..."
                          className="w-full sm:flex-1 px-3 py-2 rounded-lg border border-neutral-300 bg-white text-xs sm:text-sm focus:outline-none focus:border-[#2563eb]"
                        />
                        <label className="w-full sm:w-auto px-3.5 py-2 rounded-lg bg-white border border-neutral-300 hover:bg-neutral-100 text-xs sm:text-sm font-semibold text-neutral-700 cursor-pointer shrink-0">
                          เลือกรูป
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileToDataUrl(e.target.files?.[0], (url) =>
                                updateBlock(block.id, "imageUrl", url)
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  <input
                    type="text"
                    value={block.caption}
                    onChange={(e) =>
                      updateBlock(block.id, "caption", e.target.value)
                    }
                    placeholder="คำอธิบายใต้ภาพ (ไม่บังคับ)"
                    className="w-full px-4 py-2.5 text-center text-xs sm:text-sm text-neutral-600 bg-white border-t border-neutral-200/70 focus:outline-none focus:bg-neutral-50"
                  />
                </div>
              ) : block.type === "heading" ? (
                <input
                  type="text"
                  value={block.text}
                  onChange={(e) => updateBlock(block.id, "text", e.target.value)}
                  placeholder="พิมพ์หัวข้อย่อย..."
                  className="w-full bg-transparent text-xl sm:text-2xl font-extrabold text-[#0f172a] leading-snug placeholder:text-neutral-300 focus:outline-none"
                />
              ) : (
                <textarea
                  rows={4}
                  value={block.text}
                  onChange={(e) => updateBlock(block.id, "text", e.target.value)}
                  placeholder="พิมพ์เนื้อหาข่าวที่นี่... (สามารถกดเพิ่ม Template รูป + เนื้อหาด้านล่างต่อได้เรื่อยๆ)"
                  className="w-full bg-transparent text-base sm:text-[17px] text-[#1e293b] leading-[1.85] placeholder:text-neutral-300 focus:outline-none resize-y"
                />
              )}
            </div>
            );
          })}
        </div>

        </div>

        {/* แถบปุ่มกดเพิ่ม Template ฝั่งด้านขวา */}
        <aside className="w-full lg:w-[230px] shrink-0 lg:sticky lg:top-6 bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 space-y-2.5">
          <div className="text-xs font-semibold text-neutral-500 pb-1 border-b border-neutral-100">
            เพิ่ม Template ลงในบทความ
          </div>
          <div className="flex flex-wrap lg:flex-col gap-2">
            <button
              type="button"
              onClick={() => addImageAndContentTemplate(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2563eb] text-xs sm:text-sm font-semibold transition-colors cursor-pointer lg:w-full"
            >
              <span className="material-symbols-outlined text-[18px]">
                auto_awesome_mosaic
              </span>
              + รูป + หัวข้อ + เนื้อหา
            </button>

            <button
              type="button"
              onClick={() => addBlock("image")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs sm:text-sm font-semibold text-neutral-800 transition-colors cursor-pointer lg:w-full"
            >
              <span className="material-symbols-outlined text-[17px]">
                add_photo_alternate
              </span>
              + รูปภาพ
            </button>

            <button
              type="button"
              onClick={() => addBlock("heading")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs sm:text-sm font-semibold text-neutral-800 transition-colors cursor-pointer lg:w-full"
            >
              <span className="material-symbols-outlined text-[17px]">
                title
              </span>
              + หัวข้อย่อย
            </button>

            <button
              type="button"
              onClick={() => addBlock("paragraph")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs sm:text-sm font-semibold text-neutral-800 transition-colors cursor-pointer lg:w-full"
            >
              <span className="material-symbols-outlined text-[17px]">
                notes
              </span>
              + ย่อหน้าเนื้อหา
            </button>
          </div>
        </aside>
      </div>

      {/* Modal แสดงตัวอย่างการ์ดข่าวและรายละเอียดข่าวก่อนกดยืนยันเผยแพร่ */}
      {previewArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPreviewArticle(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-neutral-200 w-full max-w-[920px] max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ส่วนหัว Modal */}
            <div className="px-5 sm:px-7 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-neutral-900">
                  ตัวอย่างรายละเอียดข่าวก่อนเผยแพร่
                </h2>
                <p className="text-xs text-neutral-500">
                  ตรวจสอบหน้าตาการ์ดข่าวและหน้ารายละเอียดบทความให้เรียบร้อยก่อนกดยืนยันเผยแพร่
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewArticle(null)}
                className="p-1.5 rounded-lg hover:bg-neutral-200/70 text-neutral-500 hover:text-neutral-900 cursor-pointer"
                title="ปิดหน้าต่างตัวอย่าง"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>

            {/* เนื้อหาตัวอย่าง (เลื่อนดูได้) */}
            <div className="p-5 sm:p-8 overflow-y-auto space-y-8 bg-[#FAFAFA]">
              {/* 1. ตัวอย่างการ์ดหน้าข่าวสาร */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  1. ตัวอย่างการแสดงผลบนหน้าปกการ์ดข่าว (รูปแรก + เนื้อหาบรรทัดแรก)
                </div>
                {(() => {
                  const firstImgCaption =
                    previewArticle.blocks
                      .find((b) => b.type === "image" && b.imageUrl)
                      ?.caption?.trim() || "";
                  return (
                    <div className="max-w-[380px] bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm">
                      <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                        <img
                          src={previewArticle.image}
                          alt={firstImgCaption || previewArticle.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {firstImgCaption && (
                        <div className="px-4 py-1.5 text-center text-xs text-neutral-500 bg-neutral-50 border-b border-neutral-100">
                          {firstImgCaption}
                        </div>
                      )}
                      <div className="p-5 space-y-2.5">
                    <h3 className="text-base font-bold text-[#1e293b] leading-snug">
                      {previewArticle.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px] text-slate-400">
                          calendar_today
                        </span>
                        <span>{previewArticle.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px] text-slate-400">
                          folder
                        </span>
                        <span>{previewArticle.category}</span>
                      </span>
                    </div>
                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                      {previewArticle.previewSnippet}
                    </p>
                  </div>
                </div>
                  );
                })()}
              </div>

              {/* 2. ตัวอย่างหน้ารายละเอียดข่าวจริง */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  2. ตัวอย่างหน้าอ่านรายละเอียดข่าวฉบับเต็ม
                </div>
                <article className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-10 shadow-xs">
                  <h1 className="text-2xl sm:text-[34px] font-extrabold text-[#1e293b] leading-[1.25] tracking-tight mb-3">
                    {previewArticle.title}
                  </h1>
                  <div className="text-xs sm:text-sm font-medium text-[#0284c7] mb-7">
                    By {previewArticle.author} / {previewArticle.date}
                  </div>

                  {previewArticle.image && (() => {
                    const firstImgCaption =
                      previewArticle.blocks
                        .find((b) => b.type === "image" && b.imageUrl)
                        ?.caption?.trim() || "";
                    return (
                      <figure className="mb-8 rounded-xl overflow-hidden shadow-md border border-neutral-200/80 bg-neutral-50">
                        <img
                          src={previewArticle.image}
                          alt={firstImgCaption || previewArticle.title}
                          className="w-full max-h-[420px] object-cover"
                        />
                        {firstImgCaption && (
                          <figcaption className="px-4 py-2.5 text-center text-xs sm:text-sm text-neutral-500 bg-white border-t border-neutral-200/70">
                            {firstImgCaption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })()}

                  <div className="space-y-6 text-base sm:text-[17px] text-[#1e293b] leading-[1.85]">
                    {previewArticle.blocks.map((block, idx) => {
                      const firstImageIdx = previewArticle.blocks.findIndex(
                        (b) => b.type === "image" && b.imageUrl
                      );
                      if (
                        block.type === "image" &&
                        idx === firstImageIdx &&
                        block.imageUrl === previewArticle.image
                      ) {
                        return null;
                      }

                      if (block.type === "heading") {
                        return (
                          <h2
                            key={block.id || idx}
                            className="text-xl sm:text-2xl font-extrabold text-[#0f172a] pt-2 leading-snug"
                          >
                            {block.text}
                          </h2>
                        );
                      }

                      if (block.type === "image" && block.imageUrl) {
                        return (
                          <figure
                            key={block.id || idx}
                            className="my-6 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 shadow-sm"
                          >
                            <img
                              src={block.imageUrl}
                              alt={block.caption || previewArticle.title}
                              className="w-full max-h-[460px] object-contain mx-auto"
                            />
                            {block.caption && (
                              <figcaption className="px-4 py-2 text-center text-xs sm:text-sm text-neutral-500 border-t border-neutral-200/70">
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
                  </div>
                </article>
              </div>
            </div>

            {/* ส่วนท้าย Modal */}
            <div className="px-5 sm:px-7 py-4 border-t border-neutral-200 bg-white flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewArticle(null)}
                className="px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                กลับไปแก้ไข
              </button>
              <button
                type="button"
                onClick={() => handleSaveNews("published")}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs sm:text-sm font-semibold shadow-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[17px]">
                  check_circle
                </span>
                <span>ยืนยันเผยแพร่ข่าวสาร</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}