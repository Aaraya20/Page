import React, { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "the8thfloor_news";

const defaultArticles = [
  {
    id: "default-1",
    code: "ID: 001",
    timestampMs: new Date("2025-04-20T10:00:00").getTime(),
    dateLabel: "20 เม.ย. 2568",
    timeLabel: "10:00 น.",
    categoryKey: "pr",
    categoryLabel: "ข่าวของบริษัท",
    service: "Corporate",
    serviceBadgeText: "ข่าวของบริษัท",
    serviceSubText: "The 8th Floor Ltd.",
    status: "published",
    author: "ศิริพร วัฒนากุล",
    views: 2450,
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
    code: "ID: 002",
    timestampMs: new Date("2025-04-18T10:00:00").getTime(),
    dateLabel: "18 เม.ย. 2568",
    timeLabel: "10:00 น.",
    categoryKey: "pr",
    categoryLabel: "ข่าวของ ABC Homey",
    service: "ABC Homey",
    serviceBadgeText: "ABC Homey",
    serviceSubText: "Home Ecosystem",
    status: "published",
    author: "ศิริพร วัฒนากุล",
    views: 3240,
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
    code: "ID: 003",
    timestampMs: new Date("2025-03-12T10:00:00").getTime(),
    dateLabel: "12 มี.ค. 2568",
    timeLabel: "10:00 น.",
    categoryKey: "pr",
    categoryLabel: "ข่าวของบริษัท",
    service: "Corporate",
    serviceBadgeText: "ข่าวของบริษัท",
    serviceSubText: "The 8th Floor Ltd.",
    status: "published",
    author: "ศิริพร วัฒนากุล",
    views: 1890,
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

function mapStoredNewsToRow(item) {
  const ts = item.timestampMs || item.id || Date.now();
  const dObj = new Date(ts);
  const timeStr =
    item.timeLabel ||
    `${String(dObj.getHours()).padStart(2, "0")}:${String(
      dObj.getMinutes()
    ).padStart(2, "0")} น.`;

  const isHomey =
    item.service === "ABC Homey" || item.serviceType === "ABC Homey";
  const isSgd =
    item.serviceType === "SGD platform" ||
    item.serviceSubText === "SGD Smart Dome";
  const serviceBadgeText = isHomey ? "ABC Homey" : "ข่าวของบริษัท";
  const firstImgBlock = Array.isArray(item.blocks)
    ? item.blocks.find((b) => b.type === "image" && b.imageUrl)
    : null;

  return {
    ...item,
    id: item.id || ts,
    code: item.code || `ID: ${String(ts).slice(-3)}`,
    timestampMs: ts,
    dateLabel: item.dateLabel || item.date || "23 พ.ย. 2569",
    timeLabel: timeStr,
    categoryKey:
      item.categoryKey ||
      (item.category === "ประกาศสำคัญ"
        ? "interview"
        : item.category === "กิจกรรมและงานอบรม" ||
          item.category === "เทคนิค / เอกสารงานวิจัย"
        ? "tech"
        : "pr"),
    categoryLabel:
      item.categoryLabel || item.category || "ข่าวประชาสัมพันธ์",
    service: isHomey ? "ABC Homey" : "Corporate",
    serviceBadgeText,
    serviceSubText:
      item.serviceSubText ||
      (isHomey
        ? "Home Ecosystem"
        : isSgd
        ? "SGD Smart Dome"
        : "The 8th Floor Ltd."),
    status: item.status === "draft" ? "draft" : "published",
    author: item.author || "ศิริพร วัฒนากุล",
    views: typeof item.views === "number" ? item.views : 120,
    title: item.title || "ไม่มีหัวข้อข่าว",
    summary: item.summary || "",
    content: item.content || item.summary || "",
    image:
      firstImgBlock?.imageUrl ||
      item.image ||
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ",
    isFromStorage: true,
  };
}

function getMergedArticles() {
  let rows = [...defaultArticles];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const mapped = parsed.map(mapStoredNewsToRow);
        const storedIds = new Set(mapped.map((m) => String(m.id)));
        const remainingDefaults = defaultArticles.filter(
          (d) => !storedIds.has(String(d.id))
        );
        rows = [...mapped, ...remainingDefaults];
      }
    }
  } catch (err) {
    console.error("Failed to read news from localStorage:", err);
  }
  return rows.sort((a, b) => (b.timestampMs || 0) - (a.timestampMs || 0));
}

function persistRowsToStorage(nextRows) {
  const toSave = nextRows.map((r) => ({
    ...r,
    serviceType: r.service,
    category: r.categoryLabel,
    date: r.dateLabel,
  }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  window.dispatchEvent(
    new CustomEvent("the8thfloor_news_updated", { detail: toSave })
  );
  window.dispatchEvent(new Event("storage"));
}

export default function NewsHistoryTab({ onNavigateAddNews, onBackOverview }) {
  const [articles, setArticles] = useState(() => getMergedArticles());
  const [openDropdown, setOpenDropdown] = useState(null); // 'service' | 'status' | 'sort' | null

  const [filterState, setFilterState] = useState({
    search: "",
    service: "all",
    serviceLabel: "หัวข้อข่าวทั้งหมด",
    status: "all",
    statusLabel: "สถานะทั้งหมด",
    sort: "newest",
    sortLabel: "วันที่เผยแพร่ (ล่าสุด)",
  });

  const [selectedIds, setSelectedIds] = useState([]);
  const [previewItem, setPreviewItem] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    summary: "",
    content: "",
    categoryLabel: "",
    service: "ABC Homey",
    status: "published",
    author: "",
    image: "",
  });
  const [savedNotice, setSavedNotice] = useState("");

  const syncArticles = useCallback(() => {
    setArticles(getMergedArticles());
  }, []);

  useEffect(() => {
    window.addEventListener("the8thfloor_news_updated", syncArticles);
    window.addEventListener("storage", syncArticles);
    return () => {
      window.removeEventListener("the8thfloor_news_updated", syncArticles);
      window.removeEventListener("storage", syncArticles);
    };
  }, [syncArticles]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest("[data-filter-dropdown]")) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  const showNotice = (msg) => {
    setSavedNotice(msg);
    setTimeout(() => {
      setSavedNotice((prev) => (prev === msg ? "" : prev));
    }, 2800);
  };

  const handleOpenEdit = (row) => {
    setEditingItem(row);
    setEditForm({
      title: row.title || "",
      summary: row.summary || "",
      content: row.content || row.summary || "",
      categoryLabel: row.categoryLabel || "ข่าวประชาสัมพันธ์",
      service: row.service === "Corporate" ? "Corporate" : "ABC Homey",
      status: row.status === "draft" ? "draft" : "published",
      author: row.author || "ศิริพร วัฒนากุล",
      image: row.image || "",
    });
  };

  const handleEditImageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setEditForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingItem || !editForm.title.trim()) return;

    const isHomey = editForm.service === "ABC Homey";
    const now = new Date();
    const updatedTime = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")} น.`;

    const nextContent = editForm.content.trim() || editForm.summary.trim();
    const contentChanged =
      nextContent !== String(editingItem.content || "").trim();

    let nextBlocks = editingItem.blocks;
    if (contentChanged) {
      const imageBlocks = Array.isArray(editingItem.blocks)
        ? editingItem.blocks.filter((b) => b.type === "image")
        : [];
      const textBlocks = nextContent
        .split(/\n\s*\n/)
        .map((chunk, idx) => ({
          id: `blk-edit-${now.getTime()}-${idx}`,
          type: "paragraph",
          text: chunk.trim(),
        }))
        .filter((b) => b.text);
      nextBlocks = [...textBlocks, ...imageBlocks];
    }

    const updatedRow = {
      ...editingItem,
      title: editForm.title.trim(),
      summary: editForm.summary.trim() || nextContent.slice(0, 120),
      content: nextContent,
      blocks: nextBlocks,
      category: editForm.categoryLabel.trim() || editingItem.categoryLabel,
      categoryLabel:
        editForm.categoryLabel.trim() || editingItem.categoryLabel,
      service: isHomey ? "ABC Homey" : "Corporate",
      serviceType: isHomey ? "ABC Homey" : "Corporate",
      serviceBadgeText: isHomey ? "ABC Homey" : "ข่าวของบริษัท",
      serviceSubText: isHomey ? "Home Ecosystem" : "The 8th Floor Ltd.",
      status: editForm.status,
      author: editForm.author.trim() || editingItem.author,
      image: editForm.image.trim() || editingItem.image,
      timeLabel: updatedTime,
      timestampMs: Date.now(),
      isFromStorage: true,
    };

    const nextRows = articles.map((row) =>
      row.id === editingItem.id ? updatedRow : row
    );

    setArticles(nextRows);
    persistRowsToStorage(nextRows);
    setEditingItem(null);
    showNotice("บันทึกการแก้ไขเนื้อหาข่าวเรียบร้อยแล้ว");
  };

  const handleToggleStatus = (row) => {
    const nextStatus = row.status === "published" ? "draft" : "published";
    const nextRows = articles.map((a) =>
      a.id === row.id ? { ...a, status: nextStatus } : a
    );
    setArticles(nextRows);
    persistRowsToStorage(nextRows);
    showNotice(
      nextStatus === "draft"
        ? `เปลี่ยน "${row.title}" เป็นฉบับร่างแล้ว (ซ่อนจากหน้าเว็บ)`
        : `เผยแพร่ "${row.title}" ขึ้นหน้าเว็บแล้ว`
    );
  };

  const handleBulkStatus = (nextStatus) => {
    if (selectedIds.length === 0) return;
    const idSet = new Set(selectedIds);
    const nextRows = articles.map((a) =>
      idSet.has(a.id) ? { ...a, status: nextStatus } : a
    );
    setArticles(nextRows);
    persistRowsToStorage(nextRows);
    setSelectedIds([]);
    showNotice(
      nextStatus === "published"
        ? `เผยแพร่ ${idSet.size} บทความที่เลือกแล้ว`
        : `เปลี่ยน ${idSet.size} บทความที่เลือกเป็นฉบับร่างแล้ว`
    );
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`ยืนยันการลบ ${selectedIds.length} บทความที่เลือก ?`)) return;
    const idSet = new Set(selectedIds);
    const nextRows = articles.filter((a) => !idSet.has(a.id));
    setArticles(nextRows);
    persistRowsToStorage(nextRows);
    setSelectedIds([]);
    showNotice(`ลบ ${idSet.size} บทความเรียบร้อยแล้ว`);
  };

  const handleDeleteRow = (row) => {
    if (!confirm(`ยืนยันการลบข่าวสาร "${row.title}" ?`)) return;
    const nextRows = articles.filter((a) => a.id !== row.id);
    setArticles(nextRows);
    setSelectedIds((prev) => prev.filter((id) => id !== row.id));
    persistRowsToStorage(nextRows);
    showNotice("ลบรายการข่าวเรียบร้อยแล้ว");
  };

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "หัวข้อข่าวสาร",
      "หมวดหมู่",
      "บริการ",
      "สถานะ",
      "วันที่เผยแพร่",
      "ผู้เขียน",
      "ยอดเข้าชม",
    ];
    const rowsCsv = filteredArticles.map((r) => [
      r.code,
      `"${String(r.title).replace(/"/g, '""')}"`,
      `"${String(r.categoryLabel).replace(/"/g, '""')}"`,
      `"${String(r.serviceBadgeText).replace(/"/g, '""')}"`,
      r.status,
      `"${String(r.dateLabel).replace(/"/g, '""')}"`,
      `"${String(r.author).replace(/"/g, '""')}"`,
      r.views,
    ]);
    const csvContent =
      "\uFEFF" + [headers.join(","), ...rowsCsv.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "sarn-news-history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const publishedCount = articles.filter((a) => a.status === "published").length;
  const draftCount = articles.filter((a) => a.status === "draft").length;
  const homeyCount = articles.filter((a) => a.service === "ABC Homey").length;
  const corporateCount = articles.filter(
    (a) => a.service === "Corporate"
  ).length;
  const totalViews = articles.reduce((sum, a) => sum + (a.views || 0), 0);

  const filteredArticles = [...articles]
    .filter((row) => {
      const q = filterState.search.trim().toLowerCase();
      const matchSearch =
        !q ||
        row.title.toLowerCase().includes(q) ||
        row.summary.toLowerCase().includes(q) ||
        row.code.toLowerCase().includes(q) ||
        row.author.toLowerCase().includes(q);

      const matchStatus =
        filterState.status === "all" || row.status === filterState.status;

      const matchService =
        filterState.service === "all" || row.service === filterState.service;

      return matchSearch && matchStatus && matchService;
    })
    .sort((a, b) => {
      if (filterState.sort === "oldest") {
        return (a.timestampMs || 0) - (b.timestampMs || 0);
      }
      if (filterState.sort === "views") {
        return (b.views || 0) - (a.views || 0);
      }
      return (b.timestampMs || 0) - (a.timestampMs || 0);
    });

  const resetAllFilters = () => {
    setFilterState({
      search: "",
      service: "all",
      serviceLabel: "หัวข้อข่าวทั้งหมด",
      status: "all",
      statusLabel: "สถานะทั้งหมด",
      sort: "newest",
      sortLabel: "วันที่เผยแพร่ (ล่าสุด)",
    });
  };

  const toggleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(filteredArticles.map((a) => a.id));
    } else {
      setSelectedIds([]);
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 pb-8">
      {savedNotice && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 text-white px-4 py-3 text-xs sm:text-sm font-semibold shadow-xl border border-slate-700">
          <span className="material-symbols-outlined text-emerald-400 text-[18px]">
            check_circle
          </span>
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Header / Breadcrumbs & Action Area */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <button
            type="button"
            onClick={onBackOverview}
            className="hover:text-slate-900 cursor-pointer"
          >
            จัดการเนื้อหา
          </button>
          <span className="material-symbols-outlined text-[14px]">
            chevron_right
          </span>
          <span>ข่าวสาร</span>
          <span className="material-symbols-outlined text-[14px]">
            chevron_right
          </span>
          <span className="text-blue-600 font-bold">บันทึกข่าวที่ลง</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-slate-900">
                บันทึกข่าวที่ลง
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
                ทั้งหมด {articles.length} บทความ
              </span>
            </div>
            <p className="text-sm text-slate-500 max-w-3xl">
              รายการข่าวสาร บทความวิจัย และประกาศประชาสัมพันธ์ทั้งหมดที่บันทึกและเผยแพร่บนระบบสารสนเทศ
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-center">
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2.5 rounded-lg bg-slate-100 text-slate-800 text-sm font-medium flex items-center gap-1.5 shadow-sm hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                download
              </span>
              <span>ส่งออกข้อมูล (CSV)</span>
            </button>

            <button
              type="button"
              onClick={onNavigateAddNews}
              className="px-4 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium flex items-center gap-2 shadow-md hover:bg-blue-700 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                add_circle
              </span>
              <span>เพิ่มข่าวสารใหม่</span>
            </button>
          </div>
        </div>
      </section>

      {/* Metric KPI Indicators */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-500">
                ข่าวที่เผยแพร่อยู่
              </span>
              <span className="text-2xl font-bold text-slate-900 mt-1">
                {publishedCount}{" "}
                <span className="text-sm text-slate-500 font-normal">
                  บทความ
                </span>
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined text-[22px]">
                public
              </span>
            </div>
          </div>
          <div className="mt-3 pt-1 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5 text-slate-800">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              พร้อมแสดงผลออนไลน์
            </span>
            <span className="font-mono text-xs font-bold text-blue-600">
              Live
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600" />
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-500">
                ฉบับร่างที่บันทึกไว้
              </span>
              <span className="text-2xl font-bold text-slate-900 mt-1">
                {draftCount}{" "}
                <span className="text-sm text-slate-500 font-normal">
                  บทความ
                </span>
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
              <span className="material-symbols-outlined text-[22px]">
                edit_note
              </span>
            </div>
          </div>
          <div className="mt-3 pt-1 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-500" />
              รอการตรวจสอบและเผยแพร่
            </span>
            <span className="font-mono text-xs text-slate-500 font-medium">
              Draft
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-300" />
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-500">
                ปิดการมองเห็น / ซ่อน
              </span>
              <span className="text-2xl font-bold text-slate-900 mt-1">
                0{" "}
                <span className="text-sm text-slate-500 font-normal">
                  บทความ
                </span>
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-[22px]">
                visibility_off
              </span>
            </div>
          </div>
          <div className="mt-3 pt-1 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              ไม่มีรายการถูกซ่อน
            </span>
            <span className="font-mono text-xs text-slate-500">Active</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200" />
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-500">
                ยอดเปิดอ่านสะสมทั้งหมด
              </span>
              <span className="text-2xl font-bold text-slate-900 mt-1">
                {totalViews.toLocaleString()}{" "}
                <span className="text-sm text-slate-500 font-normal">ครั้ง</span>
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined text-[22px]">
                query_stats
              </span>
            </div>
          </div>
          <div className="mt-3 pt-1 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1 font-medium text-blue-600">
              <span className="material-symbols-outlined text-[16px]">
                trending_up
              </span>
              +12.8% สัปดาห์นี้
            </span>
            <span className="font-mono text-xs text-slate-500">
              Home &amp; Corp
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600" />
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[260px]">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
              search
            </span>
            <input
              type="text"
              value={filterState.search}
              onChange={(e) =>
                setFilterState((prev) => ({ ...prev, search: e.target.value }))
              }
              placeholder="ค้นหาด้วยหัวข้อข่าว, คำสำคัญ, หรือรหัสบทความ..."
              className="w-full h-11 pl-11 pr-4 bg-slate-50 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white border border-slate-200"
            />
          </div>

          {/* Dropdowns */}
          <div className="flex flex-wrap items-center gap-2 relative z-20">
            {/* Topic / Service Dropdown */}
            <div className="relative inline-block" data-filter-dropdown>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((prev) =>
                    prev === "service" ? null : "service"
                  );
                }}
                className="h-11 pl-3.5 pr-3 bg-white hover:bg-slate-50 rounded-lg text-[13px] font-medium text-slate-800 flex items-center justify-between gap-2 shadow-sm transition-colors min-w-[185px] cursor-pointer border border-slate-200"
              >
                <span className="truncate">{filterState.serviceLabel}</span>
                <span className="material-symbols-outlined text-slate-500 text-[18px]">
                  expand_more
                </span>
              </button>

              {openDropdown === "service" && (
                <div className="absolute top-full left-0 mt-1.5 w-[225px] bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50">
                  {[
                    { value: "all", label: "หัวข้อข่าวทั้งหมด", dotColor: "#171717" },
                    {
                      value: "ABC Homey",
                      label: `ABC Homey (${homeyCount})`,
                      dotColor: "#0ea5e9",
                    },
                    {
                      value: "Corporate",
                      label: `ข่าวของบริษัท (${corporateCount})`,
                      dotColor: "#730f1b",
                    },
                  ].map((opt) => {
                    const active = filterState.service === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setFilterState((prev) => ({
                            ...prev,
                            service: opt.value,
                            serviceLabel: opt.label,
                          }));
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-3.5 py-2.5 text-left text-[13px] hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? "bg-blue-50 text-blue-700 font-medium"
                            : "text-slate-700"
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: opt.dotColor }}
                          />
                          <span>{opt.label}</span>
                        </span>
                        {active && (
                          <span className="material-symbols-outlined text-[16px] text-blue-600">
                            check
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Status Dropdown */}
            <div className="relative inline-block" data-filter-dropdown>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((prev) =>
                    prev === "status" ? null : "status"
                  );
                }}
                className="h-11 pl-3.5 pr-3 bg-white hover:bg-slate-50 rounded-lg text-[13px] font-medium text-slate-800 flex items-center justify-between gap-2 shadow-sm transition-colors min-w-[165px] cursor-pointer border border-slate-200"
              >
                <span className="truncate">{filterState.statusLabel}</span>
                <span className="material-symbols-outlined text-slate-500 text-[18px]">
                  expand_more
                </span>
              </button>

              {openDropdown === "status" && (
                <div className="absolute top-full left-0 mt-1.5 w-[205px] bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50">
                  {[
                    { value: "all", label: "สถานะทั้งหมด" },
                    { value: "published", label: "เผยแพร่แล้ว" },
                    { value: "draft", label: "ฉบับร่าง" },
                  ].map((opt) => {
                    const active = filterState.status === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setFilterState((prev) => ({
                            ...prev,
                            status: opt.value,
                            statusLabel: opt.label,
                          }));
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-3.5 py-2.5 text-left text-[13px] hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? "bg-blue-50 text-blue-700 font-medium"
                            : "text-slate-700"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && (
                          <span className="material-symbols-outlined text-[16px] text-blue-600">
                            check
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative inline-block" data-filter-dropdown>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((prev) => (prev === "sort" ? null : "sort"));
                }}
                className="h-11 pl-3.5 pr-3 bg-white hover:bg-slate-50 rounded-lg text-[13px] font-medium text-slate-800 flex items-center justify-between gap-2 shadow-sm transition-colors min-w-[190px] cursor-pointer border border-slate-200"
              >
                <span className="truncate">{filterState.sortLabel}</span>
                <span className="material-symbols-outlined text-slate-500 text-[18px]">
                  sort
                </span>
              </button>

              {openDropdown === "sort" && (
                <div className="absolute top-full right-0 lg:left-0 mt-1.5 w-[210px] bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50">
                  {[
                    { value: "newest", label: "วันที่เผยแพร่ (ล่าสุด)" },
                    { value: "oldest", label: "วันที่เผยแพร่ (เก่าสุด)" },
                    { value: "views", label: "ยอดเข้าชมสูงสุด" },
                  ].map((opt) => {
                    const active = filterState.sort === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setFilterState((prev) => ({
                            ...prev,
                            sort: opt.value,
                            sortLabel: opt.label,
                          }));
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-3.5 py-2.5 text-left text-[13px] hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? "bg-blue-50 text-blue-700 font-medium"
                            : "text-slate-700"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && (
                          <span className="material-symbols-outlined text-[16px] text-blue-600">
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
        </div>
      </section>

      {/* News Data Table Container */}
      <section className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
        {selectedIds.length > 0 && (
          <div className="px-4 py-2.5 bg-blue-50 border-b border-blue-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-blue-900">
              เลือกอยู่ {selectedIds.length} รายการ
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleBulkStatus("published")}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
              >
                เผยแพร่ที่เลือก
              </button>
              <button
                type="button"
                onClick={() => handleBulkStatus("draft")}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold cursor-pointer"
              >
                เปลี่ยนเป็นฉบับร่าง
              </button>
              <button
                type="button"
                onClick={handleBulkDelete}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold cursor-pointer"
              >
                ลบที่เลือก
              </button>
            </div>
          </div>
        )}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase border-b border-slate-200/70">
                <th className="py-3.5 px-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={
                      filteredArticles.length > 0 &&
                      selectedIds.length === filteredArticles.length
                    }
                    onChange={(e) => toggleSelectAll(e.target.checked)}
                    className="rounded accent-[#800020] cursor-pointer w-4 h-4"
                  />
                </th>
                <th className="py-3.5 px-4">ภาพ &amp; ข้อมูลบทความ</th>
                <th className="py-3.5 px-4">กลุ่มผลิตภัณฑ์ / บริการ</th>
                <th className="py-3.5 px-4">สถานะ</th>
                <th className="py-3.5 px-4">วันที่เผยแพร่</th>
                <th className="py-3.5 px-4 text-right">ยอดเข้าชม</th>
                <th className="py-3.5 px-4 text-center">จัดการ</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredArticles.map((row) => {
                const isPublished = row.status === "published";
                const isHomey = row.service === "ABC Homey";

                return (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50/70 transition-colors group"
                  >
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(row.id)}
                        onChange={() => toggleSelectRow(row.id)}
                        className="rounded accent-[#800020] cursor-pointer w-4 h-4"
                      />
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex items-start gap-4 max-w-lg min-w-[320px]">
                        <div className="w-24 h-16 rounded-lg bg-slate-100 flex-shrink-0 overflow-hidden relative shadow-sm">
                          <img
                            src={row.image}
                            alt={row.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute bottom-1 right-1 font-mono text-[9px] px-1 bg-slate-900/80 text-white rounded">
                            {row.code}
                          </span>
                        </div>

                        <div className="flex flex-col min-w-0">
                          <button
                            type="button"
                            onClick={() => setPreviewItem(row)}
                            className="text-left text-[15px] font-bold text-slate-900 hover:text-blue-700 hover:underline transition-colors line-clamp-1 cursor-pointer"
                            title="คลิกเพื่อดูตัวอย่างข่าว"
                          >
                            {row.title}
                          </button>
                          <p className="text-[13px] text-slate-500 line-clamp-1 mt-0.5">
                            {row.summary}
                          </p>
                          <div className="flex items-center gap-2 mt-1.5 text-slate-500 font-mono text-[11px]">
                            <span className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-[13px]">
                                person
                              </span>
                              {row.author}
                            </span>
                            <span>•</span>
                            <span>{row.categoryLabel}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1 items-start">
                        {isHomey ? (
                          <span
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs font-bold"
                            style={{
                              backgroundColor: "#f0f9ff",
                              color: "#0369a1",
                              border: "1px solid #bae6fd",
                            }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: "#0284c7" }}
                            />
                            {row.serviceBadgeText}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs font-bold bg-[#fdf2f4] text-[#800020] border border-[#f8d7da]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#800020]" />
                            {row.serviceBadgeText}
                          </span>
                        )}
                        <span
                          className="font-mono text-[11px] font-medium"
                          style={{
                            color: isHomey ? "#0284c7" : "#8e0f28",
                          }}
                        >
                          {row.serviceSubText}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      {isPublished ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-900 text-xs font-bold">
                          <span className="w-2 h-2 rounded-full bg-blue-600" />
                          เผยแพร่แล้ว
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                          <span className="w-2 h-2 rounded-full bg-slate-500" />
                          ฉบับร่าง
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-[13px] text-slate-900 font-medium">
                          {row.dateLabel}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">
                          {row.timeLabel}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="flex flex-col items-end">
                        <span className="font-mono text-sm font-bold text-slate-900">
                          {(row.views || 0).toLocaleString()}
                        </span>
                        <span
                          className={`font-mono text-[11px] ${
                            isPublished ? "text-blue-600" : "text-slate-400"
                          }`}
                        >
                          {isPublished ? "ยอดวิวสูง" : "ฉบับร่าง"}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(row)}
                          title={
                            isPublished
                              ? "เปลี่ยนเป็นฉบับร่าง (ซ่อนจากหน้าเว็บ)"
                              : "เผยแพร่ข่าวขึ้นหน้าเว็บ"
                          }
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isPublished
                              ? "text-slate-500 hover:text-amber-600 hover:bg-amber-50"
                              : "text-amber-600 hover:text-blue-600 hover:bg-blue-50"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            {isPublished ? "visibility" : "visibility_off"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(row)}
                          title="แก้ไขเนื้อหาข่าว"
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            edit
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteRow(row)}
                          title="ลบบทความ"
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredArticles.length === 0 && (
            <div className="py-12 px-4 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-3">
                <span className="material-symbols-outlined text-[24px]">
                  find_in_page
                </span>
              </div>
              <h4 className="text-[16px] text-slate-900 font-semibold">
                ไม่พบบทความข่าวสารที่ตรงกับเงื่อนไข
              </h4>
              <p className="text-[13px] text-slate-500 mt-1 max-w-sm">
                กรุณาปรับเปลี่ยนคำค้นหา หรือเลือกหัวข้อข่าวและสถานะอื่นเพื่อแสดงผลข้อมูล
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[13px] font-medium transition-colors cursor-pointer"
              >
                ล้างตัวกรองทั้งหมด
              </button>
            </div>
          )}
        </div>

        {/* Table Footer */}
        <div className="p-4 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 border-t border-slate-200/60">
          <div>
            แสดง{" "}
            <strong className="text-slate-900 font-medium">
              {filteredArticles.length === 0
                ? 0
                : `1 - ${filteredArticles.length}`}
            </strong>{" "}
            จากทั้งหมด{" "}
            <strong className="text-slate-900 font-medium">
              {articles.length}
            </strong>{" "}
            รายการ
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="w-8 h-8 rounded-lg bg-blue-600 text-white text-[13px] font-bold shadow-sm cursor-pointer"
            >
              1
            </button>
          </div>
        </div>
      </section>

      {/* Quick System Guidance */}
      <section className="bg-slate-100/80 p-4 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]">info</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] font-bold text-slate-900">
              แนวทางการจัดหมวดหมู่และเผยแพร่ข่าวสาร
            </span>
            <p className="text-[13px] text-slate-600">
              เนื้อหาแต่ละบทความจะถูกเชื่อมโยงไปยังหน้าบริการหรือผลิตภัณฑ์ที่ระบุโดยอัตโนมัติ ตรวจสอบความถูกต้องก่อนกดเผยแพร่
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onNavigateAddNews}
          className="px-4 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold shrink-0 shadow-sm transition-colors border border-slate-200 cursor-pointer"
        >
          สร้างบทความใหม่
        </button>
      </section>

      {/* Edit Modal */}
      {editingItem && (
        <div
          onClick={() => setEditingItem(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-semibold text-blue-600">
                  {editingItem.code} · {editingItem.dateLabel}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                  แก้ไขเนื้อหาข่าวสาร
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  หัวข้อข่าวสาร
                </label>
                <input
                  type="text"
                  required
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    กลุ่มผลิตภัณฑ์ / บริการ
                  </label>
                  <select
                    value={editForm.service}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        service: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="ABC Homey">ABC Homey</option>
                    <option value="Corporate">ข่าวของบริษัท</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    หมวดหมู่
                  </label>
                  <input
                    type="text"
                    value={editForm.categoryLabel}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        categoryLabel: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    สถานะ
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        status: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="published">เผยแพร่แล้ว</option>
                    <option value="draft">ฉบับร่าง</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ผู้เขียน
                </label>
                <input
                  type="text"
                  value={editForm.author}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, author: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  สรุปย่อข่าว
                </label>
                <textarea
                  rows={2}
                  value={editForm.summary}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      summary: e.target.value,
                    }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  เนื้อหาข่าวฉบับเต็ม
                </label>
                <textarea
                  rows={4}
                  value={editForm.content}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      content: e.target.value,
                    }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  รูปภาพหน้าปก (URL หรืออัปโหลดไฟล์)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={editForm.image}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        image: e.target.value,
                      }))
                    }
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer shrink-0">
                    <span className="material-symbols-outlined text-[16px]">
                      upload
                    </span>
                    <span>เลือกรูป</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleEditImageFile}
                      className="hidden"
                    />
                  </label>
                </div>
                {editForm.image && (
                  <div className="w-36 h-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                    <img
                      src={editForm.image}
                      alt="ตัวอย่างรูป"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl border border-slate-200 max-h-[88vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-semibold text-blue-600">
                  {previewItem.categoryLabel} · {previewItem.dateLabel} (
                  {previewItem.timeLabel})
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  {previewItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {previewItem.image && (
              <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={previewItem.image}
                  alt={previewItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-2 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              <p className="font-semibold text-slate-900">
                {previewItem.summary}
              </p>
              <p>{previewItem.content}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>
                ผู้เขียน: {previewItem.author} | บริการ:{" "}
                {previewItem.serviceBadgeText}
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-white font-medium hover:bg-slate-900 cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}