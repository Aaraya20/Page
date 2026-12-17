import React, { useState, useEffect, useCallback } from "react";

const initialSeedInquiries = [
  {
    id: "seed-050",
    code: "050",
    date: "28 ต.ค. 2569",
    time: "14:15 น.",
    isNew: true,
    source: "Contact Us",
    name: "คุณสมชาย ใจดี",
    org: "บจก. นวัตกรรมล้านนา",
    role: "ผู้จัดการทั่วไป",
    email: "somchai@lannainno.co.th",
    phone: "081-234-5678",
    topic: "ขอคำปรึกษาและติดตั้งระบบ IoT ประหยัดพลังงาน",
    subTopic: "ติดต่อทั่วไป / นัดหมาย",
    message:
      "สนใจให้ทีมวิศวกร The 8th Floor เข้าสำรวจหน้างานอาคารสำนักงานและโรงงาน เพื่อประเมินงบประมาณ",
    address: "232/13 ม.3 ต.สันผักหวาน อ.หางดง จ.เชียงใหม่ 50230",
    status: "รอติดต่อกลับ",
  },
  {
    id: "seed-049",
    code: "049",
    date: "28 ต.ค. 2569",
    time: "12:05 น.",
    isNew: true,
    source: "ABC Homey",
    name: "คุณพัชราภรณ์ วงศ์สถิตย์",
    org: "บจก. กรีน สมาร์ท ลิฟวิ่ง",
    role: "กก.ผจก.ฝ่ายปฏิบัติการ",
    email: "patchara@greensmart.co.th",
    phone: "081-888-9922",
    topic: "ขอใบเสนอราคาติดตั้งระบบในโครงการจัดสรร",
    subTopic: "จำนวน: 45 หลัง",
    message:
      "สนใจติดตั้งระบบ IoT สำหรับบ้านเดี่ยว Smart Home ประมาณ 45 หลังคาเรือน ต้องการนัดเข้าสำรวจหน้างาน",
    address: "155/8 ถ.ศิริมังคลาจารย์ ต.สุเทพ อ.เมือง จ.เชียงใหม่ 50200",
    status: "รอติดต่อกลับ",
  },
  {
    id: "seed-048",
    code: "048",
    date: "28 ต.ค. 2569",
    time: "09:45 น.",
    isNew: false,
    source: "ABC Homey",
    name: "คุณวิภาดา จิตตรง",
    org: "โครงการบ้านสิริวิลล์ หนองฮ่อ",
    role: "ผู้จัดการโครงการ",
    email: "wipada.siri@gmail.com",
    phone: "089-987-6543",
    topic: "ปรึกษาการวางระบบไฟและเซ็นเซอร์ประตู",
    subTopic: "จำนวน: 20 หลัง",
    message:
      "ต้องการออกแบบแพ็กเกจติดตั้งร่วมกับบ้านพร้อมโอน 20 หลัง ขอตัวอย่างโบรชัวร์และใบเสนอราคาทางการ",
    address: "88/12 ม.2 ต.ช้างเผือก อ.เมือง จ.เชียงใหม่ 50300",
    status: "กำลังดำเนินการ",
  },
  {
    id: "seed-047",
    code: "047",
    date: "27 ต.ค. 2569",
    time: "15:30 น.",
    isNew: false,
    source: "Contact Us",
    name: "คุณเอกชัย ศิริปัญญา",
    org: "บจก. ล้านนา พรอพเพอร์ตี้",
    role: "ผอ.ฝ่ายจัดซื้อ",
    email: "ekkachai@lannaproperty.co.th",
    phone: "086-455-7890",
    topic: "ขอความร่วมมือพาร์ทเนอร์ & ประชุม",
    subTopic: "ติดต่อทั่วไป / นัดหมาย",
    message:
      "ต้องการนัดพบเพื่อหารือแนวทางร่วมมือติดตั้งโซลูชันอัจฉริยะในคอนโดมิเนียมและโครงการใหม่ประจำปีหน้า",
    address: "สนง.ใหญ่ ถ.ซุปเปอร์ไฮเวย์ อ.เมือง จ.เชียงใหม่",
    status: "ปิดการขายแล้ว",
  },
  {
    id: "seed-046",
    code: "046",
    date: "26 ต.ค. 2569",
    time: "16:40 น.",
    isNew: false,
    source: "Contact Us",
    name: "คุณมนัสวีร์ โชควัฒนา",
    org: "-",
    role: "เจ้าของบ้าน / บุคคลทั่วไป",
    email: "manatsawee.c@gmail.com",
    phone: "082-190-4433",
    topic: "สอบถามข้อมูลการติดตั้งบ้านเดี่ยว 1 หลัง",
    subTopic: "สอบถามข้อมูลบริการ",
    message:
      "สอบถามว่ามีทีมช่างบริการติดตั้งในโซนสันทรายหรือไม่ และขอทราบงบประมาณเบื้องต้น",
    address: "อ.สันทราย จ.เชียงใหม่",
    status: "ยกเลิก / ไม่ผ่าน",
  },
];

function parseStoredInquiry(item, idx) {
  const rawDate = item.timestamp || item.date || "24 พ.ย. 2569 11:13 น.";
  const parts = rawDate.split(" ");
  const hasTime = parts.length >= 4 && parts[parts.length - 1] === "น.";
  const datePart = hasTime ? parts.slice(0, 3).join(" ") : rawDate;
  const timePart = hasTime
    ? parts.slice(3).join(" ")
    : item.time || "11:13 น.";

  const srcStr = String(item.source || "Contact Us");
  const normalizedSource = srcStr.includes("Homey")
    ? "ABC Homey"
    : "Contact Us";

  return {
    id: item.id || `storage-${idx}-${Date.now()}`,
    code: item.code || String(51 + idx).padStart(3, "0"),
    date: datePart,
    time: timePart,
    isNew: true,
    source: normalizedSource,
    name: item.name || "ผู้ติดต่อจากเว็บไซต์",
    org: item.org || item.company || "-",
    role: item.role || item.position || "ผู้ติดต่อทั่วไป",
    email: item.email || "-",
    phone: item.phone || "-",
    topic: item.topic || "ติดต่อสอบถามทั่วไป",
    subTopic: item.subTopic || normalizedSource,
    message: item.message || "-",
    address: item.address || "-",
    status: item.status || "รอติดต่อกลับ",
    fromStorage: true,
  };
}

function loadCombinedInquiries() {
  let storedRows = [];
  try {
    const raw = localStorage.getItem("the8thfloor_inquiries");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        storedRows = parsed.map(parseStoredInquiry);
      }
    }
  } catch (err) {
    console.error("Failed to parse inquiries from localStorage:", err);
  }
  return [...storedRows, ...initialSeedInquiries];
}

const statusOptions = [
  {
    value: "pending",
    label: "รอติดต่อกลับ",
    btnClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
    rowClass: "bg-amber-50/55 hover:bg-amber-50/90",
  },
  {
    value: "progress",
    label: "กำลังดำเนินการ",
    btnClass: "bg-blue-50 text-blue-700 border-blue-200",
    dotClass: "bg-blue-600",
    rowClass: "bg-blue-50/55 hover:bg-blue-50/90",
  },
  {
    value: "completed",
    label: "ปิดการขายแล้ว",
    btnClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotClass: "bg-emerald-500",
    rowClass: "bg-emerald-50/55 hover:bg-emerald-50/90",
  },
  {
    value: "cancelled",
    label: "ยกเลิก / ไม่ผ่าน",
    btnClass: "bg-slate-100 text-slate-600 border-slate-300",
    dotClass: "bg-slate-400",
    rowClass: "bg-slate-100/75 hover:bg-slate-100",
  },
];

export default function InquiriesTab({ onBackOverview }) {
  const [rows, setRows] = useState(() => loadCombinedInquiries());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [statusFilterLabel, setStatusFilterLabel] = useState("สถานะทั้งหมด");
  const [isStatusFilterOpen, setIsStatusFilterOpen] = useState(false);
  const [serviceFilter, setServiceFilter] = useState("all");
  const [openRowDropdownId, setOpenRowDropdownId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [toastMessage, setToastMessage] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    name: "",
    org: "",
    role: "",
    email: "",
    phone: "",
    source: "Contact Us",
    topic: "",
    message: "",
    address: "",
  });

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? "" : prev));
    }, 2600);
  }, []);

  const syncFromStorage = useCallback(
    (notifyNew = false) => {
      setRows(loadCombinedInquiries());
      if (notifyNew) {
        showToast("ดึงข้อมูลจากแบบฟอร์มหน้าเว็บเรียบร้อยแล้ว");
      }
    },
    [showToast]
  );

  useEffect(() => {
    const handleCustomAdd = () => syncFromStorage(false);
    const handleStorageChange = (e) => {
      if (e.key === "the8thfloor_inquiries") {
        syncFromStorage(true);
      }
    };
    window.addEventListener("the8thfloor_inquiry_added", handleCustomAdd);
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("the8thfloor_inquiry_added", handleCustomAdd);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [syncFromStorage]);

  useEffect(() => {
    const handleDocClick = (e) => {
      if (!e.target.closest("[data-status-filter-box]")) {
        setIsStatusFilterOpen(false);
      }
      if (!e.target.closest("[data-row-status-box]")) {
        setOpenRowDropdownId(null);
      }
    };
    document.addEventListener("click", handleDocClick);
    return () => document.removeEventListener("click", handleDocClick);
  }, []);

  const persistStorageStatus = (rowId, nextStatusLabel) => {
    try {
      const raw = localStorage.getItem("the8thfloor_inquiries");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      const updated = parsed.map((item) =>
        item.id === rowId ? { ...item, status: nextStatusLabel } : item
      );
      localStorage.setItem("the8thfloor_inquiries", JSON.stringify(updated));
    } catch (err) {
      console.error("Failed to persist inquiry status:", err);
    }
  };

  const handleSelectRowStatus = (row, label) => {
    setRows((prev) =>
      prev.map((r) => (r.id === row.id ? { ...r, status: label } : r))
    );
    if (row.fromStorage) {
      persistStorageStatus(row.id, label);
    }
    setOpenRowDropdownId(null);
    showToast(`เปลี่ยนสถานะเป็น ${label} สำเร็จ`);
  };

  const handleExportCsv = () => {
    const headers = [
      "รหัส",
      "วันที่",
      "เวลา",
      "แหล่งที่มา",
      "ชื่อ-นามสกุล",
      "หน่วยงาน",
      "ตำแหน่ง",
      "อีเมล",
      "เบอร์โทรศัพท์",
      "เรื่องที่ติดต่อ",
      "ข้อความ",
      "ที่อยู่",
      "สถานะ",
    ];
    const lines = filteredRows.map((r) =>
      [
        r.code,
        `"${r.date}"`,
        `"${r.time}"`,
        `"${r.source}"`,
        `"${String(r.name).replace(/"/g, '""')}"`,
        `"${String(r.org).replace(/"/g, '""')}"`,
        `"${String(r.role).replace(/"/g, '""')}"`,
        `"${r.email}"`,
        `"${r.phone}"`,
        `"${String(r.topic).replace(/"/g, '""')}"`,
        `"${String(r.message).replace(/"/g, '""')}"`,
        `"${String(r.address).replace(/"/g, '""')}"`,
        `"${r.status}"`,
      ].join(",")
    );
    const csv = "\uFEFF" + [headers.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "the8thfloor-inquiries.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("ส่งออกข้อมูล CSV สำเร็จ");
  };

  const handleCreateLead = (e) => {
    e.preventDefault();
    if (!newLead.name.trim() || !newLead.phone.trim()) return;

    const now = new Date();
    const thaiMonths = [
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
    const dateStr = `${now.getDate()} ${thaiMonths[now.getMonth()]} ${
      now.getFullYear() + 543
    }`;
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")} น.`;

    const created = {
      id: Date.now(),
      code: String(rows.length + 46).padStart(3, "0"),
      date: dateStr,
      time: timeStr,
      isNew: true,
      source: newLead.source || "Contact Us",
      name: newLead.name.trim(),
      org: newLead.org.trim() || "-",
      role: newLead.role.trim() || "ผู้ติดต่อทั่วไป",
      email: newLead.email.trim() || "-",
      phone: newLead.phone.trim(),
      topic: newLead.topic.trim() || "ติดต่อสอบถามทั่วไป",
      subTopic: "บันทึกโดยผู้ดูแลระบบ",
      message: newLead.message.trim() || "-",
      address: newLead.address.trim() || "-",
      status: "รอติดต่อกลับ",
      fromStorage: true,
    };

    try {
      const raw = localStorage.getItem("the8thfloor_inquiries");
      const currentStorage = raw ? JSON.parse(raw) : [];
      const nextStorage = Array.isArray(currentStorage)
        ? [created, ...currentStorage]
        : [created];
      localStorage.setItem("the8thfloor_inquiries", JSON.stringify(nextStorage));
      window.dispatchEvent(
        new CustomEvent("the8thfloor_inquiry_added", { detail: created })
      );
    } catch (err) {
      console.error("Failed to save new lead:", err);
    }

    setRows((prev) => [created, ...prev]);
    setNewLead({
      name: "",
      org: "",
      role: "",
      email: "",
      phone: "",
      source: "Contact Us",
      topic: "",
      message: "",
      address: "",
    });
    setIsAddModalOpen(false);
    showToast("เพิ่มรายการติดต่อใหม่เรียบร้อยแล้ว");
  };

  const totalCount = rows.length;
  const pendingCount = rows.filter((r) => r.status === "รอติดต่อกลับ").length;
  const progressCount = rows.filter((r) => r.status === "กำลังดำเนินการ").length;
  const completedCount = rows.filter((r) => r.status === "ปิดการขายแล้ว").length;

  const pctPending =
    totalCount > 0 ? ((pendingCount / totalCount) * 100).toFixed(1) : "0.0";
  const pctProgress =
    totalCount > 0 ? ((progressCount / totalCount) * 100).toFixed(1) : "0.0";
  const pctCompleted =
    totalCount > 0 ? ((completedCount / totalCount) * 100).toFixed(1) : "0.0";

  const filteredRows = rows.filter((r) => {
    const matchSource =
      serviceFilter === "all" || r.source.includes(serviceFilter);
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      [
        r.name,
        r.org,
        r.role,
        r.email,
        r.phone,
        r.topic,
        r.message,
        r.address,
        r.code,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    return matchSource && matchStatus && matchSearch;
  });

  const handleBulkStatusChange = (newStatus) => {
    if (selectedIds.length === 0) return;
    const idSet = new Set(selectedIds);
    setRows((prev) =>
      prev.map((row) =>
        idSet.has(row.id) ? { ...row, status: newStatus, isNew: false } : row
      )
    );
    try {
      const raw = localStorage.getItem("the8thfloor_inquiries");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const updated = parsed.map((item) =>
            idSet.has(item.id)
              ? { ...item, status: newStatus, isNew: false }
              : item
          );
          localStorage.setItem("the8thfloor_inquiries", JSON.stringify(updated));
        }
      }
    } catch (err) {
      console.error("Failed to bulk update inquiries:", err);
    }
    setSelectedIds([]);
    showToast(`อัปเดตสถานะ ${idSet.size} รายการเป็น "${newStatus}" แล้ว`);
  };

  const toggleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(filteredRows.map((r) => r.id));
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
    <div className="space-y-6 pb-6">
      {/* Header / Breadcrumbs & Action Area */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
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
          <span>บริการ &amp; ลูกค้า</span>
          <span className="material-symbols-outlined text-[14px]">
            chevron_right
          </span>
          <span className="text-blue-600 font-semibold">
            ข้อมูลติดต่อสอบถาม
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              ข้อมูลติดต่อสอบถาม (Customer Inquiries)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl">
              รายการข้อมูลผู้ติดต่อและขอรับคำปรึกษา/ติดตั้งระบบจากหน้าเว็บไซต์ บันทึกข้อมูลที่ผู้ติดต่อกรอกเข้ามาแบบ Spreadsheet / Excel
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
            <button
              type="button"
              onClick={() => syncFromStorage(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-medium rounded-lg border border-emerald-200 transition-colors shadow-xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">sync</span>
              <span>ดึงข้อมูลจากแบบฟอร์มหน้าเว็บ</span>
              <span className="bg-emerald-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                ใหม่
              </span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3.5 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs sm:text-sm font-medium flex items-center gap-1.5 shadow-xs hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                download
              </span>
              <span>ส่งออกข้อมูล (CSV)</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-xs hover:bg-blue-700 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                add_circle
              </span>
              <span>เพิ่มรายการติดต่อใหม่</span>
            </button>
          </div>
        </div>
      </section>

      {/* Metric KPI Indicators */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white shadow-xs flex flex-col justify-between relative overflow-hidden group hover:shadow transition-shadow border border-slate-200">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                ข้อความติดต่อทั้งหมด
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                {totalCount}{" "}
                <span className="text-xs font-normal text-slate-500">
                  รายการ
                </span>
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined text-[22px]">
                chat_bubble_outline
              </span>
            </div>
          </div>
          <div className="mt-2 pt-1 flex items-center justify-between text-slate-500 text-[13px]">
            <span className="flex items-center gap-1.5 text-slate-700 font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              รวมทุกสถานะ (All)
            </span>
            <span className="font-mono font-bold text-blue-600">100%</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100">
            <div className="h-full bg-blue-600 w-full transition-all duration-300" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white shadow-xs flex flex-col justify-between relative overflow-hidden group hover:shadow transition-shadow border border-slate-200">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                รอติดต่อกลับ
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-amber-600 mt-1">
                {pendingCount}{" "}
                <span className="text-xs font-normal text-slate-500">
                  รายการ
                </span>
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <span className="material-symbols-outlined text-[22px]">
                schedule
              </span>
            </div>
          </div>
          <div className="mt-2 pt-1 flex items-center justify-between text-slate-500 text-[13px]">
            <span className="flex items-center gap-1.5 text-amber-700 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              ดำเนินการใน 24 ชม.
            </span>
            <span className="font-mono text-amber-700 font-bold">
              {pctPending}%
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100">
            <div
              className="h-full bg-amber-500 transition-all duration-300"
              style={{ width: `${pctPending}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white shadow-xs flex flex-col justify-between relative overflow-hidden group hover:shadow transition-shadow border border-slate-200">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                กำลังดำเนินการ
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-blue-600 mt-1">
                {progressCount}{" "}
                <span className="text-xs font-normal text-slate-500">
                  รายการ
                </span>
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined text-[22px]">
                autorenew
              </span>
            </div>
          </div>
          <div className="mt-2 pt-1 flex items-center justify-between text-slate-500 text-[13px]">
            <span className="flex items-center gap-1.5 text-blue-700 font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              นัดหมายดูหน้างาน/เสนอราคา
            </span>
            <span className="font-mono text-blue-700 font-bold">
              {pctProgress}%
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${pctProgress}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white shadow-xs flex flex-col justify-between relative overflow-hidden group hover:shadow transition-shadow border border-slate-200">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                ปิดการขายแล้ว
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-emerald-600 mt-1">
                {completedCount}{" "}
                <span className="text-xs font-normal text-slate-500">
                  รายการ
                </span>
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <span className="material-symbols-outlined text-[22px]">
                check_circle
              </span>
            </div>
          </div>
          <div className="mt-2 pt-1 flex items-center justify-between text-slate-500 text-[13px]">
            <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              สำเร็จเรียบร้อย
            </span>
            <span className="font-mono text-emerald-600 font-bold">
              {pctCompleted}%
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${pctCompleted}%` }}
            />
          </div>
        </div>
      </section>

      {/* Filter Bar & Segmented Pill Controls */}
      <section className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 flex flex-col gap-4 relative">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[260px]">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาด้วยชื่อ-นามสกุล, เบอร์โทร, บริษัท, หรือเรื่องที่ติดต่อ..."
              className="w-full h-11 pl-11 pr-4 bg-slate-50 rounded-lg text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white border border-slate-200"
            />
          </div>

          <div className="relative inline-block text-left" data-status-filter-box>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsStatusFilterOpen((prev) => !prev);
              }}
              className="h-11 px-3.5 bg-slate-50 rounded-lg text-xs sm:text-sm text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-white focus:outline-none font-medium flex items-center justify-between gap-2 min-w-[160px] transition-colors cursor-pointer"
            >
              <span className="truncate">{statusFilterLabel}</span>
              <span
                className={`material-symbols-outlined text-slate-400 text-[18px] transition-transform duration-200 ${
                  isStatusFilterOpen ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>

            {isStatusFilterOpen && (
              <div className="w-52 bg-white rounded-lg border border-slate-200 shadow-lg py-1 text-xs divide-y divide-slate-100 absolute top-full right-0 mt-1 z-50">
                <div className="py-1">
                  {[
                    {
                      val: "all",
                      label: "สถานะทั้งหมด",
                      dot: "bg-slate-400",
                    },
                    {
                      val: "รอติดต่อกลับ",
                      label: "รอติดต่อกลับ",
                      dot: "bg-amber-500",
                    },
                    {
                      val: "กำลังดำเนินการ",
                      label: "กำลังดำเนินการ",
                      dot: "bg-blue-600",
                    },
                    {
                      val: "ปิดการขายแล้ว",
                      label: "ปิดการขายแล้ว",
                      dot: "bg-emerald-500",
                    },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => {
                        setStatusFilter(opt.val);
                        setStatusFilterLabel(opt.label);
                        setIsStatusFilterOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2 text-slate-700 hover:bg-slate-50 transition-colors text-left font-medium cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${opt.dot}`} />
                        <span>{opt.label}</span>
                      </div>
                      {statusFilter === opt.val && (
                        <span className="material-symbols-outlined text-[16px] text-blue-600">
                          check
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
          <span className="text-xs font-semibold text-slate-500 uppercase mr-1 shrink-0">
            แหล่งที่มา/ฟอร์ม:
          </span>

          <button
            type="button"
            onClick={() => setServiceFilter("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer ${
              serviceFilter === "all"
                ? "bg-blue-600 text-white shadow-xs"
                : "bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            ทั้งหมด (All)
          </button>

          <button
            type="button"
            onClick={() => setServiceFilter("ABC Homey")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer ${
              serviceFilter === "ABC Homey"
                ? "bg-blue-600 text-white shadow-xs"
                : "bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-sky-500" />
            ABC Homey (ฟอร์ม Service)
          </button>

          <button
            type="button"
            onClick={() => setServiceFilter("Contact Us")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer ${
              serviceFilter === "Contact Us"
                ? "bg-blue-600 text-white shadow-xs"
                : "bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            หน้าติดต่อเรา (Contact Us)
          </button>
        </div>
      </section>

      {/* Customer Inquiries Spreadsheet Data Table */}
      <section className="bg-white rounded-xl shadow-xs border border-slate-200 flex flex-col relative">
        {selectedIds.length > 0 && (
          <div className="px-4 py-2.5 bg-blue-50 border-b border-blue-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-blue-900">
              เลือกอยู่ {selectedIds.length} รายการ
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {statusOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleBulkStatusChange(opt.label)}
                  className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold cursor-pointer ${opt.btnClass}`}
                >
                  ตั้งเป็น: {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                <th className="py-3.5 px-3 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={
                      filteredRows.length > 0 &&
                      selectedIds.length === filteredRows.length
                    }
                    onChange={(e) => toggleSelectAll(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer w-4 h-4"
                  />
                </th>
                <th className="py-3.5 px-3 whitespace-nowrap">วันเวลาที่ติดต่อ</th>
                <th className="py-3.5 px-3 whitespace-nowrap">
                  แหล่งที่มา / ฟอร์ม
                </th>
                <th className="py-3.5 px-3 min-w-[160px] whitespace-nowrap">
                  ชื่อ-นามสกุล
                </th>
                <th className="py-3.5 px-3 min-w-[180px] whitespace-nowrap">
                  หน่วยงาน / ตำแหน่ง
                </th>
                <th className="py-3.5 px-3 min-w-[170px] whitespace-nowrap">
                  อีเมล
                </th>
                <th className="py-3.5 px-3 min-w-[130px] whitespace-nowrap">
                  เบอร์โทรศัพท์
                </th>
                <th className="py-3.5 px-3 min-w-[190px] whitespace-nowrap">
                  เรื่องที่ติดต่อ / บริการ
                </th>
                <th className="py-3.5 px-3 min-w-[220px]">
                  ข้อความเพิ่มเติม / รายละเอียด
                </th>
                <th className="py-3.5 px-3 min-w-[190px]">
                  ที่อยู่ / สถานที่ติดตั้ง / จังหวัด
                </th>
                <th className="py-3.5 px-3 text-center whitespace-nowrap">
                  สถานะ
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredRows.map((row) => {
                const currentStatusObj =
                  statusOptions.find((s) => s.label === row.status) ||
                  statusOptions[0];
                const isHomey = row.source.includes("ABC Homey");
                const isDropdownOpen = openRowDropdownId === row.id;

                return (
                  <tr
                    key={row.id}
                    className={`transition-colors group ${
                      currentStatusObj.rowClass
                    } ${isDropdownOpen ? "relative z-40" : ""}`}
                  >
                    <td className="py-3.5 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(row.id)}
                        onChange={() => toggleSelectRow(row.id)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer w-4 h-4"
                      />
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-900 font-semibold text-xs">
                            {row.date}
                          </span>
                          {row.isNew && (
                            <span className="px-1.5 py-0.5 rounded bg-rose-500 text-white text-[10px] font-bold uppercase animate-pulse">
                              ใหม่
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[11px] text-slate-500">
                          {row.time}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      {isHomey ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-bold bg-sky-50 text-sky-900 border border-sky-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                          ABC Homey
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-bold bg-[#800020]/10 text-[#800020] border border-[#800020]/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                          Contact Us
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded flex items-center justify-center font-mono text-[10px] font-bold border shrink-0 ${
                            isHomey
                              ? "bg-sky-50 text-sky-700 border-sky-100"
                              : "bg-rose-50 text-rose-700 border-rose-100"
                          }`}
                        >
                          {row.code}
                        </span>
                        <span className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {row.name}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span
                          className={
                            row.org === "-"
                              ? "text-slate-400 italic text-xs"
                              : "text-slate-900 font-medium"
                          }
                        >
                          {row.org}
                        </span>
                        <span className="text-[11px] text-slate-500 mt-0.5">
                          {row.role}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span className="font-mono text-[11px] text-slate-700 select-all">
                        {row.email}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span className="font-mono text-xs font-semibold text-slate-800 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px] text-blue-600">
                          call
                        </span>
                        {row.phone}
                      </span>
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="font-semibold text-slate-900 block leading-snug">
                        {row.topic}
                      </span>
                      <span
                        className={`inline-block px-1.5 py-0.5 mt-1 rounded text-[10px] border ${
                          isHomey
                            ? "bg-blue-50 text-blue-700 border-blue-100 font-mono"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {row.subTopic}
                      </span>
                    </td>

                    <td className="py-3.5 px-3">
                      <p className="text-[11px] text-slate-600 leading-relaxed max-w-xs">
                        {row.message}
                      </p>
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="flex items-start gap-1 text-[11px] text-slate-600">
                        <span className="material-symbols-outlined text-[15px] text-slate-400 shrink-0">
                          location_on
                        </span>
                        <span>{row.address}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                      <div
                        className="relative inline-block text-left"
                        data-row-status-box
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenRowDropdownId((prev) =>
                              prev === row.id ? null : row.id
                            );
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border hover:border-slate-300 shadow-xs transition-all cursor-pointer ${currentStatusObj.btnClass}`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${currentStatusObj.dotClass}`}
                          />
                          <span>{row.status}</span>
                          <span
                            className={`material-symbols-outlined text-[16px] text-slate-500 transition-transform ${
                              isDropdownOpen ? "rotate-180" : ""
                            }`}
                          >
                            expand_more
                          </span>
                        </button>

                        {isDropdownOpen && (
                          <div className="absolute top-full mt-1.5 right-0 z-50 w-44 bg-white rounded-lg border border-slate-200 shadow-2xl py-1 text-xs divide-y divide-slate-100">
                            {statusOptions.map((opt) => (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() =>
                                  handleSelectRowStatus(row, opt.label)
                                }
                                className="w-full flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                              >
                                <span
                                  className={`w-2 h-2 rounded-full shrink-0 ${opt.dotClass}`}
                                />
                                <span className="font-medium">{opt.label}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span>
              แสดง{" "}
              <strong className="text-slate-900 font-semibold">
                {filteredRows.length === 0 ? 0 : `1 - ${filteredRows.length}`}
              </strong>{" "}
              จากทั้งหมด{" "}
              <strong className="text-slate-900 font-semibold">
                {totalCount}
              </strong>{" "}
              รายการ
            </span>
          </div>
          <div className="flex items-center gap-1 font-mono">
            <button
              type="button"
              className="w-8 h-8 rounded-lg bg-blue-600 text-white font-semibold text-xs shadow-xs"
            >
              1
            </button>
          </div>
        </div>
      </section>

      {/* Quick System Guidance */}
      <section className="bg-blue-50/70 border border-blue-200 p-4 rounded-xl shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 text-blue-600">
            <span className="material-symbols-outlined text-[22px]">info</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-900">
              ระบบจัดเก็บข้อมูลผู้ติดต่อผ่านฟอร์มหน้าเว็บไซต์อัตโนมัติ
            </span>
            <p className="text-xs text-slate-600">
              ข้อมูลจะถูกบันทึกลงใน localStorage แบบ Real-time และสามารถดาวน์โหลดในรูปแบบ CSV เพื่อนำไปใช้งานต่อในระบบ ERP หรือ CRM ได้ทันที
            </p>
          </div>
        </div>
      </section>

      {/* Add Lead Modal */}
      {isAddModalOpen && (
        <div
          onClick={() => setIsAddModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                เพิ่มรายการติดต่อใหม่
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ชื่อ-นามสกุล *
                  </label>
                  <input
                    type="text"
                    required
                    value={newLead.name}
                    onChange={(e) =>
                      setNewLead({ ...newLead, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    เบอร์โทรศัพท์ *
                  </label>
                  <input
                    type="tel"
                    required
                    value={newLead.phone}
                    onChange={(e) =>
                      setNewLead({ ...newLead, phone: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    หน่วยงาน / บริษัท
                  </label>
                  <input
                    type="text"
                    value={newLead.org}
                    onChange={(e) =>
                      setNewLead({ ...newLead, org: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    แหล่งที่มา / ฟอร์ม
                  </label>
                  <select
                    value={newLead.source}
                    onChange={(e) =>
                      setNewLead({ ...newLead, source: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
                  >
                    <option value="Contact Us">Contact Us</option>
                    <option value="ABC Homey">ABC Homey</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    อีเมล
                  </label>
                  <input
                    type="email"
                    value={newLead.email}
                    onChange={(e) =>
                      setNewLead({ ...newLead, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    เรื่องที่ติดต่อ
                  </label>
                  <input
                    type="text"
                    value={newLead.topic}
                    onChange={(e) =>
                      setNewLead({ ...newLead, topic: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ที่อยู่ / สถานที่ติดตั้ง
                </label>
                <input
                  type="text"
                  value={newLead.address}
                  onChange={(e) =>
                    setNewLead({ ...newLead, address: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ข้อความเพิ่มเติม
                </label>
                <textarea
                  rows="3"
                  value={newLead.message}
                  onChange={(e) =>
                    setNewLead({ ...newLead, message: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  บันทึกรายการ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2.5 text-xs font-medium">
          <span className="material-symbols-outlined text-emerald-400 text-[18px]">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}