"use client";

import React from "react";

interface PackageItem {
  id: string;
  title: string;
  price: string;
  currency: string;
  description: string;
  features: string[];
  featured?: boolean;
  whatsappMessage: string;
}

interface PackagesSectionProps {
  lang?: "ar" | "en";
  /** رقم الواتساب بصيغة دولية بدون + أو أصفار بادئة (مثال: 967777000000) */
  whatsappNumber?: string;
}

export default function PackagesSection({
  lang = "ar",
  whatsappNumber = "967770000000", // ضع رقم الواتساب الخاص بوادي سوفت هنا
}: PackagesSectionProps) {
  const packages: PackageItem[] = [
    {
      id: "launch",
      title: lang === "ar" ? "انطلق" : "Launch",
      price: "700",
      currency: lang === "ar" ? "ر.س" : "SAR",
      description:
        lang === "ar"
          ? "لمن يريد تحويل فكرة واضحة إلى منتج رقمي حقيقي."
          : "For turning a clear idea into a real digital product.",
      features:
        lang === "ar"
          ? [
              "تصميم UI/UX احترافي",
              "موقع تعريفي أو Web App صغير",
              "متجاوب بالكامل مع الجوال والشاشات",
              "لوحة إدارة بسيطة عند الحاجة",
              "ربط الخدمات الأساسية",
              "نشر المشروع على الاستضافة",
              "دعم فني بعد الإطلاق",
            ]
          : [
              "Professional UI/UX Design",
              "Landing Page or Small Web App",
              "Fully Mobile Responsive",
              "Basic Admin Panel if needed",
              "Core Services Integration",
              "Project Deployment",
              "Post-launch Support",
            ],
      whatsappMessage:
        lang === "ar"
          ? "مرحباً وادي سوفت، أرغب في الاستفسار وطلب باقة (انطلق - من 700 ر.س)."
          : "Hello WadiSoft, I would like to inquire about the (Launch - From 700 SAR) package.",
    },
    {
      id: "mvp",
      title: lang === "ar" ? "ابنِ منتجك" : "Build Your Product",
      price: "1,500",
      currency: lang === "ar" ? "ر.س" : "SAR",
      featured: true,
      description:
        lang === "ar"
          ? "لأصحاب الأفكار والشركات الناشئة الذين يريدون إطلاق MVP فعلي."
          : "For founders and startups looking to launch a full MVP.",
      features:
        lang === "ar"
          ? [
              "UI/UX مخصص بالكامل",
              "Web App أو Mobile App",
              "Backend + Database متكاملة",
              "API Integrations وربط بوابات الدفع",
              "تسجيل المستخدمين والصلاحيات",
              "لوحة تحكم شاملة للإدارة",
              "تكاملات AI أو إشعارات واتساب عند الحاجة",
              "تجهيز ونشر المنتج",
              "دعم فني بعد الإطلاق",
            ]
          : [
              "Custom UI/UX Design",
              "Web App or Mobile App",
              "Full Backend + Database",
              "API & Payment Integrations",
              "User Auth & Role Permissions",
              "Comprehensive Admin Dashboard",
              "AI or WhatsApp Integrations if needed",
              "Product Setup & Deployment",
              "Post-launch Support",
            ],
      whatsappMessage:
        lang === "ar"
          ? "مرحباً وادي سوفت، أرغب في الاستفسار وطلب باقة (ابنِ منتجك - من 1,500 ر.س)."
          : "Hello WadiSoft, I would like to inquire about the (Build Your Product - From 1,500 SAR) package.",
    },
    {
      id: "scale",
      title: lang === "ar" ? "ابنِ شيئاً أكبر" : "Build Something Bigger",
      price: "3,000",
      currency: lang === "ar" ? "ر.س" : "SAR",
      description:
        lang === "ar"
          ? "للمشاريع التي تحتاج نظاماً مخصصاً وليس مجرد موقع أو تطبيق بسيط."
          : "For enterprises needing a custom-engineered system at scale.",
      features:
        lang === "ar"
          ? [
              "نظام مخصص بالكامل (ERP / POS / SaaS)",
              "Web + Mobile عند الحاجة",
              "بنية Backend متقدمة وقابلة للتوسع",
              "AI Integration وأتمتة العمليات",
              "تكامل APIs وخدمات خارجية وأنظمة محاسبية",
              "صلاحيات متعددة وإدارة مستخدمين متقدمة",
              "Deployment وإعداد الخوادم السحابية",
              "تحسين الأداء والأمان (Security Hardening)",
              "دعم وتطوير مستمر بعد الإطلاق",
            ]
          : [
              "Fully Custom System (ERP / POS / SaaS)",
              "Web + Mobile Applications",
              "Advanced Scalable Backend Architecture",
              "AI Integration & Workflow Automation",
              "External APIs & Accounting Sync",
              "Multi-role RBAC & User Management",
              "Cloud Server Setup & Deployment",
              "Performance & Security Hardening",
              "Ongoing Post-launch Support & Scaling",
            ],
      whatsappMessage:
        lang === "ar"
          ? "مرحباً وادي سوفت، أرغب في الاستفسار وطلب باقة (ابنِ شيئاً أكبر - من 3,000 ر.س)."
          : "Hello WadiSoft, I would like to inquire about the (Build Something Bigger - From 3,000 SAR) package.",
    },
  ];

  return (
    <section
      id="packages"
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-labelledby="packages-title"
      className="relative bg-transparent py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* 1. رأس القسم */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <h2
            id="packages-title"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight"
          >
            {lang === "ar" ? (
              <>
                <span className="relative inline-block">
                  باقاتنا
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
                تناسب احتياجات مشروعك
              </>
            ) : (
              <>
                Our{" "}
                <span className="relative inline-block">
                  Packages
                  <svg
                    viewBox="0 0 150 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute -bottom-2 inset-x-0 w-full h-2.5 text-brand pointer-events-none"
                  >
                    <path
                      d="M3 11C40 5.5 100 3.5 147 7"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                Fit Your Project Needs
              </>
            )}
          </h2>

          <p className="mt-5 text-base sm:text-lg text-muted font-medium leading-relaxed max-w-2xl mx-auto">
            {lang === "ar"
              ? "أسعار تقديرية تبدأ من المبالغ الموضّحة بالريال السعودي، وتُحدَّد التكلفة النهائية بحسب نطاق المشروع ومتطلباته."
              : "Estimated starting prices in Saudi Riyals (SAR); final cost is tailored to your project scope and requirements."}
          </p>
        </div>

        {/* 2. شبكة الباقات الثلاث (Package Grid) */}
        <div className="package-grid grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto items-stretch">
          {packages.map((pkg) => {
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              pkg.whatsappMessage
            )}`;

            return (
              <article
                key={pkg.id}
                aria-labelledby={`package-${pkg.id}-title`}
                className={`package-card relative rounded-[32px] sm:rounded-[36px] p-7 sm:p-9 flex flex-col text-start transition-all duration-300 ${
                  pkg.featured
                    ? "bg-gradient-to-b from-brand/[0.06] via-surface to-surface border-2 border-brand shadow-[0_14px_45px_var(--brand-glow)] lg:-translate-y-2"
                    : "bg-surface border border-border hover:border-brand/40 shadow-[0_6px_25px_rgba(0,0,0,0.03)] dark:shadow-[0_6px_25px_rgba(0,0,0,0.25)] hover:shadow-[0_12px_35px_var(--brand-glow)]"
                }`}
              >
                {/* اسم الباقة */}
                <header className="package-heading mb-4">
                  <h3
                    id={`package-${pkg.id}-title`}
                    className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
                  >
                    {pkg.title}
                  </h3>
                </header>

                {/* السعر */}
                <p className="package-price flex items-baseline gap-2 mb-4">
                  <span className="package-price-prefix text-sm sm:text-base font-bold text-muted">
                    {lang === "ar" ? "من" : "From"}
                  </span>
                  <span className="package-amount inline-flex items-baseline gap-1.5">
                    <strong className="text-4xl sm:text-5xl font-english font-black text-foreground tracking-tight">
                      <bdi dir="ltr">{pkg.price}</bdi>
                    </strong>
                    <span className="package-currency text-sm sm:text-base font-bold text-muted">
                      {pkg.currency}
                    </span>
                  </span>
                </p>

                {/* وصف الباقة */}
                <p className="package-description text-sm sm:text-[15.5px] text-muted font-medium leading-relaxed mb-7 pb-6 border-b border-border/70">
                  {pkg.description}
                </p>

                {/* قائمة المميزات مع علامة الصح بلون البراند */}
                <ul className="package-features space-y-3.5 mb-9 flex-grow">
                  {pkg.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-foreground/90 font-semibold"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="w-4 h-4 text-brand shrink-0 mt-1"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* زر تواصل الآن (يحول للواتساب مباشرة) */}
                <div className="package-actions mt-auto pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-primary package-cta nas-cta w-full inline-flex items-center justify-between bg-brand hover:bg-brand-hover text-white font-bold text-base ps-6 pe-2.5 py-2.5 rounded-full shadow-[0_6px_22px_var(--brand-glow)] transition-all duration-300 group relative overflow-hidden"
                  >
                    <span className="nas-cta-label relative z-10">
                      {lang === "ar" ? "تواصل الآن" : "Contact Now"}
                    </span>

                    <span
                      className="nas-cta-arrow relative z-10 w-9 h-9 rounded-full bg-white/20 border border-white/30 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105"
                      aria-hidden="true"
                    >
                      <span className="nas-cta-texture nas-cta-rest absolute inset-0 bg-gradient-to-b from-white/15 to-transparent" />
                      <span className="nas-cta-texture nas-cta-hover absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="nas-cta-sheen absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      {/* أيقونة واتساب نظيفة داخل الدائرة */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 text-white"
                      >
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}