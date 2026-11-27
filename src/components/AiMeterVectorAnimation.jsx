import React from "react";

export default function AiMeterVectorAnimation({
  className = "",
  readingSample = "7143",
}) {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-br from-sky-50 via-white to-blue-50/70 border border-sky-200/80 p-4 sm:p-6 shadow-sm ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-100 text-[#0284c7] text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] animate-ping" />
            <span>AI Water Meter OCR</span>
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
            ถ่ายภาพหน้าปัดมิเตอร์ → AI อ่านตัวเลขอัตโนมัติ
          </h4>
        </div>
        <span className="text-[11px] font-medium text-slate-500">
          ลดการจดผิด · เชื่อมต่อระบบออกบิล
        </span>
      </div>

      <div className="w-full overflow-hidden rounded-xl bg-white border border-slate-200/80 p-2 sm:p-3">
        <svg
          viewBox="0 0 640 210"
          className="w-full h-auto"
          role="img"
          aria-label="แอนิเมชันเวกเตอร์แสดงการทำงานของ AI อ่านค่ามิเตอร์น้ำ"
        >
          <defs>
            <linearGradient id="scanGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0" />
              <stop offset="50%" stopColor="#0284c7" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>

          {/* ฉากที่ 1: หน้าปัดมิเตอร์น้ำ + ลำแสงสแกน */}
          <g className="animate-water-float">
            <rect
              x="24"
              y="22"
              width="176"
              height="156"
              rx="18"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            <circle
              cx="112"
              cy="92"
              r="52"
              fill="#ffffff"
              stroke="#0284c7"
              strokeWidth="4"
            />
            <rect
              x="74"
              y="72"
              width="76"
              height="28"
              rx="6"
              fill="#0f172a"
            />
            <text
              x="112"
              y="91"
              textAnchor="middle"
              fill="#fde047"
              fontSize="15"
              fontWeight="800"
              letterSpacing="2"
            >
              {readingSample}
            </text>
            <circle cx="112" cy="122" r="10" fill="#e0f2fe" />
            <line
              x1="112"
              y1="122"
              x2="118"
              y2="116"
              stroke="#800020"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <g className="animate-meter-scan">
              <rect
                x="58"
                y="56"
                width="108"
                height="3"
                rx="1.5"
                fill="url(#scanGrad)"
              />
            </g>

            <text
              x="112"
              y="165"
              textAnchor="middle"
              fill="#334155"
              fontSize="11"
              fontWeight="700"
            >
              1. สแกนหน้าปัดมิเตอร์
            </text>
          </g>

          {/* เส้นเชื่อม 1 -> 2 */}
          <path
            d="M 212 100 L 254 100"
            stroke="#0284c7"
            strokeWidth="2.5"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <polygon points="254,95 264,100 254,105" fill="#0284c7" />

          {/* ฉากที่ 2: กล่องประมวลผล AI */}
          <g>
            <rect
              x="274"
              y="22"
              width="156"
              height="156"
              rx="18"
              fill="url(#cardGrad)"
            />
            <path
              d="M 294 52 L 294 42 L 304 42 M 400 42 L 410 42 L 410 52 M 294 122 L 294 132 L 304 132 M 410 122 L 410 132 L 400 132"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="352" cy="82" r="22" fill="#ffffff" fillOpacity="0.16" />
            <text
              x="352"
              y="88"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="16"
              fontWeight="900"
              letterSpacing="1"
            >
              AI
            </text>

            <g className="animate-ocr-pop">
              <rect
                x="306"
                y="108"
                width="92"
                height="24"
                rx="6"
                fill="#ffffff"
              />
              <text
                x="352"
                y="124"
                textAnchor="middle"
                fill="#0369a1"
                fontSize="12"
                fontWeight="800"
              >
                อ่านได้: {readingSample}
              </text>
            </g>

            <text
              x="352"
              y="165"
              textAnchor="middle"
              fill="#e0f2fe"
              fontSize="11"
              fontWeight="700"
            >
              2. ประมวลผลตัวเลข OCR
            </text>
          </g>

          {/* เส้นเชื่อม 2 -> 3 */}
          <path
            d="M 442 100 L 484 100"
            stroke="#0284c7"
            strokeWidth="2.5"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <polygon points="484,95 494,100 484,105" fill="#0284c7" />

          {/* ฉากที่ 3: บันทึกข้อมูล & ออกบิล */}
          <g className="animate-water-float">
            <rect
              x="502"
              y="22"
              width="116"
              height="156"
              rx="18"
              fill="#f0f9ff"
              stroke="#7dd3fc"
              strokeWidth="2"
            />
            <rect
              x="520"
              y="44"
              width="80"
              height="12"
              rx="4"
              fill="#0284c7"
            />
            <rect
              x="520"
              y="64"
              width="62"
              height="8"
              rx="3"
              fill="#bae6fd"
            />
            <rect
              x="520"
              y="78"
              width="72"
              height="8"
              rx="3"
              fill="#bae6fd"
            />
            <circle cx="560" cy="112" r="14" fill="#800020" />
            <path
              d="M 554 112 L 558 116 L 567 107"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <text
              x="560"
              y="165"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="11"
              fontWeight="700"
            >
              3. บันทึก &amp; ออกบิล
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}