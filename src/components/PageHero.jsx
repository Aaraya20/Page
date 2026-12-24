
import React from "react";

const DEFAULT_DESCRIPTION =
  "บริษัท ดิเอทฟลอร์ จำกัด เป็นบริษัทสตาร์ตอัปที่ริเริ่มจากงานวิจัยของคณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ โดยพัฒนาเทคโนโลยีการประมวลผลภาพและปัญญาประดิษฐ์ (Image Processing and Artificial Intelligence) เพื่อแปลงข้อมูลภาพเป็นตัวเลขและนำไปประมวลผลในรูปแบบต่าง ๆ โดยผู้ใช้งานไม่ต้องลงทุนติดตั้งอุปกรณ์เพิ่มเติม เพียงใช้โทรศัพท์มือถือถ่ายภาพ";

const HERO_BG_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuANOTgpMjImVuhAhdASDkhvTPqdTcrq3Rpm0r2tNJlu1WgvzFr6LXILuo6uT4uYxwFkTyaGHjEDwzCwUdPeVdb3gZFC17eMk52QDcQ-sdanm0l0VUPe3aeE5FS9V71Tday6veWj6VQUrdwngo7gFtB_B_L_4zM0_wXj1UpWw5irknUbHaKKPN7Clb5kbyi83e-w-w1GLpb-RjQ0u7yGYe25Jh-qpzTnI-SscOeGbgI";

export default function PageHero({
  title,
  description = DEFAULT_DESCRIPTION,
  backgroundImage = HERO_BG_IMAGE,
}) {
  return (
    <section className="relative min-h-[92vh] pt-20 flex flex-col justify-center bg-[#15171b] text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt={title}
          className="w-full h-full object-cover object-bottom opacity-35 grayscale contrast-125 scale-105"
          src={backgroundImage}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#111317] via-[#111317]/80 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-[#111317]/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-6 w-full pt-24 pb-16 flex-grow flex flex-col justify-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-4">
            {title}
          </h1>

          <p className="text-lg sm:text-xl text-neutral-300 font-light leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
