import React, { useState } from "react";
import { translateArticleToEn } from "../lib/translateNews";

export default function AddNewsTab({
  adminUser = "ศิริพร วัฒนากุล",
  onNewsPublished,
  onSaved,
}) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState(adminUser);
  const [serviceType, setServiceType] = useState("Corporate");
  const [coverImage, setCoverImage] = useState("");
  const [blocks, setBlocks] = useState([
    { id: "blk-init-1", type: "paragraph", text: "" },
  ]);
  const [statusLabel, setStatusLabel] = useState("ฉบับร่าง");
  const [toastMessage, setToastMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleFileToDataUrl = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => callback(reader.result);
    reader.readAsDataURL(file);
  };

  const addBlock = (type) => {
    const id = `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    if (type === "image") {
      setBlocks((prev) => [
        ...prev,
        { id, type: "image", imageUrl: "", caption: "" },
      ]);
    } else {
      setBlocks((prev) => [...prev, { id, type, text: "" }]);
    }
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

  const handleSaveNews = async (targetStatus) => {
    if (isSaving) return;

    if (!title.trim()) {
      setToastMessage("กรุณากรอกชื่อข่าวสารก่อนบันทึก");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }

    const validBlocks = blocks.filter((b) =>
      b.type === "image" ? b.imageUrl.trim() : b.text.trim()
    );

    if (validBlocks.length === 0) {
      setToastMessage("กรุณากรอกเนื้อหาข่าวอย่างน้อย 1 ส่วน");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }

    setIsSaving(true);

    try {
      const plainContent = validBlocks
        .filter((b) => b.type !== "image")
        .map((b) => b.text.trim())
        .join("\n\n");

      const now = new Date();
      const isHomey = serviceType === "ABC Homey";

      const baseArticle = {
        id: `news-${now.getTime()}`,
        date: formatThaiDate(now),
        timestampMs: now.getTime(),
        status: targetStatus, // "draft" หรือ "published"
        category: isHomey ? "ข่าวของ ABC Homey" : "ข่าวของบริษัท",
        serviceType,
        badgeColor: isHomey ? "bg-[#0ea5e9]" : "bg-[#730f1b]",
        author: author.trim() || adminUser,
        tags: isHomey
          ? ["ABC Homey", "Smart Water"]
          : ["The 8th Floor", "ข่าวประชาสัมพันธ์"],
        title: title.trim(),
        content: plainContent,
        blocks: validBlocks,
        image:
          coverImage.trim() ||
          (isHomey
            ? "https://lh3.googleusercontent.com/aida/ALJJyrCbnTpg9Fp9vea74GvNzq7iWySA0WIpCWWQf4-HahQCSjJhfDvGr-TIAJdDkWksmxlZqFvQJWq_jTYITXwOBRUHAYyEOVCHoRQGyXbvj8jyYbUT2r-p_4mMsjkHQsCTEuNA6UvkBvSj5ct_aDjRoozw6i0jWWIpcFFB24cjE73Nywv3c2gjNsNrt5SZEGy38N9yf5QnKcPcQtb4WFuqlKKlHP9wvuaeCxz1WupbkAiG"
            : "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ"),
      };

      // แปลเป็นภาษาอังกฤษอัตโนมัติเบื้องหลังพร้อมล็อกคำศัพท์บริษัท
      const newArticle = await translateArticleToEn(baseArticle);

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
        setStatusLabel("เผยแพร่แล้ว");
        setToastMessage("เผยแพร่ข่าวสาร (ไทย + อังกฤษ) เรียบร้อยแล้ว");
        setTitle("");
        setCoverImage("");
        setBlocks([{ id: `blk-${Date.now()}`, type: "paragraph", text: "" }]);
      } else {
        setStatusLabel("ฉบับร่าง");
        setToastMessage("บันทึกฉบับร่าง (ไทย + อังกฤษ) เรียบร้อยแล้ว");
      }

      setTimeout(() => {
        setToastMessage("");
        if (targetStatus === "published") setStatusLabel("ฉบับร่าง");
      }, 3000);

      if (typeof onNewsPublished === "function") onNewsPublished(newArticle);
      if (typeof onSaved === "function") onSaved(newArticle);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="space-y-6 pb-12"
      style={{ fontFamily: "'Prompt', 'Inter', sans-serif" }}
    >
      {/* ส่วนหัวและปุ่มดำเนินการ */}
      <div className="space-y-3 border-b border-neutral-200 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              เพิ่มข่าวสาร
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600 border border-neutral-200">
              {statusLabel}
            </span>
          </div>

          {toastMessage && (
            <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
              {toastMessage}
            </span>
          )}
        </div>

        <p className="text-xs sm:text-sm text-neutral-500">
          สร้างข่าวสารและบทความ (ระบบจะดึงช่วงต้นของเนื้อหาไปแสดงเป็นการ์ดข่าวพร้อมจุด ... อัตโนมัติ)
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={isSaving}
            onClick={() => handleSaveNews("draft")}
            className="px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 disabled:opacity-60 text-neutral-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            {isSaving ? "กำลังแปลและบันทึก..." : "บันทึกฉบับร่าง"}
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={() => handleSaveNews("published")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px]">
              open_in_new
            </span>
            <span>{isSaving ? "กำลังแปลและเผยแพร่..." : "เผยแพร่ข่าวสาร"}</span>
          </button>
        </div>
      </div>

      {/* กล่องข้อมูลข่าว */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-5 sm:p-7 space-y-6 shadow-2xs">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3.5">
          <h2 className="text-base sm:text-lg font-bold text-neutral-900">
            ข้อมูลข่าวสาร
          </h2>
          <span className="text-xs text-neutral-400">
            แสดงบนการ์ดข่าวและหน้าอ่านข่าว
          </span>
        </div>

        {/* ชื่อข่าวสาร */}
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-neutral-800 mb-1.5">
            ชื่อข่าวสาร <span className="text-blue-600">*</span>
          </label>
          <input
            type="text"
            maxLength={150}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="กรอกชื่อหัวข้อข่าว..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#2563eb]"
          />
          <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-1.5">
            <span>ตั้งชื่อให้กระชับ ชัดเจน และสื่อถึงใจความสำคัญ</span>
            <span>{title.length} / 150</span>
          </div>
        </div>

        {/* หมวดหมู่ / ผู้เขียน / ภาพปกหลัก */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-neutral-800 mb-1.5">
              หมวดหมู่ข่าว
            </label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm bg-white text-neutral-900 focus:outline-none focus:border-[#2563eb]"
            >
              <option value="Corporate">ข่าวของบริษัท</option>
              <option value="ABC Homey">ข่าวของ ABC Homey</option>
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-semibold text-neutral-800 mb-1.5">
              ผู้เขียน
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#2563eb]"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-semibold text-neutral-800 mb-1.5">
              ภาพปกหลัก
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="วาง URL หรืออัปโหลดรูป"
                className="flex-grow px-3 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#2563eb]"
              />
              <label className="px-3.5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold text-neutral-700 cursor-pointer shrink-0 flex items-center">
                อัปโหลด
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleFileToDataUrl(e.target.files?.[0], setCoverImage)
                  }
                />
              </label>
            </div>
          </div>
        </div>

        {coverImage && (
          <div className="rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 max-h-56 flex justify-center">
            <img
              src={coverImage}
              alt="ตัวอย่างภาพปก"
              className="max-h-56 object-contain"
            />
          </div>
        )}

        {/* เนื้อหาข่าว */}
        <div className="space-y-4 pt-2 border-t border-neutral-100">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-neutral-800">
                เนื้อหาข่าว <span className="text-blue-600">*</span>
              </label>
              <span className="text-[11px] text-neutral-400">
                สามารถเพิ่มหัวข้อย่อย ย่อหน้าเนื้อหา และแทรกรูปภาพสลับกันได้ตามต้องการ
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => addBlock("heading")}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold text-neutral-800 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">
                  title
                </span>
                + หัวข้อย่อย
              </button>
              <button
                type="button"
                onClick={() => addBlock("paragraph")}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold text-neutral-800 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">
                  notes
                </span>
                + ย่อหน้าเนื้อหา
              </button>
              <button
                type="button"
                onClick={() => addBlock("image")}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-xs font-bold text-[#2563eb] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">
                  add_photo_alternate
                </span>
                + แทรกรูปภาพในเนื้อหา
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {blocks.map((block, idx) => (
              <div
                key={block.id}
                className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/70 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-600">
                    ส่วนที่ {idx + 1}:{" "}
                    {block.type === "heading"
                      ? "หัวข้อย่อย"
                      : block.type === "image"
                      ? "รูปภาพแทรกในเนื้อหา"
                      : "ย่อหน้าเนื้อหา"}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveBlock(idx, -1)}
                      disabled={idx === 0}
                      className="p-1 text-neutral-500 hover:text-neutral-900 disabled:opacity-30 cursor-pointer"
                      title="เลื่อนขึ้น"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        arrow_upward
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => moveBlock(idx, 1)}
                      disabled={idx === blocks.length - 1}
                      className="p-1 text-neutral-500 hover:text-neutral-900 disabled:opacity-30 cursor-pointer"
                      title="เลื่อนลง"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        arrow_downward
                      </span>
                    </button>
                    {blocks.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeBlock(block.id)}
                        className="p-1 text-red-500 hover:text-red-700 cursor-pointer"
                        title="ลบส่วนนี้"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          delete
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {block.type === "image" ? (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={block.imageUrl}
                        onChange={(e) =>
                          updateBlock(block.id, "imageUrl", e.target.value)
                        }
                        placeholder="วางลิงก์รูปภาพ หรือกดปุ่มเลือกรูป"
                        className="flex-grow px-3 py-2 rounded-lg border border-neutral-300 bg-white text-sm"
                      />
                      <label className="px-3 py-2 rounded-lg bg-white border border-neutral-300 hover:bg-neutral-100 text-xs font-semibold cursor-pointer shrink-0 flex items-center">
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

                    {block.imageUrl && (
                      <img
                        src={block.imageUrl}
                        alt="Preview"
                        className="max-h-48 rounded-lg border border-neutral-200 object-contain bg-white"
                      />
                    )}

                    <input
                      type="text"
                      value={block.caption}
                      onChange={(e) =>
                        updateBlock(block.id, "caption", e.target.value)
                      }
                      placeholder="คำอธิบายใต้ภาพ (ไม่บังคับ)"
                      className="w-full px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs"
                    />
                  </div>
                ) : (
                  <textarea
                    rows={block.type === "heading" ? 1 : 4}
                    value={block.text}
                    onChange={(e) =>
                      updateBlock(block.id, "text", e.target.value)
                    }
                    placeholder={
                      block.type === "heading"
                        ? "กรอกหัวข้อย่อย..."
                        : "กรอกเนื้อหาข่าวฉบับเต็มสำหรับการเผยแพร่บนหน้ารายละเอียดข่าว..."
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#2563eb]"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}