
import React from "react";

const VIDEO_URL = `${import.meta.env.BASE_URL}abc-homey.mp4`;

export default function AbcHomeyVideoModal({
  isOpen,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดวิดีโอ"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">
            close
          </span>
        </button>

        {/* Video Player */}
        <video
          className="block max-w-full max-h-[90dvh] w-auto h-auto rounded-2xl shadow-2xl object-contain bg-black"
          controls
          autoPlay
          playsInline
          preload="metadata"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
