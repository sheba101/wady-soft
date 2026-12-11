"use client";

import React from "react";

interface AboutSectionProps {
  lang?: "ar" | "en";
  lightImageSrc?: string;
  darkImageSrc?: string;
}

export default function AboutSection({
  lang = "ar",
  lightImageSrc = "/images/about-seiyun-light.webp", // ضع رابط أو مسار صورة اللايت مود هنا
  darkImageSrc = "/images/about-seiyun-dark.webp",   // ضع رابط أو مسار صورة الدارك مود هنا
}: AboutSectionProps) {
  const highlights = [
    {
      titleAr: "المقر والنشأة",
      descAr:
        "اليمن - حضرموت - سيئون، حضور محلي يخدم مشاريع المنطقة وخارجها.",
      titleEn: "Location & Origin",
      descEn:
        "Yemen - Hadhramaut - Seiyun, a local presence serving regional and global projects.",
      icon: (
        <svg
          className="w-5 h-5 text-brand"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      titleAr: "خبرات تقنية متكاملة",
      descAr:
        "تطوير الويب، تطبيقات iOS وأندرويد، والأنظمة المخصصة (ERP / SaaS).",
      titleEn: "Full-Stack Expertise",
      descEn:
        "Web development, iOS & Android apps, and custom enterprise systems (ERP / SaaS).",
      icon: (
        <svg
          className="w-5 h-5 text-brand"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    {
      titleAr: "منهجية مرنة ورؤية طموحة",
      descAr:
        "نرافق المشاريع من الفكرة وبناء الـ MVP حتى الإطلاق والنمو المستدام.",
      titleEn: "Agile & Ambitious",
      descEn:
        "We accompany projects from ideation and MVP building to launch and sustainable scale.",
      icon: (
        <svg
          className="w-5 h-5 text-brand"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      ),
    },
  ];

//   const bottomBadges = [
//     {
//       labelAr: "فريق برمجي متخصص",
//       labelEn: "Specialized Engineering Team",
//       icon: (
//         <svg
//           className="w-4 h-4 text-brand shrink-0"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//         >
//           <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
//           <circle cx="9" cy="7" r="4" />
//           <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
//           <path d="M16 3.13a4 4 0 0 1 0 7.75" />
//         </svg>
//       ),
//     },
//     {
//       labelAr: "أنظمة مخصصة",
//       labelEn: "Custom Systems",
//       icon: (
//         <svg
//           className="w-4 h-4 text-brand shrink-0"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//         >
//           <rect width="18" height="18" x="3" y="3" rx="2" />
//           <path d="M3 9h18" />
//           <path d="M9 21V9" />
//         </svg>
//       ),
//     },
//     {
//       labelAr: "رؤية طموحة من حضرموت",
//       labelEn: "Ambitious Vision from Hadhramaut",
//       icon: (
//         <svg
//           className="w-4 h-4 text-brand shrink-0"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//         >
//           <circle cx="12" cy="12" r="10" />
//           <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
//           <path d="M2 12h20" />
//         </svg>
//       ),
//     },
//   ];

  return (
    <section
      id="about"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative bg-transparent pt-32 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* 1. رأس الصفحة (About Header) */}
        <div className="max-w-4xl mx-auto text-center z-10">
          {/* Eyebrow بلون البراند */}
          <p className="text-sm sm:text-base font-bold text-brand mb-3 tracking-wide">
            {lang === "ar" ? "من نحن" : "About Us"}
          </p>

          {/* العنوان الرئيسي مع الخط اليدوي المرسوم تحت الكلمة */}
          <h1 className="text-3xl sm:text-5xl md:text-[54px] font-extrabold text-foreground leading-[1.25] tracking-tight">
            {lang === "ar" ? (
              <>
                من سيئون ننطلق.. لنبني{" "}
                <span className="relative inline-block">
                  حلولاً برمجية
                  <svg
                    viewBox="0 0 260 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute -bottom-2.5 inset-x-0 w-full h-3.5 text-brand pointer-events-none"
                  >
                    <path
                      d="M4 13.5C68 6.5 174 4.5 256 9.5"
                      stroke="currentColor"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                تتجاوز الحدود
              </>
            ) : (
              <>
                Starting From Seiyun.. Building{" "}
                <span className="relative inline-block">
                  Software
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
                Beyond Borders
              </>
            )}
          </h1>

          {/* الوصف الفرعي */}
          <p className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-muted font-medium max-w-3xl mx-auto leading-relaxed">
            {lang === "ar"
              ? "شركة برمجية ناشئة مقرها اليمن - حضرموت - سيئون، نبتكر ونصمم منتجات رقمية، تطبيقات، وأنظمة مخصصة تخدم نمو أعمالكم."
              : "A rising software company based in Seiyun, Hadhramaut, Yemen. We innovate and engineer digital products, apps, and custom systems built to scale your business."}
          </p>
        </div>

        {/* 2. قسم القصة والصورة (Split Content + Visual) */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* العمود النصي والبطاقات (7 أعمدة) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                {lang === "ar" ? "قصتنا وجذورنا" : "Our Story & Roots"}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">
                {lang === "ar"
                  ? "تأسست وادي سوفت في قلب وادي حضرموت بمدينة سيئون، كفريق برمجي طموح يهدف لتمكين المنشآت والمشاريع الناشئة من امتلاك حلول رقمية بمعايير عالمية."
                  : "Wadi Soft was founded in the heart of Hadhramaut Valley in Seiyun as an ambitious engineering team dedicated to empowering startups and enterprises with world-class digital solutions."}
              </p>
            </div>

            {/* البطاقات الثلاث */}
            {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/75 dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] p-5 backdrop-blur-md shadow-sm hover:border-brand/40 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-1.5">
                    {lang === "ar" ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === "ar" ? item.descAr : item.descEn}
                  </p>
                </div>
              ))}
            </div> */}

            {/* الشريط السفلي المصغر */}
            {/* <div className="rounded-2xl bg-white/60 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
              {bottomBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground"
                >
                  {badge.icon}
                  <span>{lang === "ar" ? badge.labelAr : badge.labelEn}</span>
                </div>
              ))}
            </div> */}
          </div>

          {/* عمود الصورة مع الدمج التلقائي للوضعين النهاري والليلي (5 أعمدة) */}
          <div className="lg:col-span-5 flex justify-center">
            <figure
              role="img"
              aria-label={
                lang === "ar"
                  ? "رسم توضيحي للحلول البرمجية من سيئون - حضرموت"
                  : "Illustration of software solutions from Seiyun, Hadhramaut"
              }
              className="relative w-full max-w-xl mx-auto select-none flex justify-center overflow-visible"
            >
              {/* نسخة الوضع النهاري (تذيب الخلفية البيضاء) */}
              <img
                src={lightImageSrc}
                alt="وادي سوفت - سيئون حضرموت اليمن"
                className="w-full h-auto object-contain mix-blend-multiply dark:hidden pointer-events-none"
              />

              {/* نسخة الوضع الليلي (تذيب الخلفية السوداء) */}
              <img
                src={darkImageSrc}
                alt="وادي سوفت - سيئون حضرموت اليمن"
                className="hidden dark:block w-full h-auto object-contain mix-blend-lighten pointer-events-none"
              />
            </figure>
          </div>
        </div>

        {/* 3. زر الإجراء السفلي (CTA) مطابق تماماً لـ nas-cta */}
        <div className="z-10 mt-14 sm:mt-16 flex justify-center">
          {/* <a
            href="#contact"
            className="button button-primary nas-cta inline-flex items-center gap-3.5 bg-brand hover:bg-brand-hover text-white font-bold text-base sm:text-lg ps-6 sm:ps-7 pe-2.5 py-2.5 rounded-full shadow-[0_8px_25px_var(--brand-glow)] transition-all duration-300 group relative overflow-hidden"
          >
            <span className="nas-cta-label relative z-10">
              {lang === "ar" ? "ابدأ مشروعك معنا" : "Start Your Project"}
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
          </a> */}
        </div>
      </div>
    </section>
  );
}
