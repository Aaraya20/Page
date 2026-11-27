import React, { useState, useEffect } from "react";

export default function TermsOfServicePage() {
  const [activeSection, setActiveSection] = useState("tos-sec-1");
  const [legalForm, setLegalForm] = useState({
    name: "",
    org: "",
    email: "",
    topic: "สอบถามขอบเขตการใช้งานซอฟต์แวร์ (Section 2)",
    message: "",
  });
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const tocItems = [
    { id: "tos-sec-1", num: "01.", title: "บททั่วไปและการยอมรับข้อตกลง" },
    { id: "tos-sec-2", num: "02.", title: "ขอบเขตการให้บริการและสิทธิ์การใช้งาน" },
    { id: "tos-sec-3", num: "03.", title: "บัญชีผู้ใช้งานและความปลอดภัย" },
    { id: "tos-sec-4", num: "04.", title: "การรักษาความปลอดภัยและ IoT Telemetry" },
    { id: "tos-sec-5", num: "05.", title: "ข้อจำกัดความรับผิดชอบและการรับประกัน" },
    { id: "tos-sec-6", num: "06.", title: "ทรัพย์สินทางปัญญา (Intellectual Property)" },
    { id: "tos-sec-7", num: "07.", title: "กฎหมายที่ใช้บังคับและการระงับข้อพิพาท" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLegalSubmit = (e) => {
    e.preventDefault();
    setSubmittedNotice(true);
    setLegalForm({
      name: "",
      org: "",
      email: "",
      topic: "สอบถามขอบเขตการใช้งานซอฟต์แวร์ (Section 2)",
      message: "",
    });
    setTimeout(() => setSubmittedNotice(false), 5000);
  };

  return (
    <main className="w-full pt-20 bg-[#f8f9ff] min-h-[calc(100vh-80px)]">
      <div className="flex flex-col w-full">
        {/* Top Document Header Banner */}
        <section className="w-full bg-[#0d1117] text-white pt-10 pb-14 px-6 sm:px-8 relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#800020]/20 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 bottom-0 w-80 h-80 rounded-full bg-[#570013]/15 blur-2xl pointer-events-none" />

          <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col gap-4">
            {/* Metadata Tag Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#800020]/60 text-white font-mono text-xs uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                TERMS &amp; CONDITIONS COMPLIANT
              </span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-[#ffb3b5] font-mono text-xs uppercase">
                DOC-REF: T8F-TOS-2025
              </span>
              <span className="px-2.5 py-1 rounded bg-white/5 text-slate-400 font-mono text-xs">
                STABLE • REV 2.4.1
              </span>
            </div>

            {/* Main Document Title */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl flex flex-col gap-2">
                <h1 className="text-3xl sm:text-[40px] text-white font-bold tracking-tight leading-tight">
                  Terms of Service
                </h1>
                <p className="text-lg sm:text-xl text-slate-300 font-normal">
                  ข้อกำหนดและเงื่อนไขการใช้บริการ
                </p>
                <p className="text-base text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  ข้อกำหนดและเงื่อนไขฉบับนี้กำหนดสิทธิ หน้าที่ และความรับผิดชอบในการเข้าใช้งานเว็บไซต์ แพลตฟอร์มคลาวด์ แดชบอร์ดวิเคราะห์ผล และระบบซอฟต์แวร์เชื่อมโยงฮาร์ดแวร์ IoT ของ บริษัท ดิเอทฟลอร์ จำกัด (The 8th Floor Co., Ltd.)
                </p>
              </div>

              {/* Document Actions & Metadata Card */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-white/5 p-4 rounded-xl backdrop-blur-md border border-white/10 shrink-0">
                <div className="flex flex-col pr-4 sm:border-r sm:border-white/10">
                  <span className="font-bold text-xs text-slate-400 uppercase tracking-wider">
                    ปรับปรุงล่าสุด (Last Revised)
                  </span>
                  <span className="font-mono text-xs text-[#ffb3b5] mt-0.5">
                    18 พฤษภาคม 2568
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-[#800020] text-white text-sm font-medium hover:bg-[#800020]/85 transition-all shadow-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      print
                    </span>
                    <span>พิมพ์เอกสาร</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      download
                    </span>
                    <span>PDF (v2.4.1)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Document Workspace */}
        <section className="w-full bg-[#f8f9ff] py-10 px-6 sm:px-8">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Sticky Navigation Index */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 self-start flex flex-col gap-4">
              {/* Quick Nav Card */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-4">
                <div className="flex items-center justify-between pb-1 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#800020] text-[20px]">
                      list_alt
                    </span>
                    <span className="font-bold text-xs text-[#0b1c30] uppercase tracking-wider">
                      สารบัญข้อกำหนด (TOS INDEX)
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#565e74]">
                    7 หมวดหลัก
                  </span>
                </div>

                <nav className="flex flex-col gap-1 text-sm">
                  {tocItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => handleScrollToSection(e, item.id)}
                        className={`flex items-start gap-2.5 p-2.5 rounded transition-all group ${
                          isActive
                            ? "bg-[#800020]/10 text-[#800020] font-semibold"
                            : "text-[#0b1c30] hover:bg-[#eff4ff] hover:text-[#800020]"
                        }`}
                      >
                        <span
                          className={`font-mono text-xs ${
                            isActive
                              ? "text-[#800020] font-bold"
                              : "text-[#565e74] group-hover:text-[#800020]"
                          }`}
                        >
                          {item.num}
                        </span>
                        <span className="font-medium">{item.title}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Telemetry Compliance Snapshot Widget */}
              <div className="bg-white p-4 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#800020] text-[20px]">
                    verified_user
                  </span>
                  <span className="text-sm font-semibold text-[#0b1c30]">
                    สรุปการปฏิบัติตามมาตรฐาน
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#565e74]">Uptime Commitment</span>
                    <span className="font-mono text-xs font-bold text-[#0b1c30]">
                      99.4% SLA
                    </span>
                  </div>
                  <div className="w-full bg-[#e5eeff] rounded-full h-1.5 overflow-hidden">
                    <div className="bg-[#800020] h-full rounded-full w-[99.4%]" />
                  </div>
                  <div className="flex items-center justify-between text-sm pt-1">
                    <span className="text-[#565e74]">การเข้ารหัส Telemetry</span>
                    <span className="font-mono text-xs text-[#800020] font-semibold">
                      TLS 1.3 / AES-256
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#565e74]">
                      พ.ร.บ. คุ้มครองข้อมูล (PDPA)
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold">
                      <span className="material-symbols-outlined text-[14px]">
                        check_circle
                      </span>{" "}
                      สอดคล้อง 100%
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Support Card */}
              <div className="bg-[#800020] text-white p-4 rounded-xl shadow-md flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">
                    help_outline
                  </span>
                  <span className="text-sm font-semibold">
                    ต้องการสอบถามสัญญาพิเศษ?
                  </span>
                </div>
                <p className="text-sm text-white/80 leading-relaxed">
                  หากองค์กรของท่านต้องการข้อตกลง Enterprise SLA หรือสัญญาคุ้มครองสิทธิ์เฉพาะด้าน โปรดติดต่อทีมกฎหมาย
                </p>
                <a
                  href="#legal-contact"
                  onClick={(e) => handleScrollToSection(e, "legal-contact")}
                  className="inline-flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-[#ffb3b5] hover:text-white transition-colors mt-2"
                >
                  <span>ส่งคำร้องขอปรับแต่งสัญญา</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </a>
              </div>
            </aside>

            {/* Main Formal Content Column */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* SECTION 1 */}
              <article
                id="tos-sec-1"
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-4 scroll-mt-28"
              >
                <div className="flex items-center justify-between pb-1 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#800020]/10 text-[#800020] flex items-center justify-center font-mono font-bold text-xs">
                      01
                    </div>
                    <h2 className="text-2xl sm:text-[28px] text-[#0b1c30] font-semibold tracking-tight">
                      บททั่วไปและการยอมรับข้อตกลง (Acceptance of Terms)
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs text-[#565e74]">
                    Sec 1.0
                  </span>
                </div>

                <div className="space-y-4 text-base text-[#0b1c30] leading-relaxed">
                  <p>
                    ยินดีต้อนรับสู่แพลตฟอร์มและบริการของ{" "}
                    <strong>
                      บริษัท ดิเอทฟลอร์ จำกัด (The 8th Floor Co., Ltd.)
                    </strong>{" "}
                    (ต่อไปนี้จะเรียกว่า <em>"บริษัท"</em> หรือ <em>"พวกเรา"</em>)
                    ข้อกำหนดและเงื่อนไขการใช้บริการฉบับนี้ เป็นสัญญาทางกฎหมายที่มีผลผูกพันระหว่าง บริษัท กับ บุคคลธรรมดา นิติบุคคล หรือองค์กรใด ๆ (ต่อไปนี้เรียกว่า{" "}
                    <em>"ผู้ใช้งาน"</em> หรือ <em>"ท่าน"</em>) ที่เข้าถึง เยี่ยมชม ใช้งานแพลตฟอร์ม ซอฟต์แวร์แดชบอร์ด แอปพลิเคชันมือถือ หรือเชื่อมต่ออุปกรณ์ตรวจวัดฮาร์ดแวร์ IoT ใด ๆ
                  </p>

                  <div className="bg-[#eff4ff] p-4 rounded-lg flex flex-col gap-2">
                    <span className="font-bold text-xs text-[#800020] uppercase tracking-wider">
                      คำนิยามสำคัญ (Key Definitions)
                    </span>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-[#565e74]">
                      <li>
                        <strong>"ระบบ IoT"</strong> หมายถึง อุปกรณ์ฮาร์ดแวร์ เซนเซอร์วัดกระแสไฟฟ้า (Smart Energy Meter), IoT Gateway, เฟิร์มแวร์ (Firmware) และชิปไมโครคอนโทรลเลอร์ที่ผลิต พัฒนา หรือจัดสรรโดยบริษัท
                      </li>
                      <li>
                        <strong>"แพลตฟอร์มและบริการ"</strong> หมายถึง ซอฟต์แวร์คลาวด์ บริการแดชบอร์ดบริหารจัดการพลังงาน ระบบประมวลผลข้อมูลทางไกล (SGD Platform, ABC Homey System) และแอปพลิเคชันที่เกี่ยวข้อง
                      </li>
                      <li>
                        <strong>"ข้อมูลทางไกล (Telemetry Data)"</strong> หมายถึง ข้อมูลตัวเลข ค่าการอ่านกระแสไฟฟ้า กำลังงาน ความชื้น อุณหภูมิ และสถานะฮาร์ดแวร์ที่ส่งผ่านระบบเครือข่ายเข้าสู่ระบบของบริษัท
                      </li>
                    </ul>
                  </div>

                  <p>
                    การที่ท่านคลิก <em>"ยอมรับ"</em>, การลงทะเบียนบัญชีผู้ใช้ หรือการเริ่มส่งข้อมูลโทรมาตรจากอุปกรณ์เข้าสู่เซิร์ฟเวอร์ของบริษัท ถือเป็นการแสดงเจตนาตกลงและยอมรับที่จะปฏิบัติตามข้อกำหนดฉบับนี้ นโยบายความเป็นส่วนตัว (Privacy Policy) และระเบียบการใช้งานที่เกี่ยวข้องโดยสมบูรณ์ หากท่านไม่ยอมรับเงื่อนไขเหล่านี้ กรุณาระงับการใช้งานและหยุดส่งข้อมูลเข้าระบบทันที
                  </p>
                </div>
              </article>

              {/* SECTION 2 */}
              <article
                id="tos-sec-2"
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-4 scroll-mt-28"
              >
                <div className="flex items-center justify-between pb-1 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#800020]/10 text-[#800020] flex items-center justify-center font-mono font-bold text-xs">
                      02
                    </div>
                    <h2 className="text-2xl sm:text-[28px] text-[#0b1c30] font-semibold tracking-tight">
                      ขอบเขตการให้บริการและสิทธิ์การใช้งาน (Scope &amp; License Grant)
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs text-[#565e74]">
                    Sec 2.0
                  </span>
                </div>

                <div className="space-y-4 text-base text-[#0b1c30] leading-relaxed">
                  <p>
                    บริษัทขอมอบสิทธิ์แบบจำกัด เพิกถอนได้ ไม่ผูกขาดแต่เพียงผู้เดียว และไม่สามารถโอนสิทธิ์ให้ผู้อื่นได้ (Non-exclusive, revocable, non-transferable license) แก่ผู้ใช้งาน ในการเข้าถึงซอฟต์แวร์วิเคราะห์ข้อมูลพลังงาน การบริหารจัดการค่ากระแสไฟฟ้า และอินเทอร์เฟซผู้ใช้ ตามขอบเขตสัญญาว่าจ้างหรือระดับแพ็กเกจสมาชิกที่ได้ตกลงไว้
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <div className="p-4 bg-[#eff4ff] rounded-lg flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-[#800020] text-sm font-semibold">
                        <span className="material-symbols-outlined text-[18px]">
                          lock
                        </span>
                        <span>ข้อห้ามด้านวิศวกรรมย้อนกลับ</span>
                      </div>
                      <p className="text-sm text-[#565e74]">
                        ห้ามมิให้ทำการถอดรหัส (Decompile), แปลงกลับ (Disassemble), ทำวิศวกรรมย้อนกลับ (Reverse Engineer) ซอร์สโค้ด เฟิร์มแวร์ หรือการออกแบบวงจรของฮาร์ดแวร์ IoT เป็นอันขาด
                      </p>
                    </div>

                    <div className="p-4 bg-[#eff4ff] rounded-lg flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-[#800020] text-sm font-semibold">
                        <span className="material-symbols-outlined text-[18px]">
                          block
                        </span>
                        <span>การจำหน่ายและส่งต่อสิทธิ์</span>
                      </div>
                      <p className="text-sm text-[#565e74]">
                        ห้ามให้เช่าช่วง (Sublicense), ขายซ้ำ (Resell), หรือนำ API แดชบอร์ดไปบูรณาการเพื่อแสวงหาผลกำไรเชิงพาณิชย์แก่บุคคลภายนอก เว้นแต่จะได้รับความยินยอมเป็นลายลักษณ์อักษรจากบริษัท
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#565e74]">
                    บริษัทขอสงวนสิทธิ์ในการปรับปรุง พัฒนา หรือเปลี่ยนแปลงคุณสมบัติ ฟังก์ชันการทำงานของซอฟต์แวร์และแอปพลิเคชันอย่างสม่ำเสมอ เพื่อเพิ่มประสิทธิภาพและความมั่นคงปลอดภัยของโครงข่าย IoT โดยจะมีการแจ้งผ่านช่องทาง Announcement ล่วงหน้าตามความเหมาะสม
                  </p>
                </div>
              </article>

              {/* SECTION 3 */}
              <article
                id="tos-sec-3"
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-4 scroll-mt-28"
              >
                <div className="flex items-center justify-between pb-1 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#800020]/10 text-[#800020] flex items-center justify-center font-mono font-bold text-xs">
                      03
                    </div>
                    <h2 className="text-2xl sm:text-[28px] text-[#0b1c30] font-semibold tracking-tight">
                      บัญชีผู้ใช้งานและความปลอดภัย (User Account &amp; Security)
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs text-[#565e74]">
                    Sec 3.0
                  </span>
                </div>

                <div className="space-y-4 text-base text-[#0b1c30] leading-relaxed">
                  <p>
                    เพื่อเข้าถึงระบบมอนิเตอร์และแดชบอร์ดบริหารจัดการ ผู้ใช้งานจะต้องลงทะเบียนบัญชีด้วยข้อมูลที่ถูกต้อง สมบูรณ์ และเป็นจริงเสมอ ผู้ใช้งานมีหน้าที่รับผิดชอบโดยตรงดังต่อไปนี้:
                  </p>

                  <div className="space-y-3 text-sm text-[#565e74]">
                    <div className="flex items-start gap-3 p-3 bg-[#eff4ff] rounded-lg">
                      <span className="material-symbols-outlined text-[#800020] text-[20px] mt-0.5">
                        key
                      </span>
                      <div>
                        <strong className="text-[#0b1c30] font-medium block">
                          การเก็บรักษาข้อมูลรับรอง (Credentials Confidentiality):
                        </strong>
                        ผู้ใช้งานมีหน้าที่รักษาความลับของชื่อผู้ใช้งาน รหัสผ่าน และ API Keys สำหรับการส่งข้อมูลของฮาร์ดแวร์ การกระทำใดๆ ภายใต้บัญชีของท่านถือเป็นความรับผิดชอบของท่านทั้งสิ้น
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-[#eff4ff] rounded-lg">
                      <span className="material-symbols-outlined text-[#800020] text-[20px] mt-0.5">
                        router
                      </span>
                      <div>
                        <strong className="text-[#0b1c30] font-medium block">
                          ความปลอดภัยทางกายภาพของอุปกรณ์ (Physical Hardware Security):
                        </strong>
                        ผู้ใช้งานมีหน้าที่ตรวจสอบสภาพแวดล้อมการติดตั้งเซนเซอร์ IoT Gateway และมิเตอร์ไฟฟ้าในพื้นที่ของท่านให้อยู่ในสถานะปลอดภัย ป้องกันการดัดแปลง ต่อสายตรงลัดวงจร หรือการเชื่อมต่อทางกายภาพโดยไม่ได้รับอนุญาต
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-[#eff4ff] rounded-lg">
                      <span className="material-symbols-outlined text-[#800020] text-[20px] mt-0.5">
                        notification_important
                      </span>
                      <div>
                        <strong className="text-[#0b1c30] font-medium block">
                          การแจ้งเตือนเหตุผิดปกติโดยทันที:
                        </strong>
                        หากตรวจพบหรือสงสัยว่ามีการล่วงรู้รหัสผ่าน บัญชีถูกแฮก หรือเซนเซอร์ส่งข้อมูลผิดปกติในลักษณะถูกเจาะระบบ ท่านต้องแจ้งบริษัททันทีทางโทรศัพท์หมายเลข +6692-742-5652 หรืออีเมล
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* SECTION 4 */}
              <article
                id="tos-sec-4"
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-4 scroll-mt-28"
              >
                <div className="flex items-center justify-between pb-1 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#800020]/10 text-[#800020] flex items-center justify-center font-mono font-bold text-xs">
                      04
                    </div>
                    <h2 className="text-2xl sm:text-[28px] text-[#0b1c30] font-semibold tracking-tight">
                      การรักษาความปลอดภัยของข้อมูลและ IoT Telemetry
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs text-[#565e74]">
                    Sec 4.0
                  </span>
                </div>

                <div className="space-y-4 text-base text-[#0b1c30] leading-relaxed">
                  <p>
                    บริษัทตระหนักถึงความสำคัญอย่างยิ่งของข้อมูลทางวิศวกรรม ข้อมูลกระแสไฟฟ้า และข้อมูลส่วนบุคคลตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) สถาปัตยกรรมของ The 8th Floor ได้รับการออกแบบตามมาตรฐานความปลอดภัยทางอุตสาหกรรม:
                  </p>

                  {/* Technical Pipeline Visual Callout */}
                  <div className="p-6 bg-slate-900 text-white rounded-xl flex flex-col gap-3 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-[#ffb3b5] uppercase tracking-wider">
                        สถาปัตยกรรมการส่งข้อมูล (Telemetry Security Pipeline)
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        ENCRYPTION ENGINE v3
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      <div className="p-3 bg-white/5 rounded-lg flex flex-col gap-1">
                        <div className="font-mono text-[12px] text-[#ffb3b5] font-bold">
                          EDGE GATEWAY
                        </div>
                        <p className="text-[13px] text-slate-300">
                          เข้ารหัสข้อมูลระดับฮาร์ดแวร์ก่อนส่งสัญญาณ
                        </p>
                        <span className="font-mono text-[10px] text-slate-400">
                          MQTT over TLS 1.3
                        </span>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg flex flex-col gap-1">
                        <div className="font-mono text-[12px] text-[#ffb3b5] font-bold">
                          IN-TRANSIT
                        </div>
                        <p className="text-[13px] text-slate-300">
                          อุโมงค์สื่อสารความมั่นคงสูง ป้องกัน Man-in-the-Middle
                        </p>
                        <span className="font-mono text-[10px] text-slate-400">
                          AES-256 Bit GCM
                        </span>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg flex flex-col gap-1">
                        <div className="font-mono text-[12px] text-[#ffb3b5] font-bold">
                          AT-REST CLOUD
                        </div>
                        <p className="text-[13px] text-slate-300">
                          ฐานข้อมูล Time-Series สำรองคู่ขนานแบบ Redundant
                        </p>
                        <span className="font-mono text-[10px] text-slate-400">
                          Encrypted Snapshot
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#565e74]">
                    บริษัทจะไม่นำข้อมูลปริมาณการใช้ไฟฟ้าหรือข้อมูลการดำเนินงานขององค์กรท่านไปเปิดเผย ขาย หรือแลกเปลี่ยนให้แก่บุคคลภายนอก เว้นแต่กรณีได้รับคำสั่งจากหน่วยงานราชการตามกฎหมาย หรือได้รับความยินยอมเป็นหนังสือจากท่าน
                  </p>
                </div>
              </article>

              {/* SECTION 5 */}
              <article
                id="tos-sec-5"
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-4 scroll-mt-28"
              >
                <div className="flex items-center justify-between pb-1 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#800020]/10 text-[#800020] flex items-center justify-center font-mono font-bold text-xs">
                      05
                    </div>
                    <h2 className="text-2xl sm:text-[28px] text-[#0b1c30] font-semibold tracking-tight">
                      ข้อจำกัดความรับผิดชอบและการรับประกัน (SLA &amp; Limitations)
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs text-[#565e74]">
                    Sec 5.0
                  </span>
                </div>

                <div className="space-y-4 text-base text-[#0b1c30] leading-relaxed">
                  <p>
                    บริษัทมุ่งมั่นในการให้บริการด้วยความเป็นเลิศ โดยตั้งเป้าหมายความพร้อมใช้งานของระบบ (Target System Uptime) ไม่ต่ำกว่า{" "}
                    <strong>99.4% ในแต่ละรอบปีปฏิทิน</strong> สำหรับบริการคลาวด์และแดชบอร์ด อย่างไรก็ดี บริการถูกจัดหาให้ในลักษณะ{" "}
                    <em>"ตามสภาพที่เป็นอยู่" (AS IS)</em> และ{" "}
                    <em>"ตามที่มีอยู่" (AS AVAILABLE)</em>
                  </p>

                  <div className="p-4 bg-[#eff4ff] rounded-lg flex flex-col gap-2">
                    <span className="font-bold text-xs text-[#0b1c30] uppercase tracking-wider">
                      ข้อยกเว้นความรับผิดชอบ (Exceptions to Liability)
                    </span>
                    <p className="text-sm text-[#565e74]">
                      บริษัทจะไม่รับผิดชอบต่อความเสียหาย ความล่าช้า หรือการสูญหายของข้อมูล ในกรณีดังต่อไปนี้:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-[#565e74]">
                      <li>
                        การขัดข้องของเครือข่ายโทรคมนาคมภายนอก (Cellular 4G/5G, LoRaWAN, อินเทอร์เน็ตบ้านของผู้ใช้)
                      </li>
                      <li>
                        การดับของกระแสไฟฟ้า การเกิดไฟกระชาก (Power Surge) รุนแรงที่ทำให้อุปกรณ์เซนเซอร์ชำรุด
                      </li>
                      <li>
                        เหตุสุดวิสัย (Force Majeure) เช่น ภัยธรรมชาติ อุทกภัย ฟ้าผ่า หรือการนัดหยุดงานของหน่วยงานภายนอก
                      </li>
                      <li>
                        การปรับปรุงและบำรุงรักษาระบบตามกำหนดการ (Scheduled Maintenance) ซึ่งจะแจ้งล่วงหน้าอย่างน้อย 48 ชั่วโมง
                      </li>
                    </ul>
                  </div>

                  <p className="text-sm text-[#565e74]">
                    ในขอบเขตสูงสุดที่กฎหมายอนุญาต ความรับผิดรวมสูงสุดของบริษัทสำหรับความเสียหายใดๆ จะจำกัดอยู่ที่ไม่เกินจำนวนเงินค่าบริการที่ท่านได้ชำระแก่บริษัทในช่วงเวลา 3 เดือนก่อนเกิดเหตุดังกล่าว
                  </p>
                </div>
              </article>

              {/* SECTION 6 */}
              <article
                id="tos-sec-6"
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-4 scroll-mt-28"
              >
                <div className="flex items-center justify-between pb-1 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#800020]/10 text-[#800020] flex items-center justify-center font-mono font-bold text-xs">
                      06
                    </div>
                    <h2 className="text-2xl sm:text-[28px] text-[#0b1c30] font-semibold tracking-tight">
                      ทรัพย์สินทางปัญญา (Intellectual Property Rights)
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs text-[#565e74]">
                    Sec 6.0
                  </span>
                </div>

                <div className="space-y-4 text-base text-[#0b1c30] leading-relaxed">
                  <p>
                    สิทธิ์ในทรัพย์สินทางปัญญาทั้งหมด ไม่ว่าจะเป็นสิทธิบัตร เครื่องหมายการค้า ความลับทางการค้า ลิขสิทธิ์ในซอร์สโค้ด โมเดลปัญญาประดิษฐ์ (AI Prediction Algorithms) ตรรกะการคำนวณมิเตอร์ไฟฟ้า และการออกแบบส่วนประสานงานผู้ใช้ เป็นกรรมสิทธิ์ของ{" "}
                    <strong>บริษัท ดิเอทฟลอร์ จำกัด</strong> และสถาบันวิจัยพันธมิตรแต่เพียงผู้เดียว
                  </p>

                  <div className="bg-[#eff4ff] p-4 rounded-lg flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#800020] text-[24px] mt-0.5">
                      copyright
                    </span>
                    <div className="text-sm text-[#565e74]">
                      <span className="text-[#0b1c30] font-semibold block mb-1">
                        การคุ้มครองตราสินค้าและซอฟต์แวร์:
                      </span>
                      เครื่องหมายการค้า "The 8th Floor", โลโก้สัญลักษณ์อินฟินิตี้หกเหลี่ยม, แพลตฟอร์ม "SGD Platform", และ "ABC Homey" เป็นเครื่องหมายการค้าจดทะเบียน ห้ามผู้ใดนำไปใช้ ดัดแปลง หรืออ้างสิทธิ์โดยไม่ได้รับความยินยอมล่วงหน้าเป็นลายลักษณ์อักษร
                    </div>
                  </div>
                </div>
              </article>

              {/* SECTION 7 */}
              <article
                id="tos-sec-7"
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-[#e5eeff] flex flex-col gap-4 scroll-mt-28"
              >
                <div className="flex items-center justify-between pb-1 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#800020]/10 text-[#800020] flex items-center justify-center font-mono font-bold text-xs">
                      07
                    </div>
                    <h2 className="text-2xl sm:text-[28px] text-[#0b1c30] font-semibold tracking-tight">
                      กฎหมายที่ใช้บังคับและการระงับข้อพิพาท (Governing Law)
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs text-[#565e74]">
                    Sec 7.0
                  </span>
                </div>

                <div className="space-y-4 text-base text-[#0b1c30] leading-relaxed">
                  <p>
                    ข้อกำหนดและเงื่อนไขการใช้บริการฉบับนี้ ให้อยู่ภายใต้การบังคับใช้ ตีความ และควบคุมตาม{" "}
                    <strong>กฎหมายแห่งราชอาณาจักรไทย</strong> โดยไม่คำนึงถึงหลักแห่งการขัดกันของกฎหมาย
                  </p>

                  <div className="bg-[#eff4ff] p-4 rounded-lg flex flex-col gap-2 text-sm text-[#565e74]">
                    <strong className="text-[#0b1c30] font-medium">
                      ขั้นตอนการระงับข้อพิพาท:
                    </strong>
                    <ol className="list-decimal pl-5 space-y-1">
                      <li>
                        คู่สัญญาตกลงที่จะใช้ความพยายามอย่างสุจริตในการเจรจาปรึกษาหารือเพื่อยุติข้อขัดแย้งเป็นเวลาไม่น้อยกว่า 30 วัน นับแต่วันที่ฝ่ายใดฝ่ายหนึ่งส่งหนังสือแจ้งข้อพิพาท
                      </li>
                      <li>
                        หากไม่สามารถหาข้อยุติได้ ข้อพิพาทจะถูกส่งไปยังศาลที่มีเขตอำนาจในประเทศไทยเพื่อการวินิจฉัยชี้ขาดขั้นสุดท้ายต่อไป
                      </li>
                    </ol>
                  </div>
                </div>
              </article>

              {/* Official Compliance Sign-off Card */}
              <div className="bg-[#e5eeff] p-6 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#800020] text-white flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">
                      assignment_turned_in
                    </span>
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[#0b1c30] block">
                      สถานะการบังคับใช้เอกสารฉบับทางการ
                    </span>
                    <span className="font-mono text-xs text-[#565e74]">
                      มีผลสมบูรณ์นับแต่วันที่ระบุในประกาศจนกว่าจะมีการแก้ไข
                    </span>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-[#800020] bg-white px-3 py-1.5 rounded shadow-sm">
                  STATUS: ACTIVE &amp; BINDING
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Legal & Inquiries Contact Section */}
        <section
          id="legal-contact"
          className="w-full bg-[#eff4ff] py-10 px-6 sm:px-8"
        >
          <div className="max-w-[1280px] mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-[#e5eeff]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Legal Info */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#800020] text-[24px]">
                    gavel
                  </span>
                  <span className="font-bold text-xs text-[#800020] uppercase tracking-wider">
                    ติดต่อฝ่ายกำกับดูแลสัญญา
                  </span>
                </div>
                <h2 className="text-2xl sm:text-[28px] text-[#0b1c30] font-bold tracking-tight">
                  ติดต่อฝ่ายกฎหมายและสัญญาบริการ
                </h2>
                <p className="text-base text-[#565e74] leading-relaxed">
                  หากท่านมีข้อสงสัยเกี่ยวกับข้อกำหนดและเงื่อนไขการใช้บริการ หรือต้องการประสานงานเกี่ยวกับสัญญาว่าจ้างบริการเทคโนโลยีเฉพาะกลุ่ม สามารถติดต่อฝ่ายกำกับดูแลของบริษัทได้โดยตรง
                </p>

                <div className="flex flex-col gap-3 mt-2 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#800020] text-[20px] mt-0.5">
                      business
                    </span>
                    <div>
                      <strong className="text-[#0b1c30] block">
                        The 8th Floor Co., Ltd. (Legal &amp; Compliance)
                      </strong>
                      <span className="text-[#565e74]">
                        บริษัท ดิเอทฟลอร์ จำกัด (สำนักงานฝ่ายข้อตกลงและสิทธิ์)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#800020] text-[20px]">
                      mail
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <a
                        className="font-mono text-xs text-[#800020] hover:underline"
                        href="mailto:legal@the8th-floor.com"
                      >
                        legal@the8th-floor.com
                      </a>
                      <span className="text-[#565e74]">/</span>
                      <a
                        className="font-mono text-xs text-[#800020] hover:underline"
                        href="mailto:the8thfloorcompany@gmail.com"
                      >
                        the8thfloorcompany@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#800020] text-[20px]">
                      call
                    </span>
                    <span className="font-mono text-xs text-[#0b1c30] font-semibold">
                      +6692-742-5652
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#800020] text-[20px] mt-0.5">
                      map
                    </span>
                    <span className="text-[#565e74]">
                      ศูนย์นวัตกรรม มหาวิทยาลัยเชียงใหม่ / อาคารปฏิบัติการกรุงเทพฯ ประเทศไทย
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Form for Legal Query */}
              <div className="lg:col-span-7 bg-[#eff4ff] p-6 rounded-xl flex flex-col gap-4">
                <span className="text-lg font-semibold text-[#0b1c30]">
                  ส่งข้อสอบถามหรือขอเอกสารสัญญาเพิ่มเติม
                </span>

                {submittedNotice && (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">
                      check_circle
                    </span>
                    <span>
                      ระบบได้รับคำร้องของท่านเรียบร้อยแล้ว ทีมงานฝ่ายกฎหมายจะติดต่อกลับภายใน 1-2 วันทำการ
                    </span>
                  </div>
                )}

                <form
                  onSubmit={handleLegalSubmit}
                  className="flex flex-col gap-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-xs text-[#565e74] uppercase tracking-wider">
                        ชื่อ-นามสกุล ผู้ติดต่อ
                      </label>
                      <input
                        type="text"
                        required
                        value={legalForm.name}
                        onChange={(e) =>
                          setLegalForm({ ...legalForm, name: e.target.value })
                        }
                        placeholder="นายสมชาย นามสมมติ"
                        className="h-11 px-3 bg-white text-[#0b1c30] rounded text-sm outline-none focus:ring-2 focus:ring-[#800020] shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-xs text-[#565e74] uppercase tracking-wider">
                        ชื่อหน่วยงาน / องค์กร
                      </label>
                      <input
                        type="text"
                        value={legalForm.org}
                        onChange={(e) =>
                          setLegalForm({ ...legalForm, org: e.target.value })
                        }
                        placeholder="บริษัท เอนเนอร์ยี่ ซิสเต็มส์ จำกัด"
                        className="h-11 px-3 bg-white text-[#0b1c30] rounded text-sm outline-none focus:ring-2 focus:ring-[#800020] shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-xs text-[#565e74] uppercase tracking-wider">
                        อีเมลติดต่อกลับ
                      </label>
                      <input
                        type="email"
                        required
                        value={legalForm.email}
                        onChange={(e) =>
                          setLegalForm({ ...legalForm, email: e.target.value })
                        }
                        placeholder="corporate@company.com"
                        className="h-11 px-3 bg-white text-[#0b1c30] rounded text-sm outline-none focus:ring-2 focus:ring-[#800020] shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-xs text-[#565e74] uppercase tracking-wider">
                        หัวข้อข้อกำหนดที่เกี่ยวข้อง
                      </label>
                      <select
                        value={legalForm.topic}
                        onChange={(e) =>
                          setLegalForm({ ...legalForm, topic: e.target.value })
                        }
                        className="h-11 px-3 bg-white text-[#0b1c30] rounded text-sm outline-none focus:ring-2 focus:ring-[#800020] shadow-sm"
                      >
                        <option>
                          สอบถามขอบเขตการใช้งานซอฟต์แวร์ (Section 2)
                        </option>
                        <option>
                          ขอเอกสาร SLA สัญญาความพร้อมใช้งาน 99.4% (Section 5)
                        </option>
                        <option>
                          การคุ้มครองข้อมูลทางไกล Telemetry (Section 4)
                        </option>
                        <option>ข้อตกลง Enterprise SLA เฉพาะองค์กร</option>
                        <option>อื่น ๆ</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="font-bold text-xs text-[#565e74] uppercase tracking-wider">
                      รายละเอียดข้อสอบถามหรือคำขอ
                    </label>
                    <textarea
                      rows="3"
                      required
                      value={legalForm.message}
                      onChange={(e) =>
                        setLegalForm({ ...legalForm, message: e.target.value })
                      }
                      placeholder="ระบุรายละเอียดที่ท่านต้องการสอบถามหรือขอความชัดเจน..."
                      className="p-3 bg-white text-[#0b1c30] rounded text-sm outline-none focus:ring-2 focus:ring-[#800020] shadow-sm resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    <span className="font-mono text-[11px] text-[#565e74]">
                      - ข้อมูลจะถูกจัดเก็บตามนโยบายความเป็นส่วนตัว (PDPA)
                    </span>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded bg-[#800020] text-white text-sm font-medium hover:bg-[#800020]/90 transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>ส่งคำร้องฝ่ายกฎหมาย</span>
                      <span className="material-symbols-outlined text-[18px]">
                        send
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}