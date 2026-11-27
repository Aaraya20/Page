import React, { useState, useEffect } from "react";

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState("section-1");

  const tocItems = [
    { id: "section-1", num: "01", title: "1. Introduction & Scope" },
    {
      id: "section-2",
      num: "02",
      title: "2. Data We Collect (Telemetry & Identity)",
    },
    { id: "section-3", num: "03", title: "3. Purpose of Processing" },
    {
      id: "section-4",
      num: "04",
      title: "4. Data Security & Storage (AES-256)",
    },
    {
      id: "section-5",
      num: "05",
      title: "5. Data Subject Rights (PDPA 2019)",
    },
    { id: "section-6", num: "06", title: "6. Cookies & Device Trackers" },
    {
      id: "section-7",
      num: "07",
      title: "7. Data Protection Officer (DPO) Contact",
    },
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

  return (
    <main className="w-full pt-20 bg-[#F8F9FA]">
      <div className="flex flex-col w-full">
        {/* Top Banner / Title Header Area */}
        <section className="w-full bg-white border-b border-[#E2E8F0] px-6 sm:px-8 py-10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#800020] text-white font-bold text-xs uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff828a] animate-pulse" />
                  PDPA Compliance Verified
                </span>
                <span className="font-mono text-xs text-[#64748B]">
                  DOC-REF: T8F-POL-PDPA-2025
                </span>
              </div>

              <h1 className="text-3xl sm:text-[40px] font-bold text-[#0F172A] tracking-tight leading-tight">
                Privacy Policy{" "}
                <span className="font-normal text-[#64748B] text-xl block sm:inline sm:ml-2">
                  (นโยบายความเป็นส่วนตัว)
                </span>
              </h1>

              <p className="text-base text-[#475569] leading-relaxed">
                บริษัท ดิเอทฟลอร์ จำกัด (The 8th Floor Co., Ltd.) ให้ความสำคัญสูงสุดต่อการคุ้มครองข้อมูลส่วนบุคคลตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (Thailand Personal Data Protection Act - PDPA) ตลอดจนมาตรฐานการรักษาความมั่นคงปลอดภัยสารสนเทศของระบบ IoT และบริการคลาวด์อุตสาหกรรม
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
              <div className="flex flex-col p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] shadow-sm">
                <span className="font-bold text-xs text-[#64748B] uppercase tracking-wider">
                  Last Revision
                </span>
                <span className="font-mono text-sm text-[#0F172A] font-semibold">
                  18 May 2025
                </span>
                <span className="font-mono text-xs text-[#64748B]">
                  Version 2.4.1 (Stable)
                </span>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center justify-center gap-1.5 px-6 py-4 bg-[#800020] text-white rounded font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-sm transition-all group cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] group-hover:-translate-y-0.5 transition-transform">
                  print
                </span>
                Print / PDF
              </button>
            </div>
          </div>
        </section>

        {/* Main Body: Two-Column Legal Layout with Sticky Sidebar */}
        <section className="w-full px-6 sm:px-8 py-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sticky Sidebar Navigation Table of Contents */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-4">
              <div className="bg-white border border-[#E2E8F0] p-6 rounded shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between pb-1">
                  <span className="font-bold text-xs text-[#800020] uppercase tracking-wider">
                    Document Structure
                  </span>
                  <span className="font-mono text-xs text-[#64748B]">
                    7 Clauses
                  </span>
                </div>

                <nav className="flex flex-col space-y-1 text-sm">
                  {tocItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => handleScrollToSection(e, item.id)}
                        className={`flex items-center justify-between px-2.5 py-2 rounded transition-colors ${
                          isActive
                            ? "bg-[#800020] text-white font-semibold"
                            : "text-[#334155] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        <span
                          className={`font-mono text-xs ${
                            isActive ? "text-white/80" : "text-[#94A3B8]"
                          }`}
                        >
                          {item.num}
                        </span>
                      </a>
                    );
                  })}
                </nav>

                <div className="mt-2 p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[#800020] text-[20px]">
                      verified_user
                    </span>
                    <span className="text-sm text-[#0F172A] font-semibold">
                      Regulatory Framework
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Governed by the Personal Data Protection Committee (PDPC) of Thailand and ISO/IEC 27001 cybersecurity architectural controls.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] p-4 rounded shadow-sm flex items-start gap-3">
                <span className="material-symbols-outlined text-[#800020] text-[24px] mt-0.5">
                  contact_support
                </span>
                <div className="flex flex-col">
                  <span className="text-sm text-[#0F172A] font-semibold">
                    Questions or Data Requests?
                  </span>
                  <span className="text-xs text-[#64748B]">
                    Our compliance desk is operational Mon-Fri 09:00 - 18:00 ICT.
                  </span>
                  <a
                    href="#section-7"
                    onClick={(e) => handleScrollToSection(e, "section-7")}
                    className="mt-2 text-[#800020] font-bold text-xs uppercase tracking-wider hover:underline flex items-center gap-1"
                  >
                    Contact Compliance Desk{" "}
                    <span className="material-symbols-outlined text-[14px]">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Main Legal Articles */}
            <article className="lg:col-span-8 flex flex-col space-y-8">
              {/* Section 1 */}
              <section
                id="section-1"
                className="scroll-mt-28 bg-white border border-[#E2E8F0] p-6 rounded shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#800020] text-white font-semibold">
                      01
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A]">
                      1. Introduction &amp; Scope
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#64748B] hidden sm:inline">
                    บทนำและขอบเขต
                  </span>
                </div>

                <p className="text-base text-[#334155] leading-relaxed">
                  บริษัท ดิเอทฟลอร์ จำกัด (“บริษัท”, “พวกเรา”, หรือ “The 8th Floor”) ตระหนักและเคารพในสิทธิความเป็นส่วนตัวของคู่ค้า ลูกค้า พันธมิตรทางธุรกิจ และผู้ใช้งานทุกคน นโยบายความเป็นส่วนตัวฉบับนี้กำหนดขึ้นเพื่อให้ท่านได้รับทราบแนวทาง วิธีการปฏิบัติ ตลอดจนหลักเกณฑ์ในการเก็บรวบรวม ใช้ เปิดเผย และปกป้องข้อมูลส่วนบุคคลตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)
                </p>
                <p className="text-base text-[#334155] leading-relaxed">
                  ขอบเขตของนโยบายนี้ครอบคลุมการให้บริการบนเว็บไซต์ทางการ แพลตฟอร์มคลาวด์ แอปพลิเคชัน อุปกรณ์เชื่อมต่อ IoT (Internet of Things) การให้บริการวิศวกรรมฮาร์ดแวร์และซอฟต์แวร์ รวมถึงระบบสื่อสารโทรมาตร (Telemetry Gateway Architecture) ตลอดจนการติดต่อสื่อสารทางธุรกิจทุกช่องทาง
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#800020] text-[22px] shrink-0">
                      devices
                    </span>
                    <div>
                      <h4 className="text-sm text-[#0F172A] font-semibold">
                        IoT &amp; Cloud Scope
                      </h4>
                      <p className="text-xs text-[#64748B] mt-1">
                        ครอบคลุมข้อมูลที่ส่งผ่าน Edge Gateway อุปกรณ์เซนเซอร์ และ Web Application
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#800020] text-[22px] shrink-0">
                      gavel
                    </span>
                    <div>
                      <h4 className="text-sm text-[#0F172A] font-semibold">
                        Thailand Jurisdiction
                      </h4>
                      <p className="text-xs text-[#64748B] mt-1">
                        ปฏิบัติตามกฎหมายไทยและข้อกำหนดของคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.)
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 2 */}
              <section
                id="section-2"
                className="scroll-mt-28 bg-white border border-[#E2E8F0] p-6 rounded shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#800020] text-white font-semibold">
                      02
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A]">
                      2. Data We Collect
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#64748B] hidden sm:inline">
                    ข้อมูลส่วนบุคคลที่เก็บรวบรวม
                  </span>
                </div>

                <p className="text-base text-[#334155] leading-relaxed">
                  The 8th Floor เก็บรวบรวมข้อมูลส่วนบุคคลเท่าที่จำเป็นตามวัตถุประสงค์อันชอบด้วยกฎหมาย โดยแบ่งออกเป็นประเภทหลัก ดังนี้:
                </p>

                <div className="space-y-4">
                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="material-symbols-outlined text-[#800020] text-[20px]">
                        badge
                      </span>
                      <h3 className="text-base text-[#0F172A] font-semibold">
                        2.1 ข้อมูลแสดงตัวตนและการติดต่อ (Identity &amp; Contact Data)
                      </h3>
                    </div>
                    <ul className="text-sm text-[#475569] space-y-1.5 list-disc list-inside">
                      <li>
                        ชื่อ-นามสกุล, ตำแหน่งงาน, ชื่อบริษัทหรือองค์กรต้นสังกัด
                      </li>
                      <li>
                        ที่อยู่อีเมลสำหรับติดต่อทางธุรกิจ (Business Email) และหมายเลขโทรศัพท์
                      </li>
                      <li>
                        เอกสารระบุตัวตนทางนิติกรรมสัญญา เช่น เอกสารรับรองการแต่งตั้งตัวแทนผู้มีอำนาจ
                      </li>
                      <li>
                        ประวัติการสื่อสาร ข้อความในแบบฟอร์มติดต่อสอบถาม (Inquiry Forms) และบันทึกคำขอบริการ
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="material-symbols-outlined text-[#800020] text-[20px]">
                        router
                      </span>
                      <h3 className="text-base text-[#0F172A] font-semibold">
                        2.2 ข้อมูลการใช้งานระบบและโทรมาตร (Telemetry &amp; IoT Operational Data)
                      </h3>
                    </div>
                    <p className="text-sm text-[#475569] mb-2">
                      ในการเชื่อมต่อกับแพลตฟอร์ม Smart IoT Gateway และอุปกรณ์สื่อสารข้อมูล:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs text-[#1E293B]">
                      <div className="bg-white border border-[#E2E8F0] p-2.5 rounded">
                        <span className="text-[#800020] font-bold">
                          DEVICE_ID:
                        </span>{" "}
                        รหัสประจำตัวอุปกรณ์, MAC Address, IMEI โมดูล
                      </div>
                      <div className="bg-white border border-[#E2E8F0] p-2.5 rounded">
                        <span className="text-[#800020] font-bold">
                          NETWORK_LOG:
                        </span>{" "}
                        IP Address, Timestamp, MQTT/HTTP Handshake
                      </div>
                      <div className="bg-white border border-[#E2E8F0] p-2.5 rounded">
                        <span className="text-[#800020] font-bold">
                          SENSOR_VALUES:
                        </span>{" "}
                        ค่าพารามิเตอร์การวัด, การใช้พลังงาน, สถานะ Relay
                      </div>
                      <div className="bg-white border border-[#E2E8F0] p-2.5 rounded">
                        <span className="text-[#800020] font-bold">
                          AUDIT_TRAIL:
                        </span>{" "}
                        บันทึกการเข้าสู่ระบบ, การสั่งการควบคุมอุปกรณ์ (Commands)
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 3 */}
              <section
                id="section-3"
                className="scroll-mt-28 bg-white border border-[#E2E8F0] p-6 rounded shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#800020] text-white font-semibold">
                      03
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A]">
                      3. Purpose of Processing
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#64748B] hidden sm:inline">
                    วัตถุประสงค์ในการประมวลผลข้อมูล
                  </span>
                </div>

                <p className="text-base text-[#334155] leading-relaxed">
                  เราประมวลผลข้อมูลส่วนบุคคลบนฐานกฎหมายที่กำหนดไว้ใน PDPA (เช่น ฐานสัญญา, ฐานประโยชน์ชอบด้วยกฎหมาย หรือความยินยอมชัดแจ้ง) สำหรับจุดประสงค์ดังต่อไปนี้:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1.5">
                    <div className="w-10 h-10 rounded bg-[#800020] text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">
                        mobile_arrow_right
                      </span>
                    </div>
                    <h3 className="text-base text-[#0F172A] font-semibold">
                      Service Delivery
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      เพื่อส่งมอบบริการ พัฒนาระบบ จัดหาฮาร์ดแวร์ IoT จัดส่งสินค้า และสนับสนุนด้านเทคนิคตามสัญญาบริการ (SLA)
                    </p>
                  </div>

                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1.5">
                    <div className="w-10 h-10 rounded bg-[#800020] text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">
                        monitoring
                      </span>
                    </div>
                    <h3 className="text-base text-[#0F172A] font-semibold">
                      System Diagnostics
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      วิเคราะห์ประสิทธิภาพการทำงานของเฟิร์มแวร์ คลาวด์แพลตฟอร์ม ตรวจจับข้อผิดพลาดการเชื่อมต่อ และเพิ่มความเสถียร
                    </p>
                  </div>

                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1.5">
                    <div className="w-10 h-10 rounded bg-[#800020] text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">
                        security_update_good
                      </span>
                    </div>
                    <h3 className="text-base text-[#0F172A] font-semibold">
                      Security &amp; Compliance
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      ป้องกันภัยคุกคามทางไซเบอร์ ตรวจสอบการเข้าถึงที่ไม่ได้รับอนุญาต และปฏิบัติตามภาระผูกพันทางกฎหมายของรัฐ
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 4 */}
              <section
                id="section-4"
                className="scroll-mt-28 bg-white border border-[#E2E8F0] p-6 rounded shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#800020] text-white font-semibold">
                      04
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A]">
                      4. Data Security &amp; Storage
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#64748B] hidden sm:inline">
                    ความมั่นคงปลอดภัยและการจัดเก็บ
                  </span>
                </div>

                <p className="text-base text-[#334155] leading-relaxed">
                  The 8th Floor ได้กำหนดมาตรการเชิงเทคนิคและเชิงบริหารจัดการ (Technical and Organizational Measures) ที่เข้มงวดสอดคล้องกับมาตรฐานความปลอดภัยระดับองค์กร เพื่อคุ้มครองข้อมูลจากการสูญหาย การเข้าถึง ทำลาย ใช้ ดัดแปลง หรือเปิดเผยโดยมิชอบ:
                </p>

                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5 p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                    <span className="material-symbols-outlined text-[#800020] text-[24px] mt-0.5">
                      key
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm text-[#0F172A] font-semibold">
                        Advanced Encryption Standard (AES-256)
                      </span>
                      <span className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                        ข้อมูล telemetry และข้อมูลระบุตัวตนทั้งหมดที่จัดเก็บในฐานข้อมูล (Data at Rest) ถูกเข้ารหัสด้วยอัลกอริทึม AES-256 และการส่งผ่านข้อมูลเครือข่าย (Data in Transit) จะถูกคุ้มครองด้วยโปรโตคอล TLS 1.3 / mTLS ระดับอุปกรณ์
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                    <span className="material-symbols-outlined text-[#800020] text-[24px] mt-0.5">
                      admin_panel_settings
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm text-[#0F172A] font-semibold">
                        Strict Role-Based Access Control (RBAC) &amp; MFA
                      </span>
                      <span className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                        การเข้าถึงข้อมูลถูกจำกัดไว้เฉพาะบุคลากรที่ได้รับมอบหมายตามหลัก Least Privilege โดยต้องยืนยันตัวตนแบบหลายปัจจัย (Multi-Factor Authentication) พร้อมทั้งเก็บบันทึก Audit Logs ที่ไม่สามารถแก้ไขได้
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                    <span className="material-symbols-outlined text-[#800020] text-[24px] mt-0.5">
                      cloud_done
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm text-[#0F172A] font-semibold">
                        Data Retention Period (ระยะเวลาการเก็บรักษา)
                      </span>
                      <span className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                        บริษัทจะจัดเก็บข้อมูลส่วนบุคคลไว้ตลอดระยะเวลาที่จำเป็นต่อการบรรลุวัตถุประสงค์ หรือตราบเท่าที่สัญญายังมีผลบังคับใช้ และจัดเก็บเพิ่มเติมไม่เกิน 10 ปีเพื่อวัตถุประสงค์ทางกฎหมายและการดำเนินคดี หลังจากนั้นจะทำการทำลายข้อมูลหรือทำให้เป็นข้อมูลนิรนาม (Anonymization) อย่างถาวร
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 5 */}
              <section
                id="section-5"
                className="scroll-mt-28 bg-white border border-[#E2E8F0] p-6 rounded shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#800020] text-white font-semibold">
                      05
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A]">
                      5. Data Subject Rights
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#64748B] hidden sm:inline">
                    สิทธิของเจ้าของข้อมูล (PDPA 2019)
                  </span>
                </div>

                <p className="text-base text-[#334155] leading-relaxed">
                  ท่านในฐานะเจ้าของข้อมูลส่วนบุคคล มีสิทธิตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 ดังต่อไปนี้ ซึ่งสามารถแจ้งความประสงค์ได้ผ่านช่องทางที่ระบุไว้ในข้อ 7:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#800020] text-[18px]">
                        visibility
                      </span>
                      <span className="text-sm text-[#0F172A] font-semibold">
                        สิทธิในการเข้าถึง (Right to Access)
                      </span>
                    </div>
                    <span className="text-xs text-[#64748B]">
                      ขอรับสำเนาข้อมูลส่วนบุคคลของท่านและขอให้เปิดเผยการได้มาซึ่งข้อมูล
                    </span>
                  </div>

                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#800020] text-[18px]">
                        edit_note
                      </span>
                      <span className="text-sm text-[#0F172A] font-semibold">
                        สิทธิในการแก้ไข (Right to Rectification)
                      </span>
                    </div>
                    <span className="text-xs text-[#64748B]">
                      ขอให้แก้ไขข้อมูลให้ถูกต้อง เป็นปัจจุบัน สมบูรณ์ และไม่ก่อให้เกิดความเข้าใจผิด
                    </span>
                  </div>

                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#800020] text-[18px]">
                        delete
                      </span>
                      <span className="text-sm text-[#0F172A] font-semibold">
                        สิทธิในการลบ (Right to Erasure)
                      </span>
                    </div>
                    <span className="text-xs text-[#64748B]">
                      ขอลบหรือทำลายข้อมูล หรือทำให้ข้อมูลไม่สามารถระบุตัวบุคคลได้ตามเงื่อนไขกฎหมาย
                    </span>
                  </div>

                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#800020] text-[18px]">
                        block
                      </span>
                      <span className="text-sm text-[#0F172A] font-semibold">
                        สิทธิในการคัดค้าน (Right to Object)
                      </span>
                    </div>
                    <span className="text-xs text-[#64748B]">
                      คัดค้านการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคลในบางกรณี
                    </span>
                  </div>

                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#800020] text-[18px]">
                        swap_horiz
                      </span>
                      <span className="text-sm text-[#0F172A] font-semibold">
                        สิทธิในการโอนย้าย (Data Portability)
                      </span>
                    </div>
                    <span className="text-xs text-[#64748B]">
                      ขอรับข้อมูลในรูปแบบอิเล็กทรอนิกส์ที่สามารถใช้งานร่วมกันได้
                    </span>
                  </div>

                  <div className="p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#800020] text-[18px]">
                        pause_circle
                      </span>
                      <span className="text-sm text-[#0F172A] font-semibold">
                        สิทธิระงับการใช้ (Restriction)
                      </span>
                    </div>
                    <span className="text-xs text-[#64748B]">
                      ขอให้ระงับการใช้ข้อมูลชั่วคราวระหว่างการตรวจสอบความถูกต้อง
                    </span>
                  </div>
                </div>
              </section>

              {/* Section 6 */}
              <section
                id="section-6"
                className="scroll-mt-28 bg-white border border-[#E2E8F0] p-6 rounded shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#800020] text-white font-semibold">
                      06
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A]">
                      6. Cookies &amp; Tracking Technologies
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#64748B] hidden sm:inline">
                    นโยบายการใช้คุกกี้
                  </span>
                </div>

                <p className="text-base text-[#334155] leading-relaxed">
                  เว็บไซต์และแดชบอร์ด IoT ของ The 8th Floor มีการใช้งานคุกกี้ (Cookies) และเทคโนโลยีการจัดเก็บบนเบราว์เซอร์เพื่อจดจำการตั้งค่า วิเคราะห์ข้อมูลสถิติการใช้งาน และเสริมประสิทธิภาพความปลอดภัยของเซสชัน:
                </p>

                <div className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] gap-2">
                    <div>
                      <span className="text-sm text-[#0F172A] font-semibold block">
                        Strictly Necessary Cookies
                      </span>
                      <span className="text-xs text-[#64748B]">
                        จำเป็นต่อการทำงานพื้นฐาน เช่น การรักษาความปลอดภัย การตรวจสอบสิทธิ์การเข้าสู่ระบบ
                      </span>
                    </div>
                    <span className="font-bold text-xs text-[#800020] uppercase shrink-0">
                      Always Active
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded bg-[#F8FAFC] border border-[#E2E8F0] gap-2">
                    <div>
                      <span className="text-sm text-[#0F172A] font-semibold block">
                        Analytics &amp; Performance Cookies
                      </span>
                      <span className="text-xs text-[#64748B]">
                        ช่วยรวบรวมข้อมูลสถิติเพื่อนำมาปรับปรุงความเร็วและประสบการณ์ในการแสดงผลข้อมูล
                      </span>
                    </div>
                    <span className="font-semibold text-xs text-[#64748B] uppercase shrink-0">
                      Optional / Managed
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#64748B]">
                  ท่านสามารถปิดการใช้งานคุกกี้ที่ไม่จำเป็นผ่านการตั้งค่าเบราว์เซอร์ของท่านได้ตลอดเวลา อย่างไรก็ตามอาจส่งผลให้การใช้งานฟังก์ชันบางส่วนของแดชบอร์ดทำงานได้ไม่สมบูรณ์
                </p>
              </section>

              {/* Section 7 */}
              <section
                id="section-7"
                className="scroll-mt-28 bg-white border border-[#E2E8F0] p-6 rounded shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#800020] text-white font-semibold">
                      07
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A]">
                      7. Data Protection Officer (DPO) Contact
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#64748B] hidden sm:inline">
                    ช่องทางติดต่อเจ้าหน้าที่คุ้มครองข้อมูล
                  </span>
                </div>

                <p className="text-base text-[#334155] leading-relaxed">
                  หากท่านมีข้อสงสัย ข้อเสนอแนะ หรือประสงค์จะใช้สิทธิของเจ้าของข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 กรุณาติดต่อเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (Data Protection Officer - DPO) ของบริษัท ดิเอทฟลอร์ จำกัด ตามรายละเอียดด้านล่าง:
                </p>

                <div className="p-6 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[#800020] text-[24px]">
                        verified
                      </span>
                      <span className="text-base text-[#0F172A] font-semibold">
                        เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (DPO Team)
                      </span>
                    </div>
                    <span className="text-sm text-[#475569]">
                      บริษัท ดิเอทฟลอร์ จำกัด (The 8th Floor Co., Ltd.)
                    </span>

                    <div className="space-y-1.5 mt-2">
                      <div className="flex items-center gap-1.5 text-sm text-[#334155]">
                        <span className="material-symbols-outlined text-[#800020] text-[18px]">
                          mail
                        </span>
                        <a
                          className="hover:underline font-mono text-xs text-[#800020] font-semibold"
                          href="mailto:privacy@the8th-floor.com"
                        >
                          privacy@the8th-floor.com
                        </a>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-[#334155]">
                        <span className="material-symbols-outlined text-[#800020] text-[18px]">
                          call
                        </span>
                        <a
                          className="hover:underline font-mono text-xs font-semibold text-[#0F172A]"
                          href="tel:+66927425652"
                        >
                          +6692-742-5652
                        </a>
                      </div>
                      <div className="flex items-start gap-1.5 text-sm text-[#64748B]">
                        <span className="material-symbols-outlined text-[#800020] text-[18px] shrink-0 mt-0.5">
                          location_on
                        </span>
                        <span>
                          Bangkok, Thailand (ศูนย์บริหารงานเทคโนโลยีและวิศวกรรม)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded bg-white border border-[#E2E8F0] flex flex-col justify-center min-w-[240px]">
                    <span className="font-bold text-xs text-[#64748B] uppercase tracking-wider">
                      Response Timeline SLA
                    </span>
                    <span className="text-3xl text-[#800020] font-bold">
                      30 Days
                    </span>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      บริษัทจะพิจารณาและดำเนินการตามคำร้องขอของท่านภายใน 30 วันนับแต่วันที่ได้รับคำขอที่ถูกต้องครบถ้วน
                    </p>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}