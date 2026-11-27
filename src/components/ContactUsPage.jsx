import React, { useState } from "react";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    address: "",
    subject: "",
    message: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const plusCode = "QXW3+758";
  const officeAddress =
    "239 ถนนห้วยแก้ว ตำบลสุเทพ อำเภอเมืองเชียงใหม่ จังหวัดเชียงใหม่ 50200";
  const locationLabel = `${plusCode} ตำบลสุเทพ อำเภอเมืองเชียงใหม่ จังหวัดเชียงใหม่ 50200`;
  const mapEmbedUrl =
    "https://maps.google.com/maps?q=QXW3%2B758%20%E0%B8%95%E0%B8%B3%E0%B8%9A%E0%B8%A5%E0%B8%AA%E0%B8%B8%E0%B9%80%E0%B8%97%E0%B8%9E%20%E0%B8%AD%E0%B8%B3%E0%B9%80%E0%B8%A0%E0%B8%AD%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88&t=&z=17&ie=UTF8&iwloc=B&output=embed";
  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=QXW3%2B758+%E0%B8%95%E0%B8%B3%E0%B8%9A%E0%B8%A5%E0%B8%AA%E0%B8%B8%E0%B9%80%E0%B8%97%E0%B8%9E+%E0%B8%AD%E0%B8%B3%E0%B9%80%E0%B8%A0%E0%B8%AD%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88";

  const topicLabels = {
    iot_ai: "ปรึกษาโซลูชัน IoT & AI",
    abc_homey: "สอบถามบริการ ABC Homey",
    quotation: "ขอใบเสนอราคา (Request Quotation)",
    partnership: "ติดต่อฝ่ายธุรกิจ / พันธมิตร",
    other: "อื่นๆ",
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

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
    const d = now.getDate();
    const m = thaiMonths[now.getMonth()];
    const y = now.getFullYear() + 543;
    const hrs = String(now.getHours()).padStart(2, "0");
    const mins = String(now.getMinutes()).padStart(2, "0");
    const formattedDate = `${d} ${m} ${y} ${hrs}:${mins} น.`;

    const newInquiry = {
      id: Date.now(),
      timestamp: formattedDate,
      date: formattedDate,
      source: "หน้าติดต่อเรา (Contact Us)",
      name: formData.name.trim(),
      org: formData.organization.trim() || "-",
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      topic: topicLabels[formData.subject] || "ติดต่อสอบถามทั่วไป",
      message: formData.message.trim(),
      address: formData.address.trim() || officeAddress,
      status: "รอติดต่อกลับ",
    };

    try {
      const stored = localStorage.getItem("the8thfloor_inquiries");
      const existing = stored ? JSON.parse(stored) : [];
      const updated = Array.isArray(existing)
        ? [newInquiry, ...existing]
        : [newInquiry];
      localStorage.setItem("the8thfloor_inquiries", JSON.stringify(updated));
      window.dispatchEvent(
        new CustomEvent("the8thfloor_inquiry_added", { detail: newInquiry })
      );
    } catch (err) {
      console.error("Failed to save inquiry:", err);
    }

    setFormData({
      name: "",
      organization: "",
      email: "",
      phone: "",
      address: "",
      subject: "",
      message: "",
    });
    setIsModalOpen(true);
  };

  return (
    <main className="w-full pt-20 bg-[#FAFAFA]">
      <div className="flex flex-col w-full">
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-7 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-8 sm:mb-10">
            {/* Left Column: Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-xl shadow-sm p-5 sm:p-8 border border-[#e0bfbf]/30">
              <div className="flex flex-col gap-6 sm:gap-7">
                <div className="border-b border-[#e0bfbf]/20 pb-3.5 sm:pb-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0b1c30] tracking-tight">
                    ข้อมูลการติดต่อ
                  </h2>
                  <p className="text-xs sm:text-sm text-[#565e74] mt-1 font-normal">
                    ติดต่อทีมงาน The 8th Floor สำหรับข้อสงสัยหรือปรึกษาทางเทคโนโลยี
                  </p>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-lg bg-[#f8f9ff] flex items-center justify-center text-[#570013]">
                    <svg
                      className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-[#0b1c30]">
                      Email
                    </h3>
                    <a
                      className="text-sm sm:text-base text-[#565e74] hover:text-[#570013] mt-0.5 transition-colors font-normal break-all"
                      href="mailto:the8thfloorth@gmail.com"
                    >
                      the8thfloorth@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-lg bg-[#f8f9ff] flex items-center justify-center text-[#570013]">
                    <svg
                      className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.28-.28.37-.67.25-1.02A11.36 11.36 0 0 1 8.56 4.3c0-.55-.45-1-1-1H4.07c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.49c0-.55-.45-1-.99-1z" />
                      <path d="M16.5 3c-.55 0-1 .45-1 1 0 3.87 3.13 7 7 7 .55 0 1-.45 1-1s-.45-1-1-1c-2.76 0-5-2.24-5-5 0-.55-.45-1-1-1z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-[#0b1c30]">
                      Phone Number
                    </h3>
                    <a
                      className="text-sm sm:text-base text-[#565e74] hover:text-[#570013] mt-0.5 transition-colors font-normal"
                      href="tel:0884992642"
                    >
                      0884992642
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-lg bg-[#f8f9ff] flex items-center justify-center text-[#570013]">
                    <svg
                      className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-[#0b1c30]">
                      Location
                    </h3>
                    <p className="text-xs sm:text-base text-[#565e74] mt-0.5 leading-relaxed font-normal">
                      The 8th Floor Co.,Ltd.
                      <br />
                      {officeAddress}
                      <br />
                      <span className="text-xs font-semibold text-[#800020]">
                        รหัสพิกัด (Plus Code): {plusCode}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Socials (Facebook, LINE, TikTok) */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-lg bg-[#f8f9ff] flex items-center justify-center text-[#570013]">
                    <svg
                      className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />
                    </svg>
                  </div>
                  <div className="flex flex-col w-full">
                    <h3 className="text-base sm:text-lg font-bold text-[#0b1c30]">
                      Socials
                    </h3>
                    <div className="mt-2 space-y-2 text-xs sm:text-sm text-[#565e74]">
                      <a
                        href="https://facebook.com/The8thFloorTH"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 hover:text-[#3b5998] transition-colors"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#3b5998] flex items-center justify-center text-white shrink-0">
                          <svg
                            className="w-3.5 h-3.5 fill-current"
                            viewBox="0 0 24 24"
                          >
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                          </svg>
                        </span>
                        <span className="font-medium text-[#0b1c30]">
                          Facebook:
                        </span>
                        <span>The8thFloorTH</span>
                      </a>

                      <a
                        href="https://line.me/R/ti/p/@the8thfloor"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 hover:text-[#06c755] transition-colors"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#06c755] flex items-center justify-center text-white font-bold text-[9px] shrink-0">
                          LINE
                        </span>
                        <span className="font-medium text-[#0b1c30]">LINE:</span>
                        <span>@the8thfloor</span>
                      </a>

                      <a
                        href="https://www.tiktok.com/@the8thfloor.cnx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 hover:text-black transition-colors"
                      >
                        <span className="w-7 h-7 rounded-full bg-neutral-900 flex items-center justify-center text-white shrink-0">
                          <svg
                            className="w-3.5 h-3.5 fill-current"
                            viewBox="0 0 24 24"
                          >
                            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                          </svg>
                        </span>
                        <span className="font-medium text-[#0b1c30]">
                          TikTok:
                        </span>
                        <span>the8thfloor.cnx</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-xl shadow-sm p-5 sm:p-8 border border-[#e0bfbf]/30 flex flex-col justify-between">
              <div className="mb-5 sm:mb-6 border-b border-[#e0bfbf]/20 pb-3.5 sm:pb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0b1c30] tracking-tight">
                  แบบฟอร์มติดต่อสอบถาม
                </h2>
                <p className="text-xs sm:text-sm text-[#565e74] mt-1 font-normal">
                  กรอกข้อมูลด้านล่างเพื่อส่งข้อความถึงทีมงาน เราจะติดต่อกลับโดยเร็วที่สุด
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0b1c30] mb-1.5 sm:mb-2"
                      htmlFor="name"
                    >
                      ชื่อ-นามสกุล <span className="text-[#800020]">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="สมชาย ใจดี"
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#f8f9ff] border border-[#e0bfbf]/50 rounded-lg text-xs sm:text-sm text-[#0b1c30] focus:outline-none focus:border-[#800020] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0b1c30] mb-1.5 sm:mb-2"
                      htmlFor="organization"
                    >
                      หน่วยงาน / องค์กร
                    </label>
                    <input
                      id="organization"
                      type="text"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="ชื่อบริษัท หรือ หน่วยงานของคุณ"
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#f8f9ff] border border-[#e0bfbf]/50 rounded-lg text-xs sm:text-sm text-[#0b1c30] focus:outline-none focus:border-[#800020] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0b1c30] mb-1.5 sm:mb-2"
                      htmlFor="email"
                    >
                      อีเมล <span className="text-[#800020]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@company.com"
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#f8f9ff] border border-[#e0bfbf]/50 rounded-lg text-xs sm:text-sm text-[#0b1c30] focus:outline-none focus:border-[#800020] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0b1c30] mb-1.5 sm:mb-2"
                      htmlFor="phone"
                    >
                      เบอร์โทรศัพท์ <span className="text-[#800020]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="081-234-5678"
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#f8f9ff] border border-[#e0bfbf]/50 rounded-lg text-xs sm:text-sm text-[#0b1c30] focus:outline-none focus:border-[#800020] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0b1c30] mb-1.5 sm:mb-2"
                    htmlFor="address"
                  >
                    ที่อยู่ / สถานที่ติดตั้ง
                  </label>
                  <input
                    id="address"
                    type="text"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="เช่น เลขที่, หมู่บ้าน/อาคาร, ถนน, ตำบล, อำเภอ, จังหวัด, รหัสไปรษณีย์"
                    className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#f8f9ff] border border-[#e0bfbf]/50 rounded-lg text-xs sm:text-sm text-[#0b1c30] focus:outline-none focus:border-[#800020] transition-colors"
                  />
                </div>

                <div>
                  <label
                    className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0b1c30] mb-1.5 sm:mb-2"
                    htmlFor="subject"
                  >
                    เรื่องที่ต้องการติดต่อ{" "}
                    <span className="text-[#800020]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#f8f9ff] border border-[#e0bfbf]/50 rounded-lg text-xs sm:text-sm text-[#0b1c30] focus:outline-none focus:border-[#800020] transition-colors appearance-none cursor-pointer pr-10"
                    >
                      <option disabled value="">
                        -- กรุณาเลือกหัวข้อที่ต้องการติดต่อ --
                      </option>
                      <option value="iot_ai">ปรึกษาโซลูชัน IoT &amp; AI</option>
                      <option value="abc_homey">
                        สอบถามบริการ ABC Homey
                      </option>
                      <option value="quotation">
                        ขอใบเสนอราคา (Request Quotation)
                      </option>
                      <option value="partnership">
                        ติดต่อฝ่ายธุรกิจ / พันธมิตร
                      </option>
                      <option value="other">อื่นๆ</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#565e74]">
                      <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
                        expand_more
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0b1c30] mb-1.5 sm:mb-2"
                    htmlFor="message"
                  >
                    ข้อความเพิ่มเติม / รายละเอียด{" "}
                    <span className="text-[#800020]">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="ระบุรายละเอียดความต้องการของโครงการ หรือข้อสงสัย..."
                    className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#f8f9ff] border border-[#e0bfbf]/50 rounded-lg text-xs sm:text-sm text-[#0b1c30] focus:outline-none focus:border-[#800020] transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <p className="text-[11px] sm:text-xs text-[#565e74]">
                    ข้อมูลของคุณจะถูกเก็บเป็นความลับตามนโยบายความเป็นส่วนตัว
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-[#800020] hover:bg-[#8e1b24] text-white font-medium text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow active:scale-95 cursor-pointer"
                  >
                    <span>ส่งข้อความ</span>
                    <span className="material-symbols-outlined text-[16px] sm:text-[18px]">
                      send
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Location Map ปักหมุด Plus Code: QXW3+758 (ตำบลสุเทพ อำเภอเมืองเชียงใหม่) */}
          <div className="w-full rounded-2xl overflow-hidden shadow-lg border border-[#e0bfbf]/30 relative bg-white">
            <div className="px-5 py-3.5 bg-white border-b border-[#e0bfbf]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0b1c30]">
                <span className="material-symbols-outlined text-[#800020] text-[20px]">
                  location_on
                </span>
                <span>{locationLabel}</span>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#800020] hover:text-[#8e1b24] transition-colors shrink-0"
              >
                <span>เปิดใน Google Maps ({plusCode})</span>
                <span className="material-symbols-outlined text-[16px]">
                  open_in_new
                </span>
              </a>
            </div>

            <div className="relative w-full h-[300px] sm:h-[440px] lg:h-[520px] bg-[#f8f9ff]">
              <iframe
                title={`แผนที่ Plus Code ${locationLabel}`}
                src={mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Success Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-[#e0bfbf]/30 flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#800020]/10 flex items-center justify-center text-[#800020] mb-3.5 sm:mb-4">
              <span className="material-symbols-outlined text-[32px] sm:text-[36px]">
                check_circle
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0b1c30] mb-2">
              ส่งข้อความติดต่อเรียบร้อยแล้ว
            </h3>
            <p className="text-xs sm:text-sm text-[#565e74] mb-5 sm:mb-6 leading-relaxed">
              ขอบคุณที่ติดต่อ The 8th Floor Co., Ltd. เราได้รับข้อความของท่านเรียบร้อยแล้วและทีมงานจะติดต่อกลับโดยเร็วที่สุด
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="w-full px-5 py-2.5 rounded-lg bg-[#800020] hover:bg-[#8e1b24] text-white font-medium text-xs sm:text-sm transition-colors shadow-sm cursor-pointer"
            >
              ปิดหน้าต่าง
            </button>
          </div>
        </div>
      )}
    </main>
  );
}