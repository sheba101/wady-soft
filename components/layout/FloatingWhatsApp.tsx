"use client";

import React from "react";

interface FloatingWhatsAppProps {
  lang?: "ar" | "en";
  phoneNumber?: string; // رقم الواتساب بصيغة دولية بدون + أو أصفار في البداية
  messageAr?: string;
  messageEn?: string;
}

export default function FloatingWhatsApp({
  lang = "ar",
  phoneNumber = "967770000000", // استبدله برقم واتساب وادي سوفت الفعلي
  messageAr = "مرحباً وادي سوفت، أود الاستفسار عن تطوير مشروع برمجي.",
  messageEn = "Hello Wadi Soft, I would like to inquire about building a software project.",
}: FloatingWhatsAppProps) {
  const text = encodeURIComponent(lang === "ar" ? messageAr : messageEn);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex items-center gap-3 group"
    >
      {/* بطاقة ترحيبية صغيرة تظهر عند التمرير (Tooltip) */}
      <span
        className="pointer-events-none select-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold bg-white/90 dark:bg-[#161618]/90 text-foreground border border-black/[0.08] dark:border-white/[0.1] shadow-lg backdrop-blur-md whitespace-nowrap"
      >
        <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
        {lang === "ar" ? "تواصل معنا عبر واتساب" : "Chat on WhatsApp"}
      </span>

      {/* الزر العائم الرئيسي */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          lang === "ar" ? "تواصل معنا عبر واتساب" : "Contact us on WhatsApp"
        }
        className="relative w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-brand hover:bg-brand-hover text-white flex items-center justify-center shadow-[0_10px_28px_var(--brand-glow)] hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden border border-white/25"
      >
        {/* طبقة إضاءة علوية مطابقة لأزرار الموقع */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none"
        />

        {/* لمعة متحركة عند المرور */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none"
        />

        {/* أيقونة واتساب SVG نقية */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="relative z-10 w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:rotate-6"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.588 4.458 1.706 6.402L3.1 28.8l6.564-1.722a12.74 12.74 0 0 0 6.34 1.682h.006c7.058 0 12.794-5.74 12.794-12.8 0-3.42-1.332-6.636-3.75-9.054A12.714 12.714 0 0 0 16.004 3.2Zm0 23.4h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.896 1.022 1.04-3.798-.252-.402a10.576 10.576 0 0 1-1.624-5.632c0-5.856 4.764-10.62 10.624-10.62 2.836 0 5.502 1.106 7.508 3.112a10.556 10.556 0 0 1 3.108 7.512c0 5.856-4.764 10.616-10.616 10.616Zm5.826-7.954c-.32-.16-1.89-.932-2.182-1.038-.292-.106-.504-.16-.716.16-.212.32-.822 1.038-1.008 1.25-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.558.16-.186.212-.32.32-.532.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546l-.612-.01c-.212 0-.558.08-.85.398-.292.32-1.116 1.09-1.116 2.658s1.142 3.084 1.302 3.296c.16.212 2.248 3.432 5.446 4.812.76.328 1.354.524 1.816.672.764.242 1.46.208 2.01.126.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.132-.292-.212-.612-.372Z" />
        </svg>

        {/* نقطة تنبيه نابضة في الزاوية */}
        <span className="absolute top-1 right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white border-2 border-brand" />
        </span>
      </a>
    </div>
  );
}
