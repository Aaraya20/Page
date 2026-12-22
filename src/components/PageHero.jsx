import React from "react";

const HERO_BG_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuANOTgpMjImVuhAhdASDkhvTPqdTcrq3Rpm0r2tNJlu1WgvzFr6LXILuo6uT4uYxwFkTyaGHjEDwzCwUdPeVdb3gZFC17eMk52QDcQ-sdanm0l0VUPe3aeE5FS9V71Tday6veWj6VQUrdwngo7gFtB_B_L_4zM0_wXj1UpWw5irknUbHaKKPN7Clb5kbyi83e-w-w1GLpb-RjQ0u7yGYe25Jh-qpzTnI-SscOeGbgI";

const DEFAULT_DESCRIPTION =
  "บริษัท เดอะเอทฟลอร์ จำกัด เป็นบริษัทสตาร์ทอัปที่ต่อยอดผลงานวิจัยจากมหาวิทยาลัยเชียงใหม่ โดยพัฒนาเทคโนโลยี Image Processing และ Artificial Intelligence เพื่อเปลี่ยนข้อมูลจากภาพให้เป็นข้อมูลดิจิทัลที่นำไปใช้งานได้จริง ปัจจุบันเทคโนโลยีดังกล่าวถูกนำมาพัฒนาเป็น ABC Homey แพลตฟอร์มบริหารจัดการระบบประปาหมู่บ้าน";

const PAGE_DESCRIPTIONS = {
  "ABC Homey":
    "แพลตฟอร์มบริหารจัดการระบบประปาหมู่บ้านที่ช่วยให้การทำงานสะดวก รวดเร็ว และเป็นระบบมากขึ้น ตั้งแต่การบันทึกข้อมูลมิเตอร์ การจัดการข้อมูลผู้ใช้น้ำ ไปจนถึงการคำนวณค่าน้ำและออกใบแจ้งหนี้",

  "ข่าวสารและบทความ":
    "ติดตามข่าวสาร กิจกรรม การลงพื้นที่ และบทความที่เกี่ยวข้องกับ ABC Homey รวมถึงความเคลื่อนไหวด้านการพัฒนาเทคโนโลยีสำหรับการบริหารจัดการระบบประปาหมู่บ้าน",

  "การลงพื้นที่":
    "นำเสนอภาพการทำงานและกิจกรรมการลงพื้นที่ของทีมงาน ABC Homey เพื่อสาธิตการใช้งาน รับฟังความคิดเห็น และสนับสนุนหน่วยงานหรือชุมชนในการนำเทคโนโลยีไปใช้บริหารจัดการระบบประปาหมู่บ้าน",

  ติดต่อเรา:
    "หากต้องการสอบถามข้อมูล ABC Homey ขอรายละเอียดการใช้งาน หรือต้องการนัดหมายเพื่อสาธิตระบบ สามารถติดต่อทีมงานของเราได้ เรายินดีให้คำแนะนำและนำเสนอโซลูชันที่เหมาะสมกับการใช้งานของแต่ละพื้นที่",
};

export default function PageHero({
  title,
  description,
  backgroundImage = HERO_BG_IMAGE,
}) {
  const heroDescription =
    description || PAGE_DESCRIPTIONS[title] || DEFAULT_DESCRIPTION;

  return (
    <section className="relative min-h-[92vh] pt-20 flex flex-col justify-center bg-[#15171b] text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt={title || "The 8th Floor"}
          className="w-full h-full object-cover object-bottom opacity-35 grayscale contrast-125 scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#111317] via-[#111317]/80 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-[#111317]/70" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 w-full pt-24 pb-16 flex-grow flex flex-col justify-center">
        <div className="max-w-3xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-4">
            {title}
          </h1>

          <p className="text-lg sm:text-xl text-neutral-300 font-light leading-relaxed">
            {heroDescription}
          </p>
        </div>
      </div>
    </section>
  );
}