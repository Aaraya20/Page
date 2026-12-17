import React, { useState, useEffect, useCallback, useRef } from "react";
import AddNewsTab from "./AddNewsTab";
import NewsHistoryTab from "./NewsHistoryTab";
import InquiriesTab from "./InquiriesTab";

const ANALYTICS_RANGES = [
  {
    key: "30d",
    label: "1 – 31 ต.ค. 2569",
    shortDesc: "รายเดือน (31 วัน)",
    prevLabel: "31 ส.ค. – 30 ก.ย. 2569",
    totalViews: "24,860",
    prevViewsText: "จาก 22,039 ครั้งในช่วงก่อนหน้า",
    changeText: "↑ 12.8%",
    isPositive: true,
    homeyCurrent: "2,760",
    homeyPrev: "2,500",
    homeyChange: "+10.4%",
    homeyPositive: true,
    xLabels: ["1 ต.ค.", "6 ต.ค.", "11 ต.ค.", "16 ต.ค.", "21 ต.ค.", "26 ต.ค.", "31 ต.ค."],
    prevPath:
      "M 30,135 L 55,128 L 85,125 L 115,130 L 140,118 L 168,124 L 195,138 L 222,122 L 250,115 L 278,128 L 305,108 L 332,130 L 360,115 L 388,124 L 415,102 L 442,120 L 470,126 L 498,112 L 525,106",
    currPath:
      "M 30,130 L 55,123 L 85,130 L 115,115 L 140,105 L 168,110 L 195,132 L 222,125 L 250,120 L 278,127 L 305,112 L 332,118 L 360,108 L 388,122 L 415,115 L 442,124 L 470,98 L 498,108 L 525,95",
  },
  {
    key: "7d-0",
    label: "25 – 31 ต.ค. 2569",
    shortDesc: "ย้อนหลัง 7 วันล่าสุด",
    prevLabel: "18 – 24 ต.ค. 2569",
    totalViews: "6,140",
    prevViewsText: "จาก 5,420 ครั้งในช่วงก่อนหน้า",
    changeText: "↑ 13.3%",
    isPositive: true,
    homeyCurrent: "720",
    homeyPrev: "635",
    homeyChange: "+13.4%",
    homeyPositive: true,
    xLabels: ["25 ต.ค.", "26 ต.ค.", "27 ต.ค.", "28 ต.ค.", "29 ต.ค.", "30 ต.ค.", "31 ต.ค."],
    prevPath:
      "M 30,126 L 112,118 L 195,129 L 278,114 L 360,122 L 442,110 L 525,116",
    currPath:
      "M 30,118 L 112,106 L 195,114 L 278,96 L 360,102 L 442,88 L 525,82",
  },
  {
    key: "7d-1",
    label: "18 – 24 ต.ค. 2569",
    shortDesc: "7 วัน (สัปดาห์ก่อนหน้า)",
    prevLabel: "11 – 17 ต.ค. 2569",
    totalViews: "5,420",
    prevViewsText: "จาก 5,180 ครั้งในช่วงก่อนหน้า",
    changeText: "↑ 4.6%",
    isPositive: true,
    homeyCurrent: "635",
    homeyPrev: "600",
    homeyChange: "+5.8%",
    homeyPositive: true,
    xLabels: ["18 ต.ค.", "19 ต.ค.", "20 ต.ค.", "21 ต.ค.", "22 ต.ค.", "23 ต.ค.", "24 ต.ค."],
    prevPath:
      "M 30,130 L 112,122 L 195,126 L 278,132 L 360,118 L 442,125 L 525,120",
    currPath:
      "M 30,124 L 112,116 L 195,120 L 278,112 L 360,118 L 442,106 L 525,110",
  },
  {
    key: "7d-2",
    label: "11 – 17 ต.ค. 2569",
    shortDesc: "7 วัน (ย้อนหลัง 2 สัปดาห์)",
    prevLabel: "4 – 10 ต.ค. 2569",
    totalViews: "5,180",
    prevViewsText: "จาก 5,310 ครั้งในช่วงก่อนหน้า",
    changeText: "↓ 2.4%",
    isPositive: false,
    homeyCurrent: "600",
    homeyPrev: "620",
    homeyChange: "-3.2%",
    homeyPositive: false,
    xLabels: ["11 ต.ค.", "12 ต.ค.", "13 ต.ค.", "14 ต.ค.", "15 ต.ค.", "16 ต.ค.", "17 ต.ค."],
    prevPath:
      "M 30,118 L 112,114 L 195,122 L 278,110 L 360,116 L 442,112 L 525,108",
    currPath:
      "M 30,122 L 112,126 L 195,118 L 278,125 L 360,114 L 442,120 L 525,116",
  },
  {
    key: "7d-3",
    label: "4 – 10 ต.ค. 2569",
    shortDesc: "7 วัน (ย้อนหลัง 3 สัปดาห์)",
    prevLabel: "27 ก.ย. – 3 ต.ค. 2569",
    totalViews: "5,310",
    prevViewsText: "จาก 4,890 ครั้งในช่วงก่อนหน้า",
    changeText: "↑ 8.6%",
    isPositive: true,
    homeyCurrent: "620",
    homeyPrev: "565",
    homeyChange: "+9.7%",
    homeyPositive: true,
    xLabels: ["4 ต.ค.", "5 ต.ค.", "6 ต.ค.", "7 ต.ค.", "8 ต.ค.", "9 ต.ค.", "10 ต.ค."],
    prevPath:
      "M 30,136 L 112,132 L 195,128 L 278,134 L 360,126 L 442,128 L 525,122",
    currPath:
      "M 30,128 L 112,120 L 195,116 L 278,122 L 360,110 L 442,115 L 525,106",
  },
];

export default function AdminDashboard({ onLogout, adminUser }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedRangeKey, setSelectedRangeKey] = useState("30d");
  const [isRangeOpen, setIsRangeOpen] = useState(false);
  const rangeDropdownRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (
        rangeDropdownRef.current &&
        !rangeDropdownRef.current.contains(e.target)
      ) {
        setIsRangeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const currentRange =
    ANALYTICS_RANGES.find((r) => r.key === selectedRangeKey) ||
    ANALYTICS_RANGES[0];

  const currentAdmin = (adminUser || "Admin").trim();
  const adminInitial = currentAdmin.charAt(0).toUpperCase() || "A";

  const [activeUsers, setActiveUsers] = useState(() => {
    return localStorage.getItem("stat_active_users") || "300";
  });
  const [pilotUsers, setPilotUsers] = useState(() => {
    return localStorage.getItem("stat_pilot_users") || "250";
  });

  const [lastUpdated, setLastUpdated] = useState(
    "28 ต.ค. 2569 เวลา 10:42 น."
  );

  const [historyLogs, setHistoryLogs] = useState([
    {
      time: "28 ต.ค. 2569 · 10:42 น.",
      label: "ผู้ใช้งานจริง",
      change: "280 → 300",
      by: "Admin",
    },
    {
      time: "24 ต.ค. 2569 · 14:15 น.",
      label: "ผู้ทดลองใช้",
      change: "200 → 250",
      by: "Admin",
    },
  ]);

  const [storageInquiryCount, setStorageInquiryCount] = useState(() => {
    try {
      const stored = localStorage.getItem("the8thfloor_inquiries");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed.length;
      }
    } catch (err) {
      console.error("Failed to read inquiries:", err);
    }
    return 0;
  });

  const syncInquiryBadge = useCallback(() => {
    try {
      const stored = localStorage.getItem("the8thfloor_inquiries");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setStorageInquiryCount(parsed.length);
          return;
        }
      }
    } catch (err) {
      console.error("Failed to sync inquiry badge:", err);
    }
    setStorageInquiryCount(0);
  }, []);

  useEffect(() => {
    window.addEventListener("the8thfloor_inquiry_added", syncInquiryBadge);
    window.addEventListener("storage", syncInquiryBadge);
    return () => {
      window.removeEventListener("the8thfloor_inquiry_added", syncInquiryBadge);
      window.removeEventListener("storage", syncInquiryBadge);
    };
  }, [syncInquiryBadge]);

  const inquiryBadgeCount = 5 + storageInquiryCount;

  const handleSaveStats = () => {
    const prevActive = localStorage.getItem("stat_active_users") || "300";
    const prevPilot = localStorage.getItem("stat_pilot_users") || "250";

    localStorage.setItem("stat_active_users", activeUsers);
    localStorage.setItem("stat_pilot_users", pilotUsers);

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
    const timeStr = `${now.getDate()} ${
      thaiMonths[now.getMonth()]
    } ${now.getFullYear() + 543} · ${String(now.getHours()).padStart(
      2,
      "0"
    )}:${String(now.getMinutes()).padStart(2, "0")} น.`;

    setLastUpdated(timeStr);

    const newLogs = [];
    if (prevActive !== activeUsers) {
      newLogs.push({
        time: timeStr,
        label: "ผู้ใช้งานจริง",
        change: `${prevActive} → ${activeUsers}`,
        by: currentAdmin,
      });
    }
    if (prevPilot !== pilotUsers) {
      newLogs.push({
        time: timeStr,
        label: "ผู้ทดลองใช้",
        change: `${prevPilot} → ${pilotUsers}`,
        by: currentAdmin,
      });
    }

    if (newLogs.length > 0) {
      setHistoryLogs((prev) => [...newLogs, ...prev]);
    }

    alert(
      `บันทึกตัวเลขสำเร็จ:\n- ผู้ใช้งานจริง: ${activeUsers} ราย\n- ผู้ทดลองใช้: ${pilotUsers} ราย`
    );
  };

  const handleResetSandboxData = () => {
    if (
      !confirm(
        "ต้องการรีเซ็ตข้อมูล Sandbox ทั้งหมด (ข่าวที่เพิ่ม, รายการติดต่อ, ตัวเลขสถิติ) กลับเป็นค่าเริ่มต้นใช่หรือไม่?"
      )
    ) {
      return;
    }
    localStorage.removeItem("the8thfloor_news");
    localStorage.removeItem("the8thfloor_inquiries");
    localStorage.removeItem("stat_active_users");
    localStorage.removeItem("stat_pilot_users");
    setActiveUsers("300");
    setPilotUsers("250");
    window.dispatchEvent(new Event("the8thfloor_news_updated"));
    window.dispatchEvent(new Event("storage"));
    window.location.reload();
  };

  return (
    <div
      className="bg-[#f8fafc] text-slate-800 antialiased min-h-screen"
      style={{
        fontFamily: "'Sarabun', 'Inter', -apple-system, sans-serif",
      }}
    >
      {/* Sandbox Mode Banner */}
      <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-3 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold text-[10px] uppercase tracking-wider">
              SANDBOX
            </span>
            <span>
              <strong>โหมดทดลองใช้งานฝั่งแอดมิน:</strong> ข้อมูลที่เพิ่มหรือแก้ไขจะเก็บเฉพาะในเบราว์เซอร์ของคุณ (ไม่กระทบข้อมูลจริง)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.open(window.location.pathname, "_blank")}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-amber-100/70 border border-amber-300 text-amber-900 font-semibold transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">
                open_in_new
              </span>
              <span>เปิดหน้าเว็บหลัก</span>
            </button>
            <button
              type="button"
              onClick={handleResetSandboxData}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">
                restart_alt
              </span>
              <span>รีเซ็ตข้อมูล Sandbox</span>
            </button>
          </div>
        </div>
      </div>

      {/* BEGIN: MainHeader */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4 sm:space-x-6">
            <div className="hidden md:flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "overview"
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <svg
                  className={`w-4 h-4 ${
                    activeTab === "overview"
                      ? "text-blue-600"
                      : "text-slate-500"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                <span>ภาพรวมเว็บไซต์</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("add-news")}
                className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  activeTab === "add-news"
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <svg
                  className={`w-4 h-4 ${
                    activeTab === "add-news"
                      ? "text-blue-600"
                      : "text-slate-500"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                <span>เพิ่มข่าวสาร</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("news-history")}
                className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  activeTab === "news-history"
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <svg
                  className={`w-4 h-4 ${
                    activeTab === "news-history"
                      ? "text-blue-600"
                      : "text-slate-500"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                <span>บันทึกข่าวที่ลง</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  activeTab === "inquiries"
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <svg
                  className={`w-4 h-4 ${
                    activeTab === "inquiries"
                      ? "text-blue-600"
                      : "text-slate-500"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                <span>ข้อมูลติดต่อ</span>
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold leading-none font-sans">
                  {inquiryBadgeCount}
                </span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              aria-label="แจ้งเตือน"
              className="p-1.5 sm:p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative cursor-pointer"
              type="button"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </button>

            <div className="flex items-center space-x-1.5 sm:space-x-2 pl-1">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs sm:text-sm font-semibold">
                {adminInitial}
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-700">
                {currentAdmin}
              </span>
            </div>

            <button
              type="button"
              onClick={onLogout}
              title="ออกจากระบบ"
              className="ml-1 sm:ml-2 px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1 sm:gap-1.5 cursor-pointer"
            >
              <svg
                className="w-3.5 h-3.5 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              <span>Log out</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="md:hidden border-t border-slate-100 bg-slate-50/80 px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
              activeTab === "overview"
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            ภาพรวมเว็บไซต์
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("add-news")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
              activeTab === "add-news"
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            เพิ่มข่าวสาร
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("news-history")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
              activeTab === "news-history"
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            บันทึกข่าวที่ลง
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === "inquiries"
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            <span>ข้อมูลติดต่อ</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                activeTab === "inquiries"
                  ? "bg-white text-blue-600"
                  : "bg-blue-600 text-white"
              }`}
            >
              {inquiryBadgeCount}
            </span>
          </button>
        </div>
      </header>
      {/* END: MainHeader */}

      {/* BEGIN: MainContent */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-5 sm:space-y-6">
        {activeTab === "add-news" && (
          <AddNewsTab
            adminUser={adminUser}
            onPublishedSuccess={() => setActiveTab("news-history")}
          />
        )}

        {activeTab === "news-history" && (
          <NewsHistoryTab
            onNavigateAddNews={() => setActiveTab("add-news")}
            onBackOverview={() => setActiveTab("overview")}
          />
        )}

        {activeTab === "inquiries" && (
          <InquiriesTab onBackOverview={() => setActiveTab("overview")} />
        )}

        {activeTab === "overview" && (
          <>
            <div>
              <nav className="flex items-center space-x-1.5 text-[11px] sm:text-xs text-slate-400 mb-1">
              
                <span className="text-slate-600 font-normal">ภาพรวมเว็บไซต์</span>
              </nav>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                ภาพรวมเว็บไซต์
              </h1>
            
            </div>

            <section className="bg-white rounded-xl border border-slate-200/90 p-4 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 sm:pb-5 border-b border-slate-100 gap-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded flex items-center justify-center text-blue-600">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <h2 className="text-sm sm:text-base font-bold text-slate-900">
                    สถิติการเข้าชม
                  </h2>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200/60 ml-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5" />
                    ข้อมูลตัวอย่าง
                  </span>
                </div>

                <div className="relative self-start sm:self-auto" ref={rangeDropdownRef}>
                  <button
                    onClick={() => setIsRangeOpen((prev) => !prev)}
                    aria-expanded={isRangeOpen}
                    className="inline-flex items-center space-x-2 px-3 py-1.5 border border-slate-200 rounded-lg text-[11px] sm:text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                    type="button"
                  >
                    <svg
                      className="w-4 h-4 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                    <span>{currentRange.label}</span>
                    <svg
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                        isRangeOpen ? "rotate-180" : ""
                      }`}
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
                  </button>

                  {isRangeOpen && (
                    <div className="absolute right-0 mt-1.5 w-60 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-40">
                      <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        เลือกช่วงเวลาย้อนหลัง (7 วัน / 1 เดือน)
                      </div>
                      {ANALYTICS_RANGES.map((range) => {
                        const isActive = range.key === selectedRangeKey;
                        return (
                          <button
                            key={range.key}
                            type="button"
                            onClick={() => {
                              setSelectedRangeKey(range.key);
                              setIsRangeOpen(false);
                            }}
                            className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isActive
                                ? "bg-blue-50 text-blue-700 font-semibold"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <div className="flex flex-col">
                              <span>{range.label}</span>
                              <span className="text-[10px] text-slate-400 font-normal">
                                {range.shortDesc}
                              </span>
                            </div>
                            {isActive && (
                              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 sm:pt-5">
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="font-medium text-slate-700 text-xs sm:text-sm">
                        ยอดเข้าชมเพจทั้งหมด
                      </span>
                      <span className="text-[10px] sm:text-[11px] text-slate-400">
                        จำนวนครั้ง / วัน
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-2 sm:gap-3 mb-4">
                      <span className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                        {currentRange.totalViews}
                      </span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] sm:text-xs font-semibold ${
                          currentRange.isPositive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-600"
                        }`}
                      >
                        {currentRange.changeText}
                      </span>
                      <span className="text-[11px] sm:text-xs text-slate-400">
                        {currentRange.prevViewsText}
                      </span>
                    </div>

                    <div className="w-full relative mt-2">
                      <div className="h-36 sm:h-44 w-full">
                        <svg
                          className="w-full h-full overflow-visible"
                          preserveAspectRatio="none"
                          viewBox="0 0 540 160"
                        >
                          <defs>
                            <linearGradient
                              id="areaGradient"
                              x1="0"
                              x2="0"
                              y1="0"
                              y2="1"
                            >
                              <stop
                                offset="0%"
                                stopColor="#3b82f6"
                                stopOpacity="0.12"
                              />
                              <stop
                                offset="100%"
                                stopColor="#3b82f6"
                                stopOpacity="0.0"
                              />
                            </linearGradient>
                          </defs>

                          <line
                            stroke="#f1f5f9"
                            strokeWidth="1"
                            x1="0"
                            x2="540"
                            y1="20"
                            y2="20"
                          />
                          <text fill="#94a3b8" fontSize="9" x="5" y="23">
                            1,500
                          </text>
                          <line
                            stroke="#f1f5f9"
                            strokeWidth="1"
                            x1="0"
                            x2="540"
                            y1="65"
                            y2="65"
                          />
                          <text fill="#94a3b8" fontSize="9" x="5" y="68">
                            1,000
                          </text>
                          <line
                            stroke="#f1f5f9"
                            strokeWidth="1"
                            x1="0"
                            x2="540"
                            y1="110"
                            y2="110"
                          />
                          <text fill="#94a3b8" fontSize="9" x="5" y="113">
                            500
                          </text>
                          <line
                            stroke="#e2e8f0"
                            strokeWidth="1"
                            x1="0"
                            x2="540"
                            y1="150"
                            y2="150"
                          />
                          <text fill="#94a3b8" fontSize="9" x="12" y="152">
                            0
                          </text>

                          <path
                            d={currentRange.prevPath}
                            fill="none"
                            stroke="#cbd5e1"
                            strokeDasharray="3,3"
                            strokeWidth="1.8"
                          />

                          <path
                            d={`${currentRange.currPath} L 525,150 L 30,150 Z`}
                            fill="url(#areaGradient)"
                          />

                          <path
                            d={currentRange.currPath}
                            fill="none"
                            stroke="#2563eb"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                          />
                        </svg>
                      </div>

                      <div className="flex justify-between text-[10px] sm:text-[11px] text-slate-400 pt-1.5 px-2 sm:px-4">
                        {currentRange.xLabels.map((lbl) => (
                          <span key={lbl}>{lbl}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-4 text-[11px] sm:text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="w-4 h-0.5 bg-blue-600 rounded" />
                        <span className="text-slate-600">
                          {currentRange.label}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="w-4 h-0.5 border-b border-dashed border-slate-400" />
                        <span className="text-slate-400">
                          {currentRange.prevLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-slate-100 lg:pl-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-slate-700 text-xs sm:text-sm">
                        ยอดเข้าชม Services แต่ละรายการ
                      </span>
                      <span className="text-[10px] sm:text-[11px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-medium">
                        1 รายการ
                      </span>
                    </div>

                    <div className="flex items-baseline space-x-2 mb-4">
                      <span className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                        {currentRange.homeyCurrent}
                      </span>
                      <span className="text-xs text-slate-500">ครั้ง</span>
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] sm:text-[11px] font-semibold ml-1 ${
                          currentRange.homeyPositive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-600"
                        }`}
                      >
                        {currentRange.homeyPositive ? "↑" : "↓"}{" "}
                        {currentRange.homeyChange.replace(/^[+-]/, "")}
                      </span>
                    </div>

                    <div className="w-full text-xs">
                      <div className="grid grid-cols-12 text-[10px] sm:text-[11px] text-slate-400 pb-2 border-b border-slate-100">
                        <div className="col-span-6">Services</div>
                        <div className="col-span-2 text-right">ช่วงนี้</div>
                        <div className="col-span-2 text-right">ช่วงก่อน</div>
                        <div className="col-span-2 text-right">เทียบ (%)</div>
                      </div>

                      <div className="grid grid-cols-12 items-center py-2.5 sm:py-3">
                        <div className="col-span-6 pr-2">
                          <div className="flex items-center space-x-1.5 font-medium text-slate-800 text-[11px] sm:text-xs">
                            <span className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0" />
                            <span className="truncate">ABC Homey</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-sky-400 h-full rounded-full"
                              style={{ width: "100%" }}
                            />
                          </div>
                        </div>
                        <div className="col-span-2 text-right font-semibold text-slate-800 text-[11px] sm:text-xs">
                          {currentRange.homeyCurrent}
                        </div>
                        <div className="col-span-2 text-right text-slate-400 text-[11px] sm:text-xs">
                          {currentRange.homeyPrev}
                        </div>
                        <div
                          className={`col-span-2 text-right font-semibold text-[11px] sm:text-xs ${
                            currentRange.homeyPositive
                              ? "text-emerald-600"
                              : "text-rose-500"
                          }`}
                        >
                          {currentRange.homeyChange}
                        </div>
                      </div>
                    </div>
                  </div>

                
                </div>
              </div>
            </section>

            <section className="space-y-3 sm:space-y-4 mt-5 sm:mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
                <div className="lg:col-span-8 bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-sm space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-1.5">
                      <label
                        className="block text-xs sm:text-sm font-semibold text-slate-800"
                        htmlFor="input-active-users"
                      >
                        ผู้ใช้งานจริง (Active Users)
                      </label>
                      <div className="relative flex items-center">
                        <input
                          id="input-active-users"
                          type="text"
                          value={activeUsers}
                          onChange={(e) => setActiveUsers(e.target.value)}
                          className="w-full text-xl sm:text-2xl font-bold text-slate-900 px-3.5 sm:px-4 py-2.5 sm:py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 shadow-sm"
                        />
                        <span className="absolute right-4 text-xs font-medium text-slate-400">
                          ราย
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                        จำนวนผู้ใช้งานจริงที่แสดงบนหน้าเว็บ (เช่น 300+)
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        className="block text-xs sm:text-sm font-semibold text-slate-800"
                        htmlFor="input-pilot-users"
                      >
                        ผู้ทดลองใช้ (Pilot Users)
                      </label>
                      <div className="relative flex items-center">
                        <input
                          id="input-pilot-users"
                          type="text"
                          value={pilotUsers}
                          onChange={(e) => setPilotUsers(e.target.value)}
                          className="w-full text-xl sm:text-2xl font-bold text-slate-900 px-3.5 sm:px-4 py-2.5 sm:py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 shadow-sm"
                        />
                        <span className="absolute right-4 text-xs font-medium text-slate-400">
                          ราย
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                        จำนวนผู้ทดลองใช้ที่แสดงบนหน้าเว็บ (เช่น 250+)
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-4 border-t border-slate-100">
                    <div className="text-[11px] sm:text-xs text-slate-400 space-y-0.5">
                      <div>
                        อัปเดตล่าสุดโดย {currentAdmin}
                      </div>
                      <div>{lastUpdated}</div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveStats}
                      className="px-4 sm:px-5 py-2 sm:py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                      บันทึกการอัปเดต
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <svg
                      className="w-4 h-4 text-slate-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-800">
                      บันทึกการอัปเดต{" "}
                      <span className="text-[11px] sm:text-xs font-normal text-slate-400">
                        (ประวัติล่าสุด)
                      </span>
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {historyLogs.map((log, index) => (
                      <div
                        key={index}
                        className={`relative pl-5 border-l-2 border-slate-200 ${
                          index !== historyLogs.length - 1 ? "pb-2" : ""
                        }`}
                      >
                        <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-blue-600" />
                        <div className="text-[10px] sm:text-[11px] text-slate-400">
                          {log.time}
                        </div>
                        <div className="flex items-center justify-between text-xs mt-1">
                          <span className="font-semibold text-slate-800">
                            {log.label}
                          </span>
                          <span className="font-semibold text-blue-600">
                            {log.change}
                          </span>
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
                          แก้ไขโดย {log.by}
                        </div>
                      </div>
                    ))}
                  </div>

              
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}