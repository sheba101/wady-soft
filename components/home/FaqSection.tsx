"use client";

import React, { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string[];
  bullets?: string[];
  footerText?: string;
}

interface FaqSectionProps {
  lang?: "ar" | "en";
}

export default function FaqSection({ lang = "ar" }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const faqs: FaqItem[] = [
    {
      id: "faq-0",
      question:
        lang === "ar"
          ? "كيف نساعدك على توسيع نطاق ضمان الجودة بسرعة وكفاءة؟"
          : "How do we help you scale quality assurance quickly and efficiently?",
      answer:
        lang === "ar"
          ? [
              "نساعدك في وادي سوفت على تقليل التكاليف المرتبطة بتوظيف فريق داخلي لضمان الجودة والحفاظ عليه، والاستفادة من خبرة هندسية متخصصة وموثوقة لدعم جودة واستقرار منتجاتك الرقمية منذ اليوم الأول.",
            ]
          : [
              "At WadiSoft, we help you reduce the overhead of hiring and maintaining an in-house QA team by providing specialized, reliable engineering expertise to ensure your digital products remain stable and high-performing.",
            ],
    },
    {
      id: "faq-1",
      question:
        lang === "ar"
          ? "ما خدمات تطوير تطبيقات الجوال والويب التي نقدمها؟"
          : "What mobile and web app development services do we offer?",
      answer:
        lang === "ar"
          ? ["نقدم مجموعة شاملة من خدمات تطوير التطبيقات والمنصات، تشمل:"]
          : ["We offer a comprehensive suite of application development services, including:"],
      bullets:
        lang === "ar"
          ? [
              "تطوير تطبيقات iOS",
              "تطوير تطبيقات Android",
              "تطوير تطبيقات Flutter متعددة المنصات",
              "تطوير تطبيقات React Native",
              "تطوير تطبيقات الويب المتكاملة (Full-Stack Web Apps)",
              "تطوير تطبيقات الويب التقدمية (PWA)",
            ]
          : [
              "iOS App Development",
              "Android App Development",
              "Cross-platform Flutter Development",
              "React Native App Development",
              "Full-Stack Web Applications",
              "Progressive Web Apps (PWA)",
            ],
      footerText:
        lang === "ar"
          ? "يتيح لنا نهجنا المتمحور حول العميل مساندة شركائنا في جميع المراحل، بدءاً من التحقق من الفكرة الأولية وصولاً إلى التنفيذ والصيانة اللاحقة. ويشمل ذلك التخطيط الدقيق والتصميم والتطوير والاختبار والنشر، لضمان أن يكون المنتج متيناً من الناحية التقنية ومتوافقاً مع رؤية العميل وتوقعات المستخدمين."
          : "Our client-centric approach supports partners at every stage, from initial idea validation to execution, deployment, and ongoing maintenance.",
    },
    {
      id: "faq-2",
      question:
        lang === "ar"
          ? "كيف نقدّر تكلفة تطوير المشروع والمدة الزمنية اللازمة له؟"
          : "How do we estimate project development cost and timeline?",
      answer:
        lang === "ar"
          ? [
              "نقدّر التكلفة الإجمالية بناءً على حجم المشروع ونطاقه؛ حيث تبدأ باقاتنا التقديرية من 700 ر.س للمواقع والمشاريع الصغيرة، و1,500 ر.س لإطلاق المنتجات الأولية (MVP)، و3,000 ر.س للأنظمة المخصصة المتكاملة.",
              "أما بالنسبة إلى الجدول الزمني، فنقدّر الوقت اللازم وفق مدى تعقيد النظام؛ فالمواقع التعريفية والمشاريع الخفيفة تُنجز خلال أسابيع قليلة، بينما الأنظمة المتكاملة وتطبيقات الجوال والـ ERP تُجدول على مراحل واضحة ومدروسة.",
              "نوازن بين هذه العوامل ونضع توقعات واقعية لضمان عملية تطوير متقنة ومتوافقة مع أهداف أعمالك وجداولك الزمنية.",
            ]
          : [
              "We estimate total cost based on scope and complexity. Our packages start from 700 SAR for small web projects, 1,500 SAR for MVPs, and 3,000 SAR for custom enterprise systems.",
              "Timelines are structured into clear milestones depending on project complexity—ranging from a few weeks for lightweight web apps to structured multi-phase rollouts for custom platforms.",
            ],
    },
    {
      id: "faq-3",
      question:
        lang === "ar"
          ? "هل نقدم خدمات صيانة التطبيقات والأنظمة ودعمها؟"
          : "Do we provide application maintenance and support services?",
      answer:
        lang === "ar"
          ? [
              "نعم، نقدم خدمات شاملة لصيانة التطبيقات والأنظمة ودعمها، مصممة لتلبية متطلبات أعمالك. ويتمحور نهجنا حول مساعدتك على اختيار استراتيجية الصيانة التي تتوافق على أفضل وجه مع احتياجاتك، لضمان التشغيل السلس لمنصاتك البرمجية.",
              "تشمل خدماتنا لصيانة البرمجيات مجموعة واسعة من المهام، من بينها:",
            ]
          : [
              "Yes, we provide comprehensive application maintenance and support tailored to your business requirements to ensure smooth, uninterrupted operation:",
            ],
      bullets:
        lang === "ar"
          ? [
              "ترقية البرمجيات وفق التقنيات الحديثة",
              "النسخ الاحتياطية الآلية لقواعد البيانات",
              "إدارة المشكلات والاستجابة السريعة لها",
              "الدعم المستمر وإصلاح الأخطاء",
              "التحسينات المنتظمة للأداء والأمان",
              "ترقيات الإصدارات والخوادم",
              "مراقبة الأداء على مدار الساعة",
            ]
          : [
              "Software upgrades with emerging technologies",
              "Automated database backups",
              "Incident management & rapid response",
              "Continuous support & bug fixing",
              "Regular performance & security enhancements",
              "Version & server upgrades",
              "Performance monitoring",
            ],
    },
    {
      id: "faq-4",
      question:
        lang === "ar"
          ? "هل نطوّر البرمجيات لمنصات الجوال والويب وسطح المكتب معاً؟"
          : "Do we develop software across mobile, web, and desktop platforms?",
      answer:
        lang === "ar"
          ? [
              "تشمل خبرتنا في وادي سوفت تطوير البرمجيات عبر مختلف المنصات؛ سواء كانت تطبيقات جوال أصلية أو هجينة، أو منصات ويب سحابية، أو أنظمة سطح مكتب (مثل أنظمة الكاشير ونقاط البيع POS)، فنحن نلبي جميع احتياجاتك التطويرية بقاعدة بيانات موحدة ومتزامنة.",
              "يتسم نهجنا في التطوير الرشيق (Agile) بمرونة عالية، ويُصمم وفق أهداف أعمالك والجمهور الذي تستهدفه في قطاعات التجارة الإلكترونية، والخدمات اللوجستية، والرعاية الصحية، والمؤسسات التعليمية، والقطاع المالي.",
            ]
          : [
              "Our expertise spans native and cross-platform mobile apps, cloud web platforms, and desktop systems (such as offline-first POS systems) connected through unified architectures.",
              "Our agile development approach adapts to your industry—whether e-commerce, logistics, healthcare, education, or finance.",
            ],
    },
    {
      id: "faq-5",
      question:
        lang === "ar"
          ? "ما خدمات تطوير البرمجيات المخصصة التي نقدمها؟"
          : "What custom software development services do we offer?",
      answer:
        lang === "ar"
          ? ["تشمل خدماتنا الشاملة لتطوير البرمجيات:"]
          : ["Our end-to-end software development services include:"],
      bullets:
        lang === "ar"
          ? [
              "الاستشارات البرمجية وهندسة الأنظمة",
              "تطوير البرمجيات المخصصة للشركات",
              "تطوير الأنظمة المحاسبية ونقاط البيع (POS & ERP)",
              "تطوير المنتجات البرمجية السحابية (SaaS)",
              "تكامل البرمجيات وبوابات إشعارات واتساب",
              "تطوير أنظمة إدارة علاقات العملاء (CRM)",
              "بناء وتطوير واجهات برمجة التطبيقات (RESTful APIs)",
            ]
          : [
              "Software Consulting & System Architecture",
              "Custom Enterprise Software Development",
              "POS & ERP Accounting Systems",
              "SaaS Product Engineering",
              "Software & WhatsApp Gateway Integrations",
              "Custom CRM Systems",
              "RESTful API Development",
            ],
      footerText:
        lang === "ar"
          ? "يقوم نهجنا التطويري على فهم متطلبات أعمالك المحددة، ووضع خطة التطوير الأكثر فاعلية بعناية، وبناء برمجيات مصممة خصيصاً لتعبر عن جوهر علامتك التجارية مع ضمان قابلية التوسع والعائد على الاستثمار."
          : "Our approach focuses on understanding your exact business workflows and engineering scalable software with clear ROI.",
    },
    {
      id: "faq-6",
      question:
        lang === "ar"
          ? "كيف نضمن أمان البرمجيات التي نطوّرها وجودتها؟"
          : "How do we ensure the security and quality of our software?",
      answer:
        lang === "ar"
          ? [
              "نولي أمان المعلومات وجودة البرمجيات أهمية قصوى في وادي سوفت. نبدأ المشروع بالالتزام الكامل بسرية بياناتك وحماية الملكية الفكرية الخاصة بمشروعك.",
              "نتبع أفضل الممارسات الأمنية في كتابة الشيفرة البرمجية، وتشفير البيانات، وحماية واجهات الـ API، وإدارة الصلاحيات (RBAC) لمنع أي وصول غير مصرح به.",
              "إضافة إلى ذلك، يُعد ضمان الجودة ركيزة أساسية في عملية التطوير لدينا؛ حيث نجري اختبارات شاملة للوظائف والأداء وتجربة المستخدم والأمان لتحديد أي ثغرات محتملة ومعالجتها قبل الإطلاق.",
            ]
          : [
              "Information security and code quality are top priorities at WadiSoft. We protect your intellectual property and sensitive data from day one.",
              "We implement industry-standard security practices including data encryption, secure API authentication, role-based access control (RBAC), and rigorous functional and security testing prior to launch.",
            ],
    },
    {
      id: "faq-7",
      question:
        lang === "ar"
          ? "هل نساعد في تكامل البرمجيات وترحيل البيانات؟"
          : "Do we help with software integration and data migration?",
      answer:
        lang === "ar"
          ? [
              "نعم، نقدم خدمات متكاملة لربط الأنظمة البرمجية وترحيل البيانات لتبسيط عمليات أعمالك الأساسية، مثل ربط الأنظمة المحاسبية (كالأمين وإكسترا وغيرها) مع المتاجر الإلكترونية أو بوابات الرسائل مثل (GET MSG).",
              "أما فيما يخص ترحيل البيانات، فنحرص على تطبيق منهجية منظمة تضمن انتقالاً سلساً لبياناتك القديمة إلى النظام الجديد دون أي فقدان أو مساس بسلامة البيانات، مع توافق تام مع متطلبات الأداء والأمان.",
            ]
          : [
              "Yes, we specialize in software integration and data migration—such as connecting ERP/accounting software (like Al-Ameen and Extra) with e-commerce platforms and WhatsApp notification gateways (GET MSG).",
              "Our structured ETL and API migration processes ensure seamless transitions to modern databases without data loss or downtime.",
            ],
    },
  ];

  return (
    <section
      id="faq"
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-labelledby="faq-title"
      className="relative bg-transparent py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* 1. عنوان القسم */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <h2
            id="faq-title"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight"
          >
            {lang === "ar" ? (
              <>
                <span className="relative inline-block">
                  إجاباتنا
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
                حول تطوير البرمجيات
              </>
            ) : (
              <>
                Our{" "}
                <span className="relative inline-block">
                  Answers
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
                About Software Development
              </>
            )}
          </h2>
        </div>

        {/* 2. قائمة الأسئلة الشائعة (Accordion List) */}
        <div className="faq-list space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`faq-item rounded-[24px] sm:rounded-[28px] bg-surface border transition-all duration-300 ${
                  isOpen
                    ? "border-brand/40 shadow-[0_10px_30px_var(--brand-glow)]"
                    : "border-border hover:border-brand/30 shadow-[0_4px_20px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                }`}
              >
                {/* زر السؤال (Summary) */}
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${faq.id}-content`}
                  className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 text-start cursor-pointer group"
                >
                  <span className="text-base sm:text-xl font-extrabold text-foreground group-hover:text-brand transition-colors duration-200 leading-snug">
                    {faq.question}
                  </span>

                  {/* أيقونة (+) الدائرية في الطرف المقابل كما في الصورة */}
                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-brand text-white rotate-45"
                        : "bg-foreground/[0.06] text-foreground group-hover:bg-brand/15 group-hover:text-brand"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-5 h-5"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>

                {/* محتوى الإجابة القابل للطي بسلاسة */}
                <div
                  id={`${faq.id}-content`}
                  role="region"
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="faq-answer px-6 sm:px-8 pb-6 sm:pb-8 pt-2 border-t border-border/60 text-sm sm:text-base text-muted font-medium leading-relaxed space-y-3">
                      {faq.answer.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}

                      {faq.bullets && (
                        <ul className="list-disc list-inside space-y-1.5 py-1 text-foreground/90 font-semibold ps-2">
                          {faq.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="marker:text-brand">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}

                      {faq.footerText && <p className="pt-1">{faq.footerText}</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}