"use client";

import React from "react";
import Image from "next/image";

interface HeroSectionProps {
  lang?: "ar" | "en";
}

export default function HeroSection({ lang = "ar" }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-transparent pt-32 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          
          {/* 1. النصوص العلوية (Hero Copy) */}
          <div className="max-w-3xl mx-auto z-10">
            {/* Eyebrow */}
            <p className="text-sm sm:text-base font-semibold text-muted mb-3 tracking-wide">
              {lang === "ar"
                ? "شريكك التقني لبناء المستقبل الرقمي"
                : "Your Technical Partner for Digital Growth"}
            </p>

            {/* العنوان الرئيسي مع الخط المرسوم يدوياً تحت كلمة أفكارك / Ideas */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold text-foreground leading-[1.2] tracking-tight">
              {lang === "ar" ? (
                <>
                  نحوّل{" "}
                  <span className="relative inline-block">
                    أفكارك
                    {/* الخط اليدوي المرسوم بلون البراند */}
                    <svg
                      viewBox="0 0 220 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="absolute -bottom-2.5 inset-x-0 w-full h-3.5 text-brand pointer-events-none"
                    >
                      <path
                        d="M4 13.5C58 6.5 148 4.5 216 9.5"
                        stroke="currentColor"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  إلى حلول برمجية
                </>
              ) : (
                <>
                  We Turn{" "}
                  <span className="relative inline-block">
                    Ideas
                    <svg
                      viewBox="0 0 180 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="absolute -bottom-2.5 inset-x-0 w-full h-3.5 text-brand pointer-events-none"
                    >
                      <path
                        d="M4 13.5C48 6.5 122 4.5 176 9.5"
                        stroke="currentColor"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  Into Software
                </>
              )}
            </h1>

            {/* الوصف الفرعي (Subtitle) */}
            <p className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-muted font-medium max-w-2xl mx-auto leading-relaxed">
              {lang === "ar"
                ? "نقود تطوير المواقع، الأنظمة التجارية، والتطبيقات السحابية، ونساعدك على اختيار الحل التقني الأنسب لنمو أعمالك."
                : "We lead web, enterprise systems, and app development, helping you choose the right technical solution to scale your business."}
            </p>
          </div>

          {/* منطقة الصورة مع دمج الخلفية تلقائياً (تذيب الأبيض في النهار وتذيب الأسود في الليل) */}
<figure
  role="img"
  aria-label={
    lang === "ar"
      ? "رسم توضيحي للأنظمة البرمجية وتطوير الويب والتطبيقات"
      : "Artwork of software systems, web and mobile development"
  }
  className="relative w-full max-w-5xl mx-auto mt-2 sm:-mt-2 mb-6 select-none flex justify-center overflow-visible"
>
  {/* نسخة الوضع النهاري (تذيب الخلفية البيضاء تماماً مع التوهج الخلفي) */}
  <img
    src="https://fadi.ae/static/r118/vYe0mjO1wBZBhFLD5lWzQV42.webp"
    alt="وادي سوفت للحلول البرمجية"
    className="w-[108%] sm:w-full max-w-none sm:max-w-5xl h-auto object-contain mix-blend-multiply dark:hidden pointer-events-none"
  />

  {/* نسخة الوضع الليلي (تذيب الخلفية الداكنة تماماً في الوضع الليلي) */}
  <img
    src="https://fadi.ae/static/r118/hwj4wxlEtA9rixusVpgcYARa.webp"
    alt="وادي سوفت للحلول البرمجية"
    className="hidden dark:block w-[108%] sm:w-full max-w-none sm:max-w-5xl h-auto object-contain mix-blend-lighten pointer-events-none"
  />
</figure>

          {/* 3. زر الإجراء السفلي (Hero CTA) مطابق لتصميم nas-cta */}
          <div className="z-10 mt-2">
            <a
              href="#contact"
              className="button button-primary nas-cta inline-flex items-center gap-3.5 bg-brand hover:bg-brand-hover text-white font-bold text-base sm:text-lg ps-6 sm:ps-7 pe-2.5 py-2.5 rounded-full shadow-[0_8px_25px_var(--brand-glow)] transition-all duration-300 group relative overflow-hidden"
            >
              <span className="nas-cta-label relative z-10">
                {lang === "ar" ? "ناقش مشروعك" : "Discuss your project"}
              </span>

              <span
                className="nas-cta-arrow relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105"
                aria-hidden="true"
              >
                <span className="nas-cta-texture nas-cta-rest absolute inset-0 bg-gradient-to-b from-white/15 to-transparent" />
                <span className="nas-cta-texture nas-cta-hover absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="nas-cta-sheen absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <svg
                  className="nas-cta-chevron w-3 h-4 stroke-white fill-none stroke-[2.2] stroke-linecap-round stroke-linejoin-round rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  viewBox="-0.917 -0.917 7.666 13.5"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="m0 0 5.833 5.833L0 11.667" />
                </svg>
              </span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}