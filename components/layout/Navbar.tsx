"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import WadiSoftLogo from "./WadiSoftLogo";
import { useLanguage } from "@/hooks/useLanguage";

export default function Navbar() {
  const { lang, changeLanguage } = useLanguage();
  const [isDark, setIsDark] = useState(false);

  // تفعيل الوضع الداكن
  useEffect(() => {
    const htmlEl = document.documentElement;
    if (isDark) {
      htmlEl.classList.add("dark");
    } else {
      htmlEl.classList.remove("dark");
    }
  }, [isDark]);

  // تبديل اللغة واتجاه الصفحة (RTL / LTR)
  const toggleLanguage = () => {
  changeLanguage(lang === "ar" ? "en" : "ar");
};

  const navLinks =
    lang === "ar"
      ? [
          { name: "خدماتنا", href: "#expertise" },
          { name: "عملاؤنا", href: "#clients" },
          { name: "باقاتنا", href: "#packages" },
          { name: "من نحن", href: "#about" },
          { name: "المدونة", href: "/blog" },
        ]
      : [
          { name: "Services", href: "#expertise" },
          { name: "Clients", href: "#clients" },
          { name: "Packages", href: "#packages" },
          { name: "About Us", href: "#about" },
          { name: "Blog", href: "/blog" },
        ];

  return (
    <>
      {/* تعريف رموز الـ SVG (بدون display:none لكي يقرأها المتصفح) */}
      <svg className="w-0 h-0 absolute overflow-hidden" aria-hidden="true">
        <defs>
          {/* أيقونة التبديل إلى الإنجليزية */}
          <symbol id="icon-language-en" viewBox="0 0 64 64">
            <rect x="8" y="8" width="30" height="30" rx="8" fill="#3E444E" />
            <text
              x="23"
              y="29"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="18"
              fontWeight="bold"
              fontFamily="Cairo, sans-serif"
            >
              ع
            </text>
            <rect x="26" y="26" width="30" height="30" rx="8" fill="var(--brand)" />
            <text
              x="41"
              y="47"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="17"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              A
            </text>
          </symbol>

          {/* أيقونة التبديل إلى العربية */}
          <symbol id="icon-language-ar" viewBox="0 0 64 64">
            <rect x="8" y="8" width="30" height="30" rx="8" fill="#3E444E" />
            <text
              x="23"
              y="29"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="17"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              A
            </text>
            <rect x="26" y="26" width="30" height="30" rx="8" fill="var(--brand)" />
            <text
              x="41"
              y="47"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="18"
              fontWeight="bold"
              fontFamily="Cairo, sans-serif"
            >
              ع
            </text>
          </symbol>

          {/* أيقونة الهلال (الوضع الداكن) */}
          <symbol id="icon-moon" viewBox="0 0 64 64">
            <path
              d="M48.5 39.5A19.5 19.5 0 0 1 24.5 15.5a19.5 19.5 0 1 0 24 24Z"
              fill="currentColor"
            />
            <circle cx="43" cy="19" r="4.5" fill="var(--brand)" />
          </symbol>

          {/* أيقونة الشمس (الوضع الفاتح) */}
          <symbol id="icon-sun" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="12" fill="var(--brand)" />
            <g stroke="var(--brand)" strokeWidth="4.5" strokeLinecap="round">
              <line x1="32" y1="8" x2="32" y2="14" />
              <line x1="32" y1="50" x2="32" y2="56" />
              <line x1="8" y1="32" x2="14" y2="32" />
              <line x1="50" y1="32" x2="56" y2="32" />
              <line x1="15" y1="15" x2="19.5" y2="19.5" />
              <line x1="44.5" y1="44.5" x2="49" y2="49" />
              <line x1="49" y1="15" x2="44.5" y2="19.5" />
              <line x1="19.5" y1="44.5" x2="15" y2="49" />
            </g>
          </symbol>
        </defs>
      </svg>

      {/* شريط التنقل العائم */}
      <header className="fixed top-4 inset-x-0 z-50 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto h-[68px] sm:h-[72px] rounded-full bg-surface-elevated backdrop-blur-md border border-border shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] px-3 sm:px-5 flex items-center justify-between transition-all duration-300">
          
          {/* 1. شعار وادي سوفت */}
          <Link
            href="#top"
            aria-label={lang === "ar" ? "وادي سوفت" : "WadiSoft"}
            className="flex items-center shrink-0 py-1"
          >
            <WadiSoftLogo lang={lang} />
          </Link>

          {/* 2. روابط التنقل في المنتصف (تظهر في الديسكتوب فقط lg:flex) */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] font-bold text-foreground/90 hover:text-brand transition-colors duration-200 py-2 px-3 rounded-full hover:bg-foreground/5"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* 3. أزرار الإجراءات (اللغة + المظهر + زر تواصل معنا) */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* زر اللغة */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
              title={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:bg-foreground/5 transition-colors cursor-pointer"
            >
              <svg
                className="w-6 h-6 sm:w-7 sm:h-7"
                viewBox="0 0 64 64"
                aria-hidden="true"
                focusable="false"
              >
                <use href={lang === "ar" ? "#icon-language-en" : "#icon-language-ar"} />
              </svg>
            </button>

            {/* زر الوضع الداكن */}
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              aria-label={isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
              title={isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
              aria-pressed={isDark}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
            >
              <svg
                className="w-6 h-6 sm:w-7 sm:h-7"
                viewBox="0 0 64 64"
                aria-hidden="true"
                focusable="false"
              >
                <use href={isDark ? "#icon-sun" : "#icon-moon"} />
              </svg>
            </button>

            {/* زر التواصل: دائرة بالسهم فقط في الهاتف، وكبسولة كاملة مع النص في الشاشات الأكبر */}
<a
  className="button button-primary button-small nas-cta inline-flex items-center justify-center sm:gap-3 bg-brand hover:bg-brand-hover text-white font-bold text-[15px] p-1.5 sm:ps-5 sm:pe-2 sm:py-1.5 rounded-full shadow-[0_4px_18px_var(--brand-glow)] transition-all duration-300 group relative overflow-hidden shrink-0"
  href="#contact"
  aria-label={lang === "ar" ? "تواصل معنا" : "Contact Us"}
  title={lang === "ar" ? "تواصل معنا" : "Contact Us"}
>
  {/* النص يختفي في الهاتف (hidden) ويظهر من مقاس sm فأعلى (sm:inline) */}
  <span
    className="nas-cta-label hidden sm:inline relative z-10"
    data-i18n="nav.start"
  >
    {lang === "ar" ? "تواصل معنا" : "Contact Us"}
  </span>

  {/* الدائرة الداخلية المضيئة والسهم */}
  <span
    className="nas-cta-arrow relative z-10 w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105"
    aria-hidden="true"
  >
    <span className="nas-cta-texture nas-cta-rest absolute inset-0 bg-gradient-to-b from-white/15 to-transparent" />
    <span className="nas-cta-texture nas-cta-hover absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <span className="nas-cta-sheen absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
    <svg
      className="nas-cta-chevron w-2.5 h-3.5 stroke-white fill-none stroke-[2.2] stroke-linecap-round stroke-linejoin-round rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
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
      </header>
    </>
  );
}