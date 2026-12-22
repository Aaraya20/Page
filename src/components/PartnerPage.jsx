import React, { useEffect, useRef, useState } from "react";
import PageHero from "./PageHero";

// Component นับตัวเลขวิ่งอัตโนมัติเมื่อเลื่อนมาเห็น
function AnimatedNumber({ target, suffix = "", duration = 1400 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// การ์ดผู้ใช้งานจริงพร้อมเอฟเฟกต์ Reveal + 3D Tilt + Spotlight ตามเมาส์
function InteractiveUserCard({ user, index }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;

    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4;
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 4;

    setMousePos({ x: percentX, y: percentY });
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transitionDelay: visible ? `${index * 130}ms` : "0ms",
        transform: visible
          ? `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
              isHovered ? "-6px" : "0px"
            })`
          : "translateY(28px)",
      }}
      className={`group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-sky-400 p-5 sm:p-6 flex flex-col justify-between transition-all duration-500 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      } ${
        isHovered
          ? "shadow-[0_18px_36px_-12px_rgba(2,132,199,0.22)]"
          : "shadow-xs"
      }`}
    >
      {/* แสง Spotlight เรืองตามตำแหน่งเมาส์ */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(14, 165, 233, 0.11), transparent 70%)`,
        }}
      />

      {/* แถบไล่สีด้านบนที่จะขยายเต็มความกว้างเมื่อ Hover */}
      <div className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#0ea5e9] via-[#0284c7] to-[#38bdf8] transition-all duration-500 ease-out" />

      {/* ชื่อองค์กร หรือ ชื่อหมู่บ้าน */}
      <h3 className="relative z-10 text-base sm:text-lg font-extrabold text-neutral-900 group-hover:text-[#0284c7] transition-colors duration-300 leading-snug">
        {user.name}
      </h3>

      {/* ที่อยู่ และ จำนวนครัวเรือนที่ติดตั้ง */}
      <div className="relative z-10 pt-4 mt-5 border-t border-slate-200/80 space-y-2.5 text-xs sm:text-sm">
        <div className="flex items-start gap-2.5 text-slate-700">
          <span className="material-symbols-outlined text-[18px] text-[#0284c7] shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
            location_on
          </span>
          <div>
            <span className="font-bold text-neutral-800">
              {"ที่อยู่:"}{" "}
            </span>
            <span>{user.address}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-slate-700">
          <span className="material-symbols-outlined text-[18px] text-[#0284c7] shrink-0 transition-transform duration-300 group-hover:scale-110">
            home
          </span>
          <div>
            <span className="font-bold text-neutral-800">
              {"จำนวนครัวเรือนที่ติดตั้ง:"}{" "}
            </span>
            <span className="font-bold text-[#0284c7]">{user.households}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PartnerPage({ onNavigate }) {
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeaderVisible(true), 60);
    return () => clearTimeout(timer);
  }, []);

  const appUserGroups = [
    {
      appId: "abc-homey",
      appName: "ABC Homey",
      appSubtitle: "ระบบจดมิเตอร์น้ำประปาอัจฉริยะด้วย AI",
      themeColor: "#0284c7",
      badgeBg: "bg-sky-50 border-sky-200 text-[#0284c7]",
      users: [
        {
          name: "องค์กรปกครองส่วนท้องถิ่น (อบต. / เทศบาล) และกิจการประปาชุมชน",
          address: "จ.เชียงใหม่ และพื้นที่ภาคเหนือ",
          households: "กว่า 800 ครัวเรือน",
        },
        {
          name: "คณะกรรมการบริหารจัดการประปาหมู่บ้าน",
          address: "ต.สุเทพ อ.เมือง จ.เชียงใหม่",
          households: "300 ครัวเรือน",
        },
        {
          name: "ประปาชุมชนพื้นที่นำร่อง",
          address: "อ.แม่ริม จ.เชียงใหม่",
          households: "250 ครัวเรือน",
        },
      ],
    },
  ];

  return (
    <div
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/80 via-white to-sky-50/40 text-neutral-900 min-h-screen pb-16 sm:pb-24 antialiased selection:bg-[#8e1b24] selection:text-white"
      style={{ fontFamily: "'Prompt', 'Inter', sans-serif" }}
    >
      <PageHero
        badge="OUR PARTNERS"
        title="พันธมิตรของเรา"
        description="พบกับพันธมิตรของบริษัท เดอะเอทฟลอร์ จำกัด ที่ร่วมสนับสนุนการพัฒนาและนำเทคโนโลยี ABC Homey ไปประยุกต์ใช้ เพื่อยกระดับการบริหารจัดการระบบประปาหมู่บ้านอย่างมีประสิทธิภาพ"
      />

      {/* Custom Keyframes สำหรับแสงลอยพื้นหลังและเส้นแสง Shimmer */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -22px, 0) scale(1.06); }
        }
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(220%); }
        }
        .animate-float-slow {
          animation: floatSlow 9s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: floatSlow 11s ease-in-out 2.5s infinite;
        }
        .animate-shimmer {
          animation: shimmerSweep 3.2s infinite;
        }
      `}</style>

      {/* พื้นหลัง Ambient Glow เคลื่อนไหวนุ่มนวล */}
      <div className="pointer-events-none absolute top-16 -left-24 w-80 h-80 rounded-full bg-sky-200/35 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute top-64 -right-24 w-96 h-96 rounded-full bg-rose-100/40 blur-3xl animate-float-delayed" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-10">
        {/* ส่วนหัวหน้า + ตัวเลขสถิติวิ่งอัตโนมัติ */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 transition-all duration-700 ease-out ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-5"
          }`}
        >
          <div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-neutral-900">
              ผู้ใช้งานจริง
            </h1>
            <div className="h-1 w-16 bg-gradient-to-r from-[#730f1b] to-[#0284c7] rounded-full mt-3" />
          </div>

          {/* แถบสรุปตัวเลขภาพรวม */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white/90 backdrop-blur-xs border border-slate-200/90 px-4 sm:px-6 py-3 shadow-xs">
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500">
                พื้นที่ติดตั้งใช้งานจริง
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#0284c7] mt-0.5">
                <AnimatedNumber
                  target={3}
                  suffix={" พื้นที่หลัก"}
                />
              </div>
            </div>
            <div className="rounded-2xl bg-white/90 backdrop-blur-xs border border-slate-200/90 px-4 sm:px-6 py-3 shadow-xs">
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500">
                จำนวนครัวเรือนรวม
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#730f1b] mt-0.5">
                <AnimatedNumber
                  target={2570}
                  suffix={"+ ครัวเรือน"}
                />
              </div>
            </div>
          </div>
        </div>

        {/* กรอบแยกตามแต่ละแอปพลิเคชัน */}
        <div className="space-y-10">
          {appUserGroups.map((group) => (
            <section
              key={group.appId}
              className="relative rounded-3xl bg-white/95 backdrop-blur-xs border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_-15px_rgba(15,23,42,0.08)] space-y-6 sm:space-y-8"
            >
              {/* ส่วนหัวของกรอบแอป */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div
                    className="relative overflow-hidden w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md"
                    style={{ backgroundColor: group.themeColor }}
                  >
                    <div className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer" />
                    <span className="material-symbols-outlined text-[24px]">
                      water_drop
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-xl sm:text-2xl font-black text-neutral-900 tracking-tight">
                        {group.appName}
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${group.badgeBg}`}
                      >
                        {`${group.users.length} แห่ง`}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {group.appSubtitle}
                    </p>
                  </div>
                </div>

                {onNavigate && (
                  <button
                    type="button"
                    onClick={(e) => onNavigate(e, "#services", "services")}
                    className="group/btn self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 hover:bg-[#0284c7] border border-sky-200 hover:border-[#0284c7] text-[#0284c7] hover:text-white text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shadow-2xs"
                  >
                    <span>ดูรายละเอียดแอป</span>
                    <span className="material-symbols-outlined text-[16px] transition-transform duration-300 group-hover/btn:translate-x-1">
                      arrow_forward
                    </span>
                  </button>
                )}
              </div>

              {/* รายการการ์ดผู้ใช้งานจริงภายในกรอบแอป */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.users.map((user, idx) => (
                  <InteractiveUserCard
                    key={idx}
                    user={user}
                    index={idx}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
