import React, { useState } from "react";

export default function CompanyLogo({
  className = "h-8 sm:h-9 w-auto",
  showSubtext = false,
  variant = "dark",
  onClick,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const isDark = variant === "dark";

  const content = !imgFailed ? (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/logo-8th-floor.jpg"
        alt="THE 8TH FLOOR CO.,LTD."
        onError={() => setImgFailed(true)}
        className={`${className} object-contain rounded ${
          isDark ? "" : "mix-blend-multiply"
        }`}
      />
      {showSubtext && (
        <span className="flex flex-col text-left leading-tight">
          <span
            className={`text-xs sm:text-sm font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-neutral-900"
            }`}
          >
            THE 8TH FLOOR
          </span>
          <span
            className={`text-[10px] font-semibold tracking-wider uppercase ${
              isDark ? "text-[#e11d48]" : "text-[#800020]"
            }`}
          >
            CO.,LTD.
          </span>
        </span>
      )}
    </span>
  ) : (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 180 96"
        className={className}
        role="img"
        aria-label="THE 8TH FLOOR CO.,LTD."
      >
        {/* ลูปซ้ายสีแดงเลือดหมู */}
        <path
          d="M64 22 C33 22 14 38 14 58 C14 78 33 88 58 84 C74 81 86 71 96 60 L85 50 C77 59 68 66 56 68 C39 71 29 65 29 56 C29 45 42 36 62 36 C78 36 89 45 101 57 L112 46 C98 32 83 22 64 22 Z"
          fill="#730f1b"
        />
        <path
          d="M16 64 C21 82 40 92 63 88 C77 85 88 76 97 65 L97 72 C87 83 75 91 60 93 C36 96 18 85 15 68 Z"
          fill="#730f1b"
        />
        {/* ลูปขวาและลูกศรหมุนวนสีแดง */}
        <path
          d="M112 46 C125 35 142 33 156 41 C168 48 171 62 162 72 C153 81 136 80 121 69 L111 79 C130 94 156 95 171 81 C184 68 181 45 164 33 C146 21 121 24 102 39 Z"
          fill="#730f1b"
        />
        <path
          d="M116 20 C134 15 153 20 165 32 L160 36 C149 25 132 21 116 25 L118 31 L100 26 L114 14 Z"
          fill="#730f1b"
        />
        <text
          x="90"
          y="88"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.2"
          fill={isDark ? "#e5e5e5" : "#3f3f46"}
        >
          THE 8TH FLOOR CO.,LTD.
        </text>
      </svg>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center cursor-pointer focus:outline-none"
      >
        {content}
      </button>
    );
  }

  return content;
}