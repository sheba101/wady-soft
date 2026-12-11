"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

interface BottomNavProps {
  lang?: "ar" | "en";
}
export default function BottomNav() {
  const [activeHref, setActiveHref] = useState("#top");
  const { lang } = useLanguage();

  const labels = {
    home: lang === "ar" ? "الرئيسية" : "Home",
    services: lang === "ar" ? "خدماتنا" : "Services",
    clients: lang === "ar" ? "عملاؤنا" : "Clients",
    packages: lang === "ar" ? "باقاتنا" : "Packages",
    about: lang === "ar" ? "من نحن" : "About Us",
  };

  return (
    <nav
      aria-label={lang === "ar" ? "التنقل السفلي" : "Bottom Navigation"}
      className="lg:hidden fixed bottom-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none"
    >
      <div className="max-w-md mx-auto h-16 rounded-full bg-surface-elevated backdrop-blur-xl border border-border shadow-[0_10px_35px_rgba(0,0,0,0.12)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.5)] px-2 flex items-center justify-around pointer-events-auto">
        
        {/* 1. الرئيسية (وتحتوي على تعريف التدرجات اللونية 3D لكل الأيقونات) */}
        <Link
          href="#top"
          onClick={() => setActiveHref("#top")}
          aria-label={labels.home}
          title={labels.home}
          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
            activeHref === "#top"
              ? "bg-brand/15 scale-110"
              : "hover:bg-foreground/5 opacity-85 hover:opacity-100"
          }`}
        >
          <svg className="w-6 h-6" viewBox="0 0 64 64" aria-hidden="true">
            <defs>
              <linearGradient id="i3d-charcoal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4A525D" />
                <stop offset="100%" stopColor="#262A30" />
              </linearGradient>
              <linearGradient id="i3d-red" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B4A" />
                <stop offset="100%" stopColor="#F94E25" />
              </linearGradient>
              <linearGradient id="i3d-glass" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="i3d-gloss" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="i3d-pearl" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
            </defs>
            <g>
              <path d="M14 28 32 12l18 16v26a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5Z" fill="url(#i3d-charcoal)" />
              <path d="M39 25 50 35v19a5 5 0 0 1-5 5h-6Z" fill="url(#i3d-glass)" opacity=".42" />
              <rect x="27" y="39" width="10" height="20" rx="2" fill="url(#i3d-glass)" />
              <path d="M6 27 27.5 7.5a7 7 0 0 1 9 0L58 27l-6.5 7.5L32 17 12.5 34.5Z" fill="url(#i3d-red)" />
              <path d="M6 27 27.5 7.5a7 7 0 0 1 9 0L42 12C29 11 19 22 11 32.8Z" fill="url(#i3d-gloss)" />
            </g>
          </svg>
          {activeHref === "#top" && (
            <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-brand" />
          )}
        </Link>

        {/* 2. خدماتنا (كود برمجي 3D مباشر بدون use) */}
        <Link
          href="#expertise"
          onClick={() => setActiveHref("#expertise")}
          aria-label={labels.services}
          title={labels.services}
          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
            activeHref === "#expertise"
              ? "bg-brand/15 scale-110"
              : "hover:bg-foreground/5 opacity-85 hover:opacity-100"
          }`}
        >
          <svg className="w-6 h-6" viewBox="0 0 64 64" aria-hidden="true">
            <rect x="6" y="12" width="52" height="40" rx="10" fill="url(#i3d-charcoal)" />
            <path d="M6 22q0-10 10-10h32q10 0 10 10v2H6Z" fill="url(#i3d-glass)" opacity="0.35" />
            <path
              d="M24 27L16 34l8 7M40 27l8 7-8 7M34 25l-4 18"
              stroke="url(#i3d-red)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path d="M6 22q0-10 10-10h18L6 38Z" fill="url(#i3d-gloss)" />
          </svg>
          {activeHref === "#expertise" && (
            <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-brand" />
          )}
        </Link>

        {/* 3. عملاؤنا (أيقونة المستخدمين 3D مباشرة بدون use) */}
        <Link
          href="#clients"
          onClick={() => setActiveHref("#clients")}
          aria-label={labels.clients}
          title={labels.clients}
          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
            activeHref === "#clients"
              ? "bg-brand/15 scale-110"
              : "hover:bg-foreground/5 opacity-85 hover:opacity-100"
          }`}
        >
          <svg className="w-6 h-6" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="43" cy="22" r="8.5" fill="url(#i3d-charcoal)" />
            <path d="M31 49c0-9 5.5-15 13-15s13 6 13 15v3H31Z" fill="url(#i3d-charcoal)" />
            <circle cx="24" cy="20" r="10" fill="url(#i3d-red)" />
            <path d="M7 52c0-11 7-18 17-18s17 7 17 18v4H7Z" fill="url(#i3d-red)" />
            <path d="M7 52c0-11 7-18 17-18 6 0 11 2.5 14 6.5-10-4-23 0-31 11.5Z" fill="url(#i3d-gloss)" />
          </svg>
          {activeHref === "#clients" && (
            <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-brand" />
          )}
        </Link>

        {/* 4. باقاتنا */}
        <Link
          href="#packages"
          onClick={() => setActiveHref("#packages")}
          aria-label={labels.packages}
          title={labels.packages}
          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
            activeHref === "#packages"
              ? "bg-brand/15 scale-110"
              : "hover:bg-foreground/5 opacity-85 hover:opacity-100"
          }`}
        >
          <svg className="w-6 h-6" viewBox="0 0 64 64" aria-hidden="true">
            <g>
              <path d="M8 18 32 32v27L10 46a4 4 0 0 1-2-3Z" fill="url(#i3d-charcoal)" />
              <path d="M32 32 56 18v25a4 4 0 0 1-2 3L32 59Z" fill="url(#i3d-red)" />
              <path d="M8 18 30 6a4 4 0 0 1 4 0l22 12-24 14Z" fill="url(#i3d-glass)" />
              <path d="M20 11 44 25l-7 4L13 15Z" fill="url(#i3d-red)" />
              <path d="M32 32 56 18v11L32 43Z" fill="url(#i3d-gloss)" />
              <path d="M8 18 32 32 56 18v3L32 35 8 21Z" fill="#FFFFFF" opacity=".16" />
            </g>
          </svg>
          {activeHref === "#packages" && (
            <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-brand" />
          )}
        </Link>

        {/* 5. من نحن */}
        <Link
          href="#about"
          onClick={() => setActiveHref("#about")}
          aria-label={labels.about}
          title={labels.about}
          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
            activeHref === "#about"
              ? "bg-brand/15 scale-110"
              : "hover:bg-foreground/5 opacity-85 hover:opacity-100"
          }`}
        >
          <svg className="w-6 h-6" viewBox="0 0 64 64" aria-hidden="true">
            <g>
              <circle cx="32" cy="19" r="12" fill="url(#i3d-charcoal)" />
              <path d="M11 53c0-13 8-22 21-22s21 9 21 22v4H11Z" fill="url(#i3d-red)" />
              <path d="M11 53c0-13 8-22 21-22 7 0 13 3 17 8-12-5-28 0-38 14Z" fill="url(#i3d-gloss)" />
              <ellipse cx="29" cy="14" rx="8" ry="5" fill="url(#i3d-gloss)" />
            </g>
          </svg>
          {activeHref === "#about" && (
            <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-brand" />
          )}
        </Link>

        {/* 6. المدونة */}
        {/* <Link
          href="/blog"
          onClick={() => setActiveHref("/blog")}
          aria-label={labels.blog}
          title={labels.blog}
          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
            activeHref === "/blog"
              ? "bg-brand/15 scale-110"
              : "hover:bg-foreground/5 opacity-85 hover:opacity-100"
          }`}
        >
          <svg className="w-6 h-6" viewBox="0 0 64 64" aria-hidden="true">
            <g>
              <rect x="8" y="7" width="34" height="48" rx="8" fill="url(#i3d-charcoal)" />
              <rect x="15" y="18" width="20" height="5" rx="2.5" fill="url(#i3d-glass)" />
              <rect x="15" y="28" width="14" height="5" rx="2.5" fill="url(#i3d-glass)" />
              <path d="M50.5 17.5a5 5 0 0 1 7 7L35 47l-10 3 3-10Z" fill="url(#i3d-red)" />
              <path d="M28 40l-3 10 10-3Z" fill="url(#i3d-pearl)" />
              <path d="M8 15q0-8 8-8h14L8 31Z" fill="url(#i3d-gloss)" />
              <path d="M50.5 17.5a5 5 0 0 1 7 7l-4 4-7-7Z" fill="url(#i3d-gloss)" />
            </g>
          </svg>
          {activeHref === "/blog" && (
            <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-brand" />
          )}
        </Link> */}

      </div>
    </nav>
  );
}