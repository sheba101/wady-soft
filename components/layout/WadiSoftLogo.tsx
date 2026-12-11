"use client";

import React from "react";

interface WadiSoftLogoProps {
  lang?: "ar" | "en";
  className?: string;
}

export default function WadiSoftLogo({
  lang = "ar",
  className = "",
}: WadiSoftLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none group ${className}`}>
      {/* الأيقونة الدائرية المستوحاة من تصميم W + S ومسارات الدوائر الإلكترونية */}
      <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 relative transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_8px_var(--brand-glow)]"
          aria-hidden="true"
        >
          {/* القوس العلوي والأيسر بلون البراند */}
          <path
            d="M32 16.5C40.1 11.1 49.7 8 60 8C70.3 8 79.9 11.1 88 16.5"
            className="stroke-brand"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M17 31C11.3 39.2 8 49.2 8 60C8 74.8 14.2 88.2 24.2 97.6"
            className="stroke-brand"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* القوس السفلي والأيمن (يتغير لونه تلقائياً بين الفحمي في النهار والأبيض في الليل) */}
          <path
            d="M103 31C108.7 39.2 112 49.2 112 60C112 88.7 88.7 112 60 112C49.5 112 39.7 108.9 31.5 103.5"
            className="stroke-foreground transition-colors duration-300"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* حرف W الهندسي في النصف العلوي */}
          <path
            d="M27 33L42 66L60 41L78 66L93 33"
            className="stroke-brand"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* نقاط الدوائر الإلكترونية العلوية */}
          <path
            d="M46 39V28M74 39V28"
            className="stroke-brand"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="46" cy="25" r="3.5" className="stroke-brand" strokeWidth="2.5" />
          <circle cx="74" cy="25" r="3.5" className="stroke-brand" strokeWidth="2.5" />

          {/* مسارات جانبية إلكترونية */}
          <path
            d="M23 55L29 73M97 55L91 73"
            className="stroke-brand"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="30" cy="76" r="3" className="fill-brand" />
          <circle cx="90" cy="76" r="3" className="fill-brand" />

          {/* حرف S الانسيابي في النصف السفلي */}
          <path
            d="M68 63C68 58 63.5 55 57.5 55C51.5 55 47 58.5 47 63.5C47 69 52 71.5 60 74C68.5 76.5 73.5 79.5 73.5 85.5C73.5 91.5 67.5 95.5 59 95.5C51.5 95.5 45.5 92.5 43.5 87.5"
            className="stroke-foreground transition-colors duration-300"
            strokeWidth="8.5"
            strokeLinecap="round"
          />

          {/* أقواس الكود البرمجي الصغيرة </> */}
          <path
            d="M53 84L49.5 86.5L53 89M64 84L67.5 86.5L64 89M60 83L57 90"
            className="stroke-brand"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* النصوص بجانب الأيقونة (تتبدل تلقائياً حسب اللغة وتدعم الوضع الليلي والنهاري) */}
      {lang === "ar" ? (
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-[26px] font-extrabold text-brand tracking-tight">
              وادي
            </span>
            <span className="text-xl sm:text-[22px] font-extrabold text-foreground transition-colors duration-300">
              سوفت
            </span>
          </div>
          <span className="text-[10.5px] sm:text-[11px] font-semibold text-muted mt-1 tracking-wide">
            حلول برمجية متكاملة
          </span>
        </div>
      ) : (
        <div className="flex flex-col leading-none font-english" dir="ltr">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-[25px] font-extrabold text-brand tracking-tight">
              WADI
            </span>
            <span className="text-2xl sm:text-[25px] font-extrabold text-foreground transition-colors duration-300">
              SOFT
            </span>
          </div>
          <span className="text-[9.5px] sm:text-[10px] font-semibold text-muted tracking-[0.2em] uppercase mt-1">
            SOFTWARE SOLUTIONS
          </span>
        </div>
      )}
    </div>
  );
}