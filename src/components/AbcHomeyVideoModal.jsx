
import React from "react";

const FACEBOOK_VIDEO_URL =
  "https://www.facebook.com/share/v/1A7bN5j14K/?mibextid=wwXIfr";

const FACEBOOK_EMBED_URL =
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    FACEBOOK_VIDEO_URL
  )}&show_text=false&width=1280`;

export default function AbcHomeyVideoModal({
  isOpen,
  onClose,
  onOpenDetails,
  onNavigateContact,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 shrink-0 rounded-lg bg-[#0ea5e9] text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                smart_display
              </span>
            </span>

            <div>
              <h3 className="text-base font-bold text-slate-900">
                วิดีโอแนะนำระบบ ABC Homey
                (AI OCR จดมิเตอร์น้ำอัจฉริยะ)
              </h3>

              <p className="text-xs text-slate-500">
                ตัวอย่างการทำงานตั้งแต่ถ่ายภาพมิเตอร์จนถึงออกใบแจ้งหนี้
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-neutral-200 text-neutral-500 hover:text-neutral-900 cursor-pointer"
            title="ปิดหน้าต่าง"
          >
            <span className="material-symbols-outlined text-[20px]">
              close
            </span>
          </button>
        </div>

        {/* Video Content */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white space-y-4">

          {/* Facebook Video Player */}
          <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black aspect-video">
            <iframe
              src={FACEBOOK_EMBED_URL}
              title="วิดีโอแนะนำระบบ ABC Homey"
              className="absolute inset-0 w-full h-full border-0"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
              allowFullScreen
            />
          </div>

          {/* System Highlights */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0ea5e9] text-white text-[11px] font-bold">
                AI OCR แม่นยำ &gt; 95%
              </span>

              <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white text-[11px] font-semibold">
                ลดงานจดมิเตอร์จาก 8 ขั้นตอน เหลือแค่ถ่ายภาพ
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200">
              ถ่ายภาพหน้าปัดมิเตอร์น้ำผ่านมือถือ
              ระบบอ่านค่าอัตโนมัติ บันทึกภาพหลักฐาน
              คำนวณหน่วยน้ำ และออกใบแจ้งหนี้ QR Code ได้ทันที
            </p>
          </div>

          {/* Facebook Fallback Link */}
          <a
            href={FACEBOOK_VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">
              play_circle
            </span>

            ดูวิดีโอบน Facebook

            <span className="material-symbols-outlined text-[16px]">
              open_in_new
            </span>
          </a>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 bg-white border-t border-neutral-200 flex flex-wrap items-center justify-end gap-2.5">
          {onOpenDetails && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDetails();
              }}
              className="px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              ดูรายละเอียดระบบทั้งหมด
            </button>
          )}

          {onNavigateContact && (
            <button
              type="button"
              onClick={(e) => {
                onClose();
                onNavigateContact(e, "#contact", "contact");
              }}
              className="px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs sm:text-sm font-semibold shadow-xs cursor-pointer"
            >
              ติดต่อขอทดลองใช้งาน
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
