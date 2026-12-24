
import React, { useEffect } from "react";
import { createPortal } from "react-dom";

const VIDEO_URL = `${import.meta.env.BASE_URL}abc-homey.mp4`;

export default function AbcHomeyVideoModal({
  isOpen,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ABC Homey Video"
    >
      <div
        className="relative w-fit max-w-full rounded-2xl bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* ปุ่มปิดวิดีโอ */}
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดวิดีโอ"
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">
            close
          </span>
        </button>

        {/* Video Player */}
        <video
          className="block w-auto h-auto max-w-full max-h-[85vh] rounded-2xl object-contain bg-black"
          controls
          autoPlay
          playsInline
          preload="metadata"
        >
          <source
            src={VIDEO_URL}
            type="video/mp4"
          />
        </video>

      </div>
    </div>,
    document.body
  );
}
