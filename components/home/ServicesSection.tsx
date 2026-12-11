"use client";

import React from "react";

interface ServicesSectionProps {
  lang?: "ar" | "en";
}

export default function ServicesSection({ lang = "ar" }: ServicesSectionProps) {
  const services = [
    {
      id: "development",
      title: lang === "ar" ? "تطوير الويب والتطبيقات" : "Web & App Development",
      description:
        lang === "ar"
          ? "نطوّر تجارب رقمية واضحة ومتكاملة، من الواجهة إلى النظام."
          : "We develop clear, end-to-end digital experiences, from interface to core system.",
      lightArt: "https://fadi.ae/static/r118/pCFm5clsFRS1DCGWOHq1062v.webp",
      darkArt: "https://fadi.ae/static/r118/r0hh5pyu4W9K6idQfiT6uWMN.webp",
    },
    {
      id: "consulting",
      title: lang === "ar" ? "استشارات وقيادة تقنية" : "Consulting & Tech Leadership",
      description:
        lang === "ar"
          ? "نقدّم رؤية هندسية تساعدك على اتخاذ القرار التقني الصحيح."
          : "We provide an engineering vision that helps you make the right technical decision.",
      lightArt: "https://fadi.ae/static/r118/xEJJBsuwkViAirNQcUFwTDZX.webp",
      darkArt: "https://fadi.ae/static/r118/vXLD7LjZVudDDwPDJyVDKMST.webp",
    },
  ];

  return (
    <section
      id="services"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative bg-transparent py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* رأس القسم */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
            {lang === "ar" ? (
              <>
                خدماتنا{" "}
                <span className="relative inline-block">
                  البرمجية
                  <svg
                    viewBox="0 0 160 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute -bottom-2 inset-x-0 w-full h-2.5 text-brand pointer-events-none"
                  >
                    <path
                      d="M3 11C40 5.5 110 3.5 157 7"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                واستشاراتنا التقنية
              </>
            ) : (
              <>
                Our Software{" "}
                <span className="relative inline-block">
                  Services
                  <svg
                    viewBox="0 0 140 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute -bottom-2 inset-x-0 w-full h-2.5 text-brand pointer-events-none"
                  >
                    <path
                      d="M3 11C35 5.5 95 3.5 137 7"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                & Tech Consulting
              </>
            )}
          </h2>
          <p className="mt-5 text-base sm:text-lg md:text-xl text-muted font-medium leading-relaxed max-w-2xl mx-auto">
            {lang === "ar"
              ? "نطوّر مواقع الويب وتطبيقات الجوال والأنظمة التجارية، ونقدّم استشارات تقنية تساعدك على اختيار الحلول المناسبة وقيادة مشروعك من الفكرة إلى الإطلاق."
              : "We build web platforms, mobile apps, and business systems, offering technical consulting to guide your project from idea to launch."}
          </p>
        </div>

        {/* شبكة البطاقات (Overview Grid) */}
        <div className="container overview-grid grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-5xl mx-auto">
          {services.map((service) => (
            <article
              key={service.id}
              className="overview-card group relative bg-surface border border-border hover:border-brand/40 rounded-[32px] sm:rounded-[40px] p-7 sm:p-10 flex flex-col items-center text-center shadow-[0_6px_25px_rgba(0,0,0,0.03)] dark:shadow-[0_6px_25px_rgba(0,0,0,0.25)] hover:shadow-[0_14px_40px_var(--brand-glow)] transition-all duration-300"
            >
              {/* الصورة التوضيحية */}
              <figure
                className="service-art relative w-40 h-40 sm:w-44 sm:h-44 mb-6 flex items-center justify-center select-none"
                aria-hidden="true"
              >
                <img
                  className="service-art-image service-art-image--light w-full h-full object-contain mix-blend-multiply dark:hidden transition-transform duration-500 group-hover:scale-105"
                  src={service.lightArt}
                  alt=""
                  width={320}
                  height={320}
                  decoding="async"
                />
                <img
                  className="service-art-image service-art-image--dark hidden dark:block w-full h-full object-contain mix-blend-lighten transition-transform duration-500 group-hover:scale-105"
                  src={service.darkArt}
                  alt=""
                  width={320}
                  height={320}
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              {/* محتوى البطاقة */}
              <div className="service-card-content flex flex-col items-center">
                <h3 className="text-xl sm:text-2xl font-extrabold text-foreground group-hover:text-brand transition-colors duration-300 mb-3">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-muted font-medium leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}