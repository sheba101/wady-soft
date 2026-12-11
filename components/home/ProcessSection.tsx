"use client";

import React from "react";

interface ProcessSectionProps {
  lang?: "ar" | "en";
}

export default function ProcessSection({ lang = "ar" }: ProcessSectionProps) {
  const steps = [
    {
      num: "01",
      title: lang === "ar" ? "التخطيط والتحليل" : "Planning & Analysis",
      description:
        lang === "ar"
          ? "نتحقق من الفكرة ونفهم متطلبات الأعمال ونضع الخارطة الهندسية للتطوير."
          : "We validate the idea, understand business requirements, and map out the technical roadmap.",
    },
    {
      num: "02",
      title: lang === "ar" ? "التصميم" : "UI/UX & System Design",
      description:
        lang === "ar"
          ? "نصمّم المنتج وتجربة المستخدم وهيكلة البيانات وفق أهداف أعمالك."
          : "We design the product experience, user interfaces, and data architecture aligned with your goals.",
    },
    {
      num: "03",
      title:
        lang === "ar"
          ? "التطوير والاختبار والإطلاق"
          : "Development, Testing & Launch",
      description:
        lang === "ar"
          ? "نطوّر البرمجيات ونختبر الوظائف والأداء والأمان، ثم نتولى الإطلاق والصيانة."
          : "We engineer the software, test functionality, performance, and security, then handle launch and maintenance.",
    },
  ];

  return (
    <section
      id="process"
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-labelledby="process-title"
      className="relative bg-transparent py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* 1. رأس القسم (Section Heading) */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <p className="text-sm sm:text-base font-bold text-brand mb-2 tracking-wide">
            {lang === "ar" ? "طريقة عملنا" : "How We Work"}
          </p>

          <h2
            id="process-title"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight"
          >
            {lang === "ar" ? (
              <>
                طريقتنا في{" "}
                <span className="relative inline-block">
                  تطوير
                  <svg
                    viewBox="0 0 130 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute -bottom-2 inset-x-0 w-full h-2.5 text-brand pointer-events-none"
                  >
                    <path
                      d="M3 11C35 5.5 85 3.5 127 7"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                البرمجيات
              </>
            ) : (
              <>
                How We{" "}
                <span className="relative inline-block">
                  Develop
                  <svg
                    viewBox="0 0 145 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute -bottom-2 inset-x-0 w-full h-2.5 text-brand pointer-events-none"
                  >
                    <path
                      d="M3 11C40 5.5 95 3.5 142 7"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                Software
              </>
            )}
          </h2>

          <p className="mt-5 text-base sm:text-lg text-muted font-medium leading-relaxed max-w-2xl mx-auto">
            {lang === "ar"
              ? "نخطط ونصمّم ونطوّر ونختبر ونطلق الحل، بما يتوافق مع رؤيتك وتوقعات المستخدمين."
              : "We plan, design, develop, test, and launch your solution in alignment with your vision and user expectations."}
          </p>
        </div>

        {/* 2. الرسمة الهندسية التفاعلية (البطاقات الورقية الثلاث بالـ SVG الأصلي المتكيف مع الثيم) */}
        <figure
          className="process-visual w-full max-w-5xl mx-auto mb-12 sm:mb-14 select-none"
          style={
            {
              "--art-card": "var(--surface)",
              "--art-line": "var(--border)",
              "--art-frame": "var(--muted-foreground)",
              "--art-ink": "var(--foreground)",
              "--art-muted": "var(--muted-foreground)",
              "--red": "var(--brand)",
            } as React.CSSProperties
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 430"
            className="native-art process-art w-full h-auto overflow-visible"
            role="img"
            aria-labelledby="process-art-title"
            focusable="false"
          >
            <title id="process-art-title">
              خطوات العمل — From your idea to a working solution
            </title>
            <defs>
              <linearGradient id="process-glass-sheen" x1="0" y1="0" x2=".9" y2="1">
                <stop stopColor="#FFFFFF" stopOpacity=".25" />
                <stop offset=".42" stopColor="#FFFFFF" stopOpacity=".06" />
                <stop offset="1" stopColor="#3E444E" stopOpacity=".04" />
              </linearGradient>
              <linearGradient id="process-fold-light" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#FFFFFF" stopOpacity=".55" />
                <stop offset=".56" stopColor="#FFFFFF" stopOpacity=".15" />
                <stop offset="1" stopColor="#3E444E" stopOpacity=".12" />
              </linearGradient>
              <linearGradient id="process-layer-glow" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="var(--brand)" stopOpacity=".18" />
                <stop offset="1" stopColor="var(--brand)" stopOpacity=".03" />
              </linearGradient>

              {/* شكل الورقة ذات الزاوية المثنية */}
              <g id="process-paper">
                <rect
                  x="7"
                  y="42"
                  width="290"
                  height="332"
                  rx="24"
                  fill="var(--art-frame)"
                  fillOpacity=".15"
                  stroke="var(--art-line)"
                  strokeOpacity=".4"
                />
                <rect
                  x="3"
                  y="37"
                  width="291"
                  height="332"
                  rx="24"
                  fill="var(--art-card)"
                  stroke="var(--art-line)"
                  strokeOpacity=".6"
                />
                <rect
                  x="0"
                  y="32"
                  width="294"
                  height="332"
                  rx="24"
                  fill="var(--art-card)"
                  stroke="var(--art-line)"
                  strokeWidth="1.5"
                />
                <rect
                  x="0"
                  y="32"
                  width="294"
                  height="332"
                  rx="24"
                  fill="url(#process-glass-sheen)"
                />
                <path
                  d="M22 43h221M12 58v230"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity=".3"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M244 32h26c13 0 24 11 24 24v26l-50-50Z"
                  fill="url(#process-layer-glow)"
                />
                <path
                  d="M244 32v25c0 15 10 25 25 25h25l-50-50Z"
                  fill="url(#process-fold-light)"
                  stroke="var(--art-line)"
                  strokeOpacity=".6"
                  strokeWidth="1"
                />
              </g>

              {/* علامات الاستفهام والأسطر */}
              <g id="process-question-lines" fill="none" strokeLinecap="round">
                <path
                  d="M74 176h184M74 247h184M74 318h184"
                  stroke="var(--art-line)"
                  strokeWidth="1.5"
                />
                <circle cx="39" cy="149" r="14" stroke="var(--red)" strokeWidth="2.2" />
                <circle cx="39" cy="220" r="14" stroke="var(--red)" strokeWidth="2.2" />
                <circle cx="39" cy="291" r="14" stroke="var(--red)" strokeWidth="2.2" />
                <path
                  d="M35 145a4.5 4.5 0 0 1 8 3c-1 3-4 3-4 6m0 4v.1M35 216a4.5 4.5 0 0 1 8 3c-1 3-4 3-4 6m0 4v.1M35 287a4.5 4.5 0 0 1 8 3c-1 3-4 3-4 6m0 4v.1"
                  stroke="var(--red)"
                  strokeWidth="2"
                />
              </g>

              {/* المخطط الهيكلي Wireframe */}
              <g id="process-wireframe" strokeLinecap="round" strokeLinejoin="round">
                <rect
                  x="25"
                  y="113"
                  width="244"
                  height="219"
                  rx="6"
                  fill="var(--art-card)"
                  stroke="var(--art-muted)"
                  strokeWidth="1.4"
                />
                <path
                  d="M25 145h244"
                  fill="none"
                  stroke="var(--art-line)"
                  strokeWidth="1.4"
                />
                <circle
                  cx="43"
                  cy="129"
                  r="5.5"
                  fill="none"
                  stroke="var(--art-muted)"
                  strokeWidth="1.3"
                />
                <path
                  d="M62 129h38m88 0h19m12 0h24"
                  fill="none"
                  stroke="var(--art-muted)"
                  strokeWidth="1.4"
                />
                <rect
                  x="42"
                  y="163"
                  width="210"
                  height="85"
                  rx="4"
                  fill="var(--art-card)"
                  stroke="var(--art-muted)"
                  strokeWidth="1.2"
                />
                <path
                  d="m43 235 52-46 49 39 37-28 70 47"
                  fill="none"
                  stroke="var(--art-muted)"
                  strokeWidth="1.6"
                />
                <circle
                  cx="214"
                  cy="185"
                  r="10"
                  fill="none"
                  stroke="var(--red)"
                  strokeWidth="1.8"
                />
                <rect
                  x="42"
                  y="263"
                  width="61"
                  height="49"
                  rx="4"
                  fill="var(--art-card)"
                  stroke="var(--art-line)"
                />
                <rect
                  x="116"
                  y="263"
                  width="61"
                  height="49"
                  rx="4"
                  fill="var(--art-card)"
                  stroke="var(--art-line)"
                />
                <rect
                  x="191"
                  y="263"
                  width="61"
                  height="49"
                  rx="4"
                  fill="var(--art-card)"
                  stroke="var(--art-line)"
                />
                <path
                  d="M52 278h26m-26 10h39m-39 10h29m43-20h26m-26 10h39m-39 10h29m46-20h26m-26 10h39m-39 10h29"
                  fill="none"
                  stroke="var(--art-muted)"
                  strokeOpacity=".75"
                  strokeWidth="1.2"
                />
              </g>

              {/* قائمة التحقق Checklist */}
              <g id="process-checklist" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect
                  x="37"
                  y="132"
                  width="25"
                  height="25"
                  rx="4"
                  stroke="var(--art-muted)"
                  strokeWidth="1.7"
                />
                <rect
                  x="37"
                  y="207"
                  width="25"
                  height="25"
                  rx="4"
                  stroke="var(--art-muted)"
                  strokeWidth="1.7"
                />
                <rect
                  x="37"
                  y="282"
                  width="25"
                  height="25"
                  rx="4"
                  stroke="var(--art-muted)"
                  strokeWidth="1.7"
                />
                <path
                  d="m43 143 6 6 13-17m-19 86 6 6 13-17m-19 86 6 6 13-17"
                  stroke="var(--red)"
                  strokeWidth="3.2"
                />
                <path
                  d="M88 139h162M88 153h130M88 214h162M88 228h106M88 289h162M88 303h136"
                  stroke="var(--art-muted)"
                  strokeOpacity=".8"
                  strokeWidth="1.8"
                />
                <path
                  d="M88 166h94M88 241h133M88 316h83"
                  stroke="var(--art-line)"
                  strokeWidth="1.4"
                />
              </g>

              {/* الأسهم المنحنية بين البطاقات */}
              <g
                id="process-arrows"
                fill="none"
                stroke="var(--red)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M839 216c-28-18-51-31-78-18m13-15-14 15 20 4" />
                <path d="M447 216c-28-18-51-31-78-18m13-15-14 15 20 4" />
              </g>
            </defs>

            {/* العرض حسب اللغة: العربية (من اليمين لليسار) أو الإنجليزية (من اليسار لليمين) */}
            {lang === "ar" ? (
              <g
                className="svg-lang-ar"
                fontFamily="var(--font-cairo), sans-serif"
                fill="var(--art-ink)"
              >
                <g transform="translate(848 0) rotate(-5 147 198)">
                  <use href="#process-paper" />
                  <text
                    x="147"
                    y="88"
                    textAnchor="middle"
                    direction="rtl"
                    fontSize="23"
                    fontWeight="800"
                  >
                    مناقشة الاحتياج
                  </text>
                  <path
                    d="M119 99h111"
                    fill="none"
                    stroke="var(--red)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <use href="#process-question-lines" />
                  <g
                    textAnchor="start"
                    direction="rtl"
                    fill="var(--art-muted)"
                    fontSize="18"
                    fontWeight="600"
                  >
                    <text x="259" y="154">
                      ما هي التحديات؟
                    </text>
                    <text x="259" y="225">
                      ما هي الأهداف؟
                    </text>
                    <text x="259" y="296">
                      ما هي الأولويات؟
                    </text>
                  </g>
                </g>

                <g transform="translate(453 12) rotate(1 147 198)">
                  <use href="#process-paper" />
                  <text
                    x="147"
                    y="88"
                    textAnchor="middle"
                    direction="rtl"
                    fontSize="23"
                    fontWeight="800"
                  >
                    تصميم الحل
                  </text>
                  <use href="#process-wireframe" />
                </g>

                <g transform="translate(57 0) rotate(-6 147 198)">
                  <use href="#process-paper" />
                  <text
                    x="147"
                    y="88"
                    textAnchor="middle"
                    direction="rtl"
                    fontSize="23"
                    fontWeight="800"
                  >
                    إطلاق الحل
                  </text>
                  <path
                    d="M90 101h111"
                    fill="none"
                    stroke="var(--art-line)"
                    strokeWidth="1.5"
                  />
                  <use href="#process-checklist" />
                </g>

                <use href="#process-arrows" />
              </g>
            ) : (
              <g
                className="svg-lang-en"
                fontFamily="var(--font-inter), sans-serif"
                fill="var(--art-ink)"
              >
                <g transform="translate(57 0) rotate(-5 147 198)">
                  <use href="#process-paper" />
                  <text x="147" y="88" textAnchor="middle" fontSize="21" fontWeight="800">
                    Discuss your needs
                  </text>
                  <path
                    d="M80 100h136"
                    fill="none"
                    stroke="var(--red)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <use href="#process-question-lines" />
                  <g fill="var(--art-muted)" fontSize="17" fontWeight="600" textAnchor="start">
                    <text x="71" y="154">
                      What is the challenge?
                    </text>
                    <text x="71" y="225">
                      What are the goals?
                    </text>
                    <text x="71" y="296">
                      What comes first?
                    </text>
                  </g>
                </g>

                <g transform="translate(453 12) rotate(1 147 198)">
                  <use href="#process-paper" />
                  <text x="147" y="88" textAnchor="middle" fontSize="21" fontWeight="800">
                    Design the solution
                  </text>
                  <use href="#process-wireframe" />
                </g>

                <g transform="translate(848 0) rotate(-6 147 198)">
                  <use href="#process-paper" />
                  <text x="147" y="88" textAnchor="middle" fontSize="21" fontWeight="800">
                    Launch &amp; improve
                  </text>
                  <path
                    d="M73 101h148"
                    fill="none"
                    stroke="var(--art-line)"
                    strokeWidth="1.5"
                  />
                  <use href="#process-checklist" />
                </g>

                <use href="#process-arrows" transform="translate(1200 0) scale(-1 1)" />
              </g>
            )}
          </svg>
        </figure>

        {/* 3. خطوات العمل الثلاث المرقمة (01, 02, 03) */}
        <div className="process-grid grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-5xl mx-auto text-center">
          {steps.map((step) => (
            <article
              key={step.num}
              className="process-step flex flex-col items-center group"
            >
              {/* الرقم الدائري الملون بلون الهوية */}
              <span
                aria-hidden="true"
                className="step-number w-12 h-12 rounded-full bg-brand/10 text-brand font-english font-extrabold text-base flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
              >
                {step.num}
              </span>

              <h3 className="text-xl sm:text-2xl font-extrabold text-foreground mb-2.5 group-hover:text-brand transition-colors duration-300">
                {step.title}
              </h3>

              <p className="text-sm sm:text-base text-muted font-medium leading-relaxed max-w-xs">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        {/* 4. زر الإجراء السفلي (لنناقش الخطوة الأولى) */}
        <div className="section-action mt-12 sm:mt-14 flex justify-center">
          <a
            href="#contact"
            className="button button-primary nas-cta inline-flex items-center gap-3.5 bg-brand hover:bg-brand-hover text-white font-bold text-base sm:text-lg ps-6 sm:ps-7 pe-2.5 py-2.5 rounded-full shadow-[0_8px_25px_var(--brand-glow)] transition-all duration-300 group relative overflow-hidden"
          >
            <span className="nas-cta-label relative z-10">
              {lang === "ar" ? "لنناقش الخطوة الأولى" : "Let's discuss the first step"}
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
    </section>
  );
}