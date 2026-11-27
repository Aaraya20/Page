import React, { useState, useRef } from "react";

export default function AddNewsTab({ adminUser, onPublishedSuccess }) {
  const [title, setTitle] = useState(
    "เปิดตัวศูนย์การเรียนรู้ใหม่ เชื่อมโอกาสให้ชุมชน"
  );
  const [summary, setSummary] = useState(
    "พื้นที่แห่งการเรียนรู้และความคิดสร้างสรรค์ เปิดให้ทุกคนเข้าถึงความรู้ และพัฒนาทักษะใหม่ไปด้วยกัน"
  );
  const [content, setContent] = useState(
    "ศูนย์การเรียนรู้แห่งใหม่นี้เป็นพื้นที่ที่เชื่อมโยงความรู้ ความคิดสร้างสรรค์ และโอกาสให้กับชุมชน โดยมีการจัดกิจกรรม การอบรม และพื้นที่ทำงานร่วมกันเพื่อให้ทุกคนสามารถเข้าถึงและพัฒนาทักษะใหม่ ๆ ได้อย่างต่อเนื่อง\n\nคุณสามารถอ่านรายละเอียดเพิ่มเติมเกี่ยวกับกิจกรรมที่จะเปิดให้บริการในศูนย์ รวมถึงวิธีการเข้าร่วมและข้อมูลติดต่อได้ในเนื้อหานี้"
  );
  const [publishDate, setPublishDate] = useState("24 พฤศจิกายน 2569");
  const [category, setCategory] = useState("ข่าวของบริษัท");
  const [tags, setTags] = useState(["ชุมชน", "การเรียนรู้"]);
  const [tagInput, setTagInput] = useState("");
  const [serviceType, setServiceType] = useState("ABC Homey");
  const [author, setAuthor] = useState(adminUser || "ศิริพร วัฒนากุล");
  const [coverImage, setCoverImage] = useState(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ"
  );
  const [extraImage, setExtraImage] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [statusBadge, setStatusBadge] = useState("ฉบับร่าง");
  const [lastAutoSave, setLastAutoSave] = useState("15:45 น.");

  const coverFileInputRef = useRef(null);
  const extraFileInputRef = useRef(null);

  const serviceOptions = [
    {
      name: "ABC Homey",
      label: "ข่าวของ ABC Homey",
      colorClass: "bg-sky-400",
      borderClass: "border-sky-400",
      badgeClass: "bg-[#0ea5e9]",
      hint: "สีฟ้า",
    },
    {
      name: "Corporate",
      label: "ข่าวของบริษัท (Corporate)",
      colorClass: "bg-[#800020]",
      borderClass: "border-[#800020]",
      badgeClass: "bg-[#8e1b24]",
      hint: "สีแดงเลือดหมู",
    },
  ];

  const currentService =
    serviceOptions.find((s) => s.name === serviceType) || serviceOptions[0];

  const handleTagKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const trimmed = tagInput.trim();
      if (trimmed && !tags.includes(trimmed)) {
        setTags((prev) => [...prev, trimmed]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleFileChange = (e, targetSetter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("ขนาดไฟล์ต้องไม่เกิน 5 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        targetSetter(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const saveArticle = (publishStatus) => {
    if (!title.trim() || !summary.trim() || !content.trim()) {
      alert("กรุณากรอก ชื่อข่าวสาร คำโปรย และเนื้อหาข่าว ให้ครบถ้วน");
      return;
    }

    const now = new Date();
    const timeLabel = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")} น.`;
    setLastAutoSave(timeLabel);
    setStatusBadge(publishStatus === "published" ? "เผยแพร่แล้ว" : "ฉบับร่าง");

    const newsItem = {
      id: now.getTime(),
      timestampMs: now.getTime(),
      title: title.trim(),
      summary: summary.trim(),
      content: content.trim(),
      date: publishDate.trim() || "24 พฤศจิกายน 2569",
      category:
        serviceType === "ABC Homey" ? "ข่าวของ ABC Homey" : "ข่าวของบริษัท",
      tags,
      serviceType,
      author,
      image: coverImage,
      extraImage,
      videoUrl,
      status: publishStatus,
      createdAt: now.toISOString(),
    };

    try {
      const stored = localStorage.getItem("the8thfloor_news");
      const existing = stored ? JSON.parse(stored) : [];
      const list = Array.isArray(existing) ? existing : [];
      const updated = [newsItem, ...list];
      localStorage.setItem("the8thfloor_news", JSON.stringify(updated));
      window.dispatchEvent(
        new CustomEvent("the8thfloor_news_updated", { detail: updated })
      );
    } catch (err) {
      console.error("Failed to save news:", err);
    }

    if (publishStatus === "published") {
      alert(
        `เผยแพร่ข่าวสาร "${newsItem.title}" เรียบร้อยแล้ว ข่าวจะแสดงเป็นข่าวล่าสุดบนหน้า Home และหน้า News`
      );
      if (onPublishedSuccess) {
        onPublishedSuccess();
      }
    } else {
      alert(`บันทึกฉบับร่าง "${newsItem.title}" เรียบร้อยแล้ว`);
    }
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 gap-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              เพิ่มข่าวสาร
            </h1>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                statusBadge === "เผยแพร่แล้ว"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-slate-100 text-slate-600 border-slate-200"
              }`}
            >
              {statusBadge}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            กรอกข้อมูลข่าวสารที่จะแสดงบนการ์ดข่าว (รองรับเฉพาะข่าวของ ABC Homey และข่าวของบริษัท)
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => saveArticle("draft")}
            className="inline-flex items-center justify-center px-4 py-2 border border-slate-300 rounded-lg text-xs sm:text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 shadow-sm transition-colors cursor-pointer"
          >
            บันทึกฉบับร่าง
          </button>
          <button
            type="button"
            onClick={() => saveArticle("published")}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 border border-transparent rounded-lg text-xs sm:text-sm font-medium text-white shadow-sm transition-colors cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <span>เผยแพร่ข่าวสาร</span>
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column Form */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <section className="bg-white rounded-xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <h2 className="text-base font-semibold text-slate-900">
                ข้อมูลการ์ดข่าว
              </h2>
              <span className="text-xs text-slate-400">
                แสดงบนการ์ดข่าวในหน้ารวม
              </span>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                  htmlFor="news-title"
                >
                  ชื่อข่าวสาร <span className="text-blue-600">*</span>
                </label>
                <input
                  id="news-title"
                  type="text"
                  maxLength={150}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <div className="flex items-center justify-between text-xs text-slate-400 mt-1.5">
                  <span>ตั้งชื่อให้กระชับ ชัดเจน และสื่อถึงใจความสำคัญ</span>
                  <span>{title.length} / 150</span>
                </div>
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                  htmlFor="news-summary"
                >
                  คำโปรย <span className="text-blue-600">*</span>
                </label>
                <textarea
                  id="news-summary"
                  rows="3"
                  maxLength={160}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 leading-relaxed resize-none"
                />
                <p className="text-xs text-slate-400 mt-1.5">
                  ข้อความสั้นที่แสดงบนการ์ดข่าว ไม่เกิน 160 ตัวอักษร ({summary.length}/160)
                </p>
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                  htmlFor="news-content"
                >
                  เนื้อหาข่าว <span className="text-blue-600">*</span>
                </label>
                <textarea
                  id="news-content"
                  rows="5"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 leading-relaxed"
                />
                <p className="text-xs text-slate-400 mt-1.5">
                  กรอกเนื้อหาข่าวฉบับเต็มสำหรับการเผยแพร่บนหน้ารายละเอียดข่าว
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  แทรกรูปภาพประกอบ
                </label>
                <div className="border border-slate-200 rounded-lg p-3.5 flex items-center justify-between gap-3 bg-white">
                  <div>
                    <p className="text-sm text-slate-600 font-medium">
                      {extraImage
                        ? "แนบรูปภาพประกอบเรียบร้อยแล้ว"
                        : "ไม่มีรูปภาพประกอบ"}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      เพิ่มรูปภาพประกอบเพื่อช่วยให้ผู้อ่านเข้าใจเนื้อหาข่าวได้ง่ายขึ้น
                    </p>
                  </div>
                  <input
                    ref={extraFileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, setExtraImage)}
                  />
                  <button
                    type="button"
                    onClick={() => extraFileInputRef.current?.click()}
                    className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors shrink-0 cursor-pointer"
                  >
                    แทรกรูปภาพ
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  แนบวิดีโอ
                </label>
                <div className="border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
                  <div className="flex-1">
                    <p className="text-sm text-slate-600 font-medium">
                      {videoUrl ? `ลิงก์วิดีโอ: ${videoUrl}` : "ไม่มีวิดีโอที่แนบ"}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      เพิ่มวิดีโอให้กับเนื้อหาข่าวเพื่อเพิ่มความน่าสนใจ
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const url = prompt("กรอกลิงก์วิดีโอ (YouTube / MP4):", videoUrl);
                      if (url !== null) setVideoUrl(url.trim());
                    }}
                    className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors shrink-0 cursor-pointer"
                  >
                    แนบวิดีโอ
                  </button>
                </div>
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                  htmlFor="publish-date"
                >
                  วันที่เผยแพร่
                </label>
                <input
                  id="publish-date"
                  type="text"
                  value={publishDate}
                  onChange={(e) => setPublishDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </section>

          {/* Cover Image Upload */}
          <section className="bg-white rounded-xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-medium text-slate-800">
                ภาพหน้าปก <span className="text-blue-600">*</span>
              </h2>
              <span className="text-xs text-slate-400">อัตราส่วน 16:9</span>
            </div>

            <div className="border-2 border-dashed border-blue-200 rounded-xl p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {coverImage && (
                    <img
                      src={coverImage}
                      alt="Cover preview"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    ลากไฟล์มาวางที่นี่ หรือเลือกจากอุปกรณ์
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    JPG, PNG หรือ WebP ไม่เกิน 5 MB (ขนาดแนะนำ 1200 × 675 พิกเซล)
                  </p>
                </div>
              </div>

              <input
                ref={coverFileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileChange(e, setCoverImage)}
              />
              <button
                type="button"
                onClick={() => coverFileInputRef.current?.click()}
                className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 shadow-sm transition-colors shrink-0 cursor-pointer"
              >
                เลือกไฟล์
              </button>
            </div>
          </section>
        </div>

        {/* Right Column Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <section className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 pb-3 border-b border-slate-100 mb-4">
              จัดหมวดหมู่ข่าวสาร
            </h2>

            <div className="space-y-4">
              {/* Category Dropdown (เฉพาะ 2 หัวข้อ) */}
              <div>
                <label
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                  htmlFor="category"
                >
                  หัวข้อข่าว <span className="text-blue-600">*</span>
                </label>
                <div className="relative">
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCategory(val);
                      setServiceType(
                        val === "ข่าวของ ABC Homey" ? "ABC Homey" : "Corporate"
                      );
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-700 appearance-none bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 pr-10 cursor-pointer"
                  >
                    <option value="ข่าวของ ABC Homey">ข่าวของ ABC Homey</option>
                    <option value="ข่าวของบริษัท">ข่าวของบริษัท</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M19 9l-7 7-7-7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Service / Type Selector List (เฉพาะ 2 ประเภท) */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  ประเภทข่าวสาร <span className="text-blue-600">*</span>
                </label>
                <div className="space-y-2">
                  {serviceOptions.map((opt) => {
                    const isSelected = serviceType === opt.name;
                    return (
                      <div
                        key={opt.name}
                        onClick={() => {
                          setServiceType(opt.name);
                          setCategory(
                            opt.name === "ABC Homey"
                              ? "ข่าวของ ABC Homey"
                              : "ข่าวของบริษัท"
                          );
                        }}
                        className={`flex items-center justify-between p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          isSelected
                            ? "border-blue-200 bg-blue-50/40"
                            : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${opt.colorClass} inline-block`}
                          />
                          <span
                            className={
                              isSelected
                                ? "font-medium text-slate-800"
                                : "font-normal text-slate-700"
                            }
                          >
                            {opt.label}
                          </span>
                        </div>
                        {isSelected ? (
                          <span className="px-2 py-0.5 bg-blue-600 text-white rounded text-[11px] font-medium">
                            เลือก
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">
                            {opt.hint}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tags Field */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  แท็ก
                </label>
                <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-lg border border-slate-300 bg-white focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 min-h-[42px]">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 text-blue-600 text-xs font-medium"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:text-blue-800 text-slate-400 cursor-pointer"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    placeholder="เพิ่มแท็ก..."
                    className="border-0 p-0 text-xs text-slate-700 placeholder-slate-400 focus:ring-0 flex-1 min-w-[70px]"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  พิมพ์คำที่ต้องการ แล้วกด Enter เพื่อเพิ่มแท็ก
                </p>
              </div>

              {/* Author Field */}
              <div>
                <label
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                  htmlFor="author"
                >
                  ผู้เขียน
                </label>
                <div className="relative">
                  <select
                    id="author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-700 appearance-none bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 pr-10 cursor-pointer"
                  >
                    <option value="ศิริพร วัฒนากุล">ศิริพร วัฒนากุล</option>
                    <option value="สมชาย มั่นคง">สมชาย มั่นคง</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M19 9l-7 7-7-7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Realtime Live Preview */}
          <section className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="w-4 h-4 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              <h2 className="text-sm font-bold text-slate-900">
                ตัวอย่างการ์ดข่าว
              </h2>
            </div>

            <div
              className={`rounded-xl border ${currentService.borderClass} bg-white overflow-hidden shadow-sm flex flex-col`}
            >
              <div className="w-full aspect-video bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden relative">
                {coverImage && (
                  <img
                    src={coverImage}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                )}
                <span
                  className={`absolute top-2.5 left-2.5 ${currentService.badgeClass} text-white text-[10px] font-semibold px-2.5 py-0.5 rounded`}
                >
                  {serviceType === "ABC Homey" ? "ABC Homey" : "ข่าวของบริษัท"}
                </span>
              </div>

              <div className="p-4 flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-[11px] text-blue-600 font-medium">
                  <span>
                    {serviceType === "ABC Homey"
                      ? "ข่าวของ ABC Homey"
                      : "ข่าวของบริษัท"}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-400 font-normal">
                    {publishDate}
                  </span>
                </div>
                <h3 className="text-xs font-bold text-slate-900 leading-snug">
                  {title || "ชื่อข่าวสาร"}
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">
                  {summary || "คำโปรยข่าวสาร"}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium"
                  >
                    Read More
                  </button>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>

      {/* Footer Status */}
      <footer className="mt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2 border-t border-slate-200/60 pt-4">
        <div className="flex items-center gap-1.5">
          <span>บันทึกอัตโนมัติล่าสุด {lastAutoSave}</span>
        </div>
        <div>
          <span>* ข้อมูลที่จำเป็นสำหรับการเผยแพร่</span>
        </div>
      </footer>
    </div>
  );
}