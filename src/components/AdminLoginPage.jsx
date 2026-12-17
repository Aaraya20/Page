import React, { useState } from "react";

export default function AdminLoginPage({ onBackHome, onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLoginSuccess) {
      onLoginSuccess({ username, rememberMe });
    } else {
      alert(`ยินดีต้อนรับเข้าสู่ระบบ Admin Console (${username})`);
    }
  };

  return (
    <div className="min-h-screen bg-[#090a0f] text-slate-200 antialiased font-sans flex flex-col justify-between selection:bg-[#800020] selection:text-white relative overflow-hidden">
      {/* Ambient Background Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(128, 0, 32, 0.28) 0%, rgba(35, 7, 14, 0.15) 45%, rgba(9, 10, 15, 0.95) 85%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Top Bar Navigation */}
      <header className="relative z-10 w-full px-6 py-5 flex items-center justify-between max-w-7xl mx-auto">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400 hover:text-white transition-colors duration-200 group cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px] text-slate-500 group-hover:text-red-400 transition-transform group-hover:-translate-x-1">
            arrow_back
          </span>
          <span>
            กลับไปยังหน้าหลัก{" "}
            <span className="text-slate-500 font-normal">
              (Back to Website)
            </span>
          </span>
        </button>

        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-[11px] font-semibold text-amber-300 tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          SANDBOX MODE (Demo Admin)
        </div>
      </header>

      {/* Main Login Card Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div
          className="w-full max-w-[460px] rounded-3xl border border-white/10 p-7 sm:p-9 relative overflow-visible transition-all duration-300 backdrop-blur-xl"
          style={{
            background:
              "linear-gradient(180deg, rgba(28, 30, 42, 0.75) 0%, rgba(16, 17, 24, 0.85) 100%)",
            boxShadow:
              "0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 35px -5px rgba(128, 0, 32, 0.25), inset 0 1px 1px 0 rgba(255, 255, 255, 0.12)",
          }}
        >
          {/* Top Brand Logo Emblem (Circular Badge) */}
          <div className="flex justify-center -mt-20 sm:-mt-24 mb-5">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-b from-white via-slate-100 to-slate-200 border-4 border-[#161722] shadow-2xl shadow-black/80 flex flex-col items-center justify-center p-3 relative group hover:scale-105 transition-transform duration-300">
              <div className="text-slate-900 flex items-center justify-center mb-1">
                <svg
                  className="w-12 h-8 sm:w-14 sm:h-9 text-slate-900"
                  fill="currentColor"
                  viewBox="0 0 64 36"
                >
                  <path
                    d="M47.8 8C43.1 8 38.8 11.2 35.8 15.6C34.4 17.6 32.9 19.4 31.8 19.4C30.7 19.4 29.2 17.6 27.8 15.6C24.8 11.2 20.5 8 15.8 8C7.1 8 0 15.2 0 24C0 32.8 7.1 40 15.8 40C20.5 40 24.8 36.8 27.8 32.4C29.2 30.4 30.7 28.6 31.8 28.6C32.9 28.6 34.4 30.4 35.8 32.4C38.8 36.8 43.1 40 47.8 40C56.5 40 63.6 32.8 63.6 24C63.6 15.2 56.5 8 47.8 8ZM15.8 34.5C10.1 34.5 5.5 29.8 5.5 24C5.5 18.2 10.1 13.5 15.8 13.5C18.9 13.5 22.1 15.8 24.7 19.6C23.6 21.2 22.4 23.2 21.1 25.1C19.7 27.1 17.9 34.5 15.8 34.5ZM47.8 34.5C45.7 34.5 43.9 27.1 42.5 25.1C41.2 23.2 40 21.2 38.9 19.6C41.5 15.8 44.7 13.5 47.8 13.5C53.5 13.5 58.1 18.2 58.1 24C58.1 29.8 53.5 34.5 47.8 34.5Z"
                    transform="translate(0, -6)"
                  />
                </svg>
              </div>
              <div className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-tight text-slate-950 text-center leading-none">
                THE 8TH FLOOR
                <span className="block text-[6.5px] font-semibold text-slate-600 tracking-wider mt-0.5">
                  CO., LTD.
                </span>
              </div>
              <div className="absolute inset-0 rounded-full border border-white/40 pointer-events-none" />
            </div>
          </div>

          {/* Header Titles Section */}
          <div className="text-center mb-7">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wider text-white uppercase drop-shadow-sm">
              LOG IN
            </h1>
            <p className="text-xs text-slate-400 mt-1 font-medium tracking-wide">
              ระบบเข้าสู่ระบบสำหรับผู้ดูแลระบบ{" "}
              <span className="text-slate-500">•</span> Admin Console
            </p>
            <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10.5px] text-amber-300 font-medium tracking-tight">
              <span className="material-symbols-outlined text-[13px]">
                verified_user
              </span>
              <span>Restricted Access • Internal Personnel Only</span>
            </div>
          </div>

          {/* Authentication Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Field: Username or Email */}
            <div className="space-y-1.5">
              <label
                className="block text-xs font-semibold text-slate-300 tracking-wide"
                htmlFor="admin-username"
              >
                Username or Email Address{" "}
                <span className="text-slate-500 font-normal text-[11px]">
                  (ชื่อผู้ใช้หรืออีเมล)
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <span className="material-symbols-outlined text-[18px]">
                    person
                  </span>
                </div>
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin@the8th-floor.com"
                  className="w-full rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 bg-[#0a0b10]/70 border border-white/10 focus:bg-[#0e0f16]/90 focus:border-[#800020] focus:ring-2 focus:ring-[#800020]/30 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Field: Password */}
            <div className="space-y-1.5">
              <label
                className="block text-xs font-semibold text-slate-300 tracking-wide"
                htmlFor="admin-password"
              >
                Password{" "}
                <span className="text-slate-500 font-normal text-[11px]">
                  (รหัสผ่าน)
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <span className="material-symbols-outlined text-[18px]">
                    lock
                  </span>
                </div>
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl py-3 pl-10 pr-11 text-sm text-white placeholder-slate-500 bg-[#0a0b10]/70 border border-white/10 focus:bg-[#0e0f16]/90 focus:border-[#800020] focus:ring-2 focus:ring-[#800020]/30 focus:outline-none transition-all tracking-widest"
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-1 pb-2">
              <label className="flex items-center cursor-pointer select-none group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-700 bg-slate-900/80 text-[#800020] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                />
                <span className="ml-2 text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                  Remember Me
                </span>
              </label>

              <a
                href="#forgot-password"
                onClick={(e) => {
                  e.preventDefault();
                  alert(
                    "กรุณาติดต่อผู้ดูแลระบบหลัก (IT Admin) เพื่อรีเซ็ตรหัสผ่าน"
                  );
                }}
                className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors underline-offset-4 hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            {/* Submit Button: SIGN IN */}
            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl font-bold text-sm tracking-wider uppercase text-white bg-gradient-to-r from-[#800020] via-[#a3082c] to-[#800020] hover:brightness-110 active:scale-[0.99] transition-all duration-200 shadow-lg shadow-[#800020]/30 hover:shadow-[#800020]/50 flex items-center justify-center gap-2 group cursor-pointer border border-red-500/20"
              >
                <span className="material-symbols-outlined text-[18px] opacity-85 group-hover:translate-x-0.5 transition-transform">
                  login
                </span>
                <span>
                  SIGN IN{" "}
                  <span className="font-normal text-xs text-rose-200 lowercase">
                    / เข้าสู่ระบบ
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const demoUser =
                    username.trim() || "sandbox-admin@the8thfloor.co.th";
                  if (onLoginSuccess) {
                    onLoginSuccess({ username: demoUser, rememberMe: true });
                  }
                }}
                className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-amber-200 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px] text-amber-300">
                  science
                </span>
                <span>เข้าสู่ระบบ Sandbox ทันที (สำหรับทีมทดลองใช้)</span>
              </button>
            </div>
          </form>

          {/* Sandbox Notice */}
          <div className="mt-5 rounded-xl bg-amber-500/10 border border-amber-400/25 px-3.5 py-2.5 text-[11px] text-amber-200/90 leading-relaxed">
            <strong>โหมดทดลองใช้งาน (Sandbox):</strong> ข่าวที่เพิ่มหรือข้อมูลที่แก้ไขจะถูกบันทึกเฉพาะในเบราว์เซอร์เครื่องนี้เท่านั้น
          </div>

          {/* Security Note */}
          <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-rose-400 text-[16px]">
                fingerprint
              </span>
              <span>Hardware MFA Key Supported</span>
            </div>
            <span className="text-slate-500">SSL 256-Bit</span>
          </div>
        </div>
      </main>

      {/* Portal Footer */}
      <footer className="relative z-10 w-full py-4 text-center text-xs text-slate-500 border-t border-white/5 bg-black/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            © 2025{" "}
            <span className="font-semibold text-slate-400">
              The 8th Floor Co., Ltd.
            </span>{" "}
            (บริษัท ดิเอทฟลอร์ จำกัด) All rights reserved.
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span>The 8th Floor CMS v2.4</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-400/90 font-mono">
              <span className="material-symbols-outlined text-[13px]">
                lock
              </span>{" "}
              End-to-End Encrypted
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}