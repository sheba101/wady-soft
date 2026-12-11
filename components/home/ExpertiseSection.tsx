"use client";

import React from "react";

interface TechItem {
  name: string;
  lightImg: string;
  darkImg: string;
}

interface PlatformCard {
  id: string;
  title: string;
  description: string;
  lightArt: string;
  darkArt: string;
  technologies: TechItem[];
}

interface ExpertiseSectionProps {
  lang?: "ar" | "en";
}

const BASE_URL = "https://fadi.ae";

export default function ExpertiseSection({ lang = "ar" }: ExpertiseSectionProps) {
  const platforms: PlatformCard[] = [
    {
      id: "android",
      title: lang === "ar" ? "تطوير تطبيقات أندرويد" : "Android App Development",
      description:
        lang === "ar"
          ? "نطوّر تطبيقات أندرويد حول طريقة استخدام عملائك واحتياجات مشروعك، ونستخدم Java وKotlin لبناء وظائف واضحة وتجربة متسقة على الهواتف والأجهزة اللوحية. ونعمل أيضاً على صيانة المشاريع القائمة على Xamarin وCordova وتحديثها عندما تكون جزءاً من منتجك. ومن خلال Android Studio ننظّم التطوير، ونختبر سلوك التطبيق على الأجهزة، ونحسّن الأداء، مع الاهتمام بجودة الشيفرة وسهولة إضافة مزايا جديدة كلما تطورت احتياجاتك."
          : "We build Android apps tailored to your users and business goals using Java and Kotlin for consistent experiences across phones and tablets, alongside maintaining Xamarin and Cordova projects with Android Studio.",
      lightArt: `${BASE_URL}/static/r118/aTMRo9fqr26qY86LW58dF2Xd.webp`,
      darkArt: `${BASE_URL}/static/r118/vr68j45RnM0QqCW5ulWZyQkq.webp`,
      technologies: [
        {
          name: "Android Studio",
          lightImg: `${BASE_URL}/static/r118/K9TYyjEVs7B5jnBnumPLOfcC.webp?v=1b0d05d7a68a60da`,
          darkImg: `${BASE_URL}/static/r118/KIoEJpNrudMGJDUawREzMndC.webp?v=555d1cb4db31bfbd`,
        },
        {
          name: "Java",
          lightImg: `${BASE_URL}/static/r118/I56fum5AeJQrAZ2C2wmcV5Gq.webp?v=071adfd19043e65e`,
          darkImg: `${BASE_URL}/static/r118/m3XpOTvB9K4mPqOKO4fxQ0l3.webp?v=4edad1f68fdb8906`,
        },
        {
          name: "Kotlin",
          lightImg: `${BASE_URL}/static/r118/S3LyA189fIJ8cB96E1a6YbTR.webp?v=f0a8db2f15db16af`,
          darkImg: `${BASE_URL}/static/r118/EAaJdmEQLioxFqZuYGu5cUII.webp?v=5113c42e820be6d3`,
        },
        {
          name: "Xamarin",
          lightImg: `${BASE_URL}/static/r118/UunmRXIRD2SfD0ZqQU2KMmtM.webp?v=d290d227b6522bb2`,
          darkImg: `${BASE_URL}/static/r118/CBZoNe4Hs8O6xQOlYkkkQ4m8.webp?v=508534692eca69ce`,
        },
        {
          name: "Cordova",
          lightImg: `${BASE_URL}/static/r118/rmYV4Gk06X6t7W1DvoTc5JJP.webp?v=1f2525c0e274dff9`,
          darkImg: `${BASE_URL}/static/r118/L6qXTlaeO0fB1Sv6nCr9Vlb1.webp?v=2dadc52c82350723`,
        },
      ],
    },
    {
      id: "apple",
      title: lang === "ar" ? "تطوير تطبيقات أبل" : "Apple App Development",
      description:
        lang === "ar"
          ? "نصمّم ونطوّر تطبيقات لمنصات Apple تهتم بتفاصيل الاستخدام وتكامل الواجهة مع الجهاز، ونستخدم Swift وXcode لتنظيم التطوير والاختبار. وعندما يحتاج المشروع إلى تجربة مشتركة بين أكثر من منصة، نختار بين Flutter وReact Native بحسب متطلباته وطريقة صيانته. ونتعامل مع Assembly عند الحاجة إلى فهم السلوك منخفض المستوى وتحليل الأداء، لنربط القرارات التقنية بهدف واضح: تطبيق عملي وسلس يمكن تطويره بثقة مع نمو مشروعك."
          : "We craft applications for Apple platforms with attention to UX details and device integration using Swift and Xcode, or cross-platform solutions via Flutter and React Native.",
      lightArt: `${BASE_URL}/static/r118/qcMKRGJMVsy0SN7PUVlwlGqJ.webp`,
      darkArt: `${BASE_URL}/static/r118/Po3C8HDMWJMWAgx59rlEOhwY.webp`,
      technologies: [
        {
          name: "Assembly",
          lightImg: `${BASE_URL}/static/r118/UU4MF7Cl0xgEteeUMU95nKzM.webp?v=30423a6d5a8c96ef`,
          darkImg: `${BASE_URL}/static/r118/oggd5AgXJ3z2Vcu0jQbvJx6O.webp?v=73871d7b584e005a`,
        },
        {
          name: "Flutter",
          lightImg: `${BASE_URL}/static/r118/ao3inZMzG2bQdXhuPDipE05U.webp?v=4a68232b955762cf`,
          darkImg: `${BASE_URL}/static/r118/LJVLdLyACga04cTHda5qXMbl.webp?v=ff1bad406492a277`,
        },
        {
          name: "React Native",
          lightImg: `${BASE_URL}/static/r118/l3sfIkg3xOPDU0ufXgXw0j8w.webp?v=288bb1ff7514a52b`,
          darkImg: `${BASE_URL}/static/r118/SJHhfznbLjHnhKDyg07zW546.webp?v=0340c33f615f6821`,
        },
        {
          name: "Xcode",
          lightImg: `${BASE_URL}/static/r118/G5EnAZPoMUQVBe21ewsfUeSF.webp?v=cd41f78eacf5f83b`,
          darkImg: `${BASE_URL}/static/r118/eV7Hoe062k1Mvoi0soSUxAZ1.webp?v=35b8f365aad185ee`,
        },
        {
          name: "Swift",
          lightImg: `${BASE_URL}/static/r118/TT1UcAflwZvZyJ9ZS9HALGZ0.webp?v=066270b8b3e28f2d`,
          darkImg: `${BASE_URL}/static/r118/Q27RrMD36evpukYXGGwOODpK.webp?v=43b30705a301de8f`,
        },
      ],
    },
    {
      id: "desktop",
      title: lang === "ar" ? "تطوير تطبيقات سطح المكتب" : "Desktop App Development",
      description:
        lang === "ar"
          ? "نطوّر تطبيقات سطح المكتب لتناسب سير العمل اليومي، من الأدوات الداخلية إلى الأنظمة التي تتعامل مع البيانات والعمليات ونقاط البيع. ونستخدم C++ عندما تتطلب المهمة تحكماً دقيقاً بالأداء، وC# لبناء الوظائف والواجهات المناسبة، وPython للأتمتة ومعالجة البيانات. ونستفيد من Dart عندما يناسب المشروع نهجاً متعدد المنصات، ومن Visual Studio لتنظيم التطوير والتصحيح، مع التركيز على وضوح الاستخدام واستقرار التطبيق وسهولة صيانته."
          : "We develop desktop software tailored to daily workflows, from internal tools to data-intensive POS and ERP systems using C#, C++, Python, and Visual Studio.",
      lightArt: `${BASE_URL}/static/r118/pMMtJwk0dukAlh5NjJB0Sk0L.webp`,
      darkArt: `${BASE_URL}/static/r118/IFeeQnYiNebOp1n4IDURmaDZ.webp`,
      technologies: [
        {
          name: "Visual Studio",
          lightImg: `${BASE_URL}/static/r118/ieUY7O1w36TbD8khvtw60lZa.webp?v=a384d9065d1de33d`,
          darkImg: `${BASE_URL}/static/r118/we7aihoGcHhddb0dew0cldfD.webp?v=da129ab6d4e54050`,
        },
        {
          name: "C++",
          lightImg: `${BASE_URL}/static/r118/KPqLZfReVoihtszbcqoWdVly.webp?v=98c444a3a9dfc644`,
          darkImg: `${BASE_URL}/static/r118/xXLYxSkfmqZ3uUv2Z2bqdkyW.webp?v=55b552a274e3eb66`,
        },
        {
          name: "C#",
          lightImg: `${BASE_URL}/static/r118/zb9ISKglAiVZ2VNBwXz0a7M9.webp?v=8f4b78ba6dcff7c8`,
          darkImg: `${BASE_URL}/static/r118/LkrTiuaDAnVYm1JR6uGyFQnD.webp?v=8a7db35cc3516fb5`,
        },
        {
          name: "Python",
          lightImg: `${BASE_URL}/static/r118/PZ5SpsD4w5sSGlZkTcVZZyYs.webp?v=30a149da5c9d4d1c`,
          darkImg: `${BASE_URL}/static/r118/y7Dj1hw0Td9q5Ghvi6E7zDgg.webp?v=96b103820f988aae`,
        },
        {
          name: "Dart",
          lightImg: `${BASE_URL}/static/r118/WIg03VVZfMp7s5x7QZOMxL4C.webp?v=b382cf123bfb036f`,
          darkImg: `${BASE_URL}/static/r118/qUMY7uFMiDy9g1DfLjzCnPmF.webp?v=ab7bbb3cadc94ed6`,
        },
      ],
    },
    {
      id: "website",
      title: lang === "ar" ? "تطوير المواقع الإلكترونية" : "Web Development",
      description:
        lang === "ar"
          ? "نطوّر مواقع وتطبيقات ويب تربط تجربة المستخدم بالعمليات التي يحتاجها مشروعك، ونختار بين .NET وPHP وNode.js وRuby بحسب طبيعة النظام والتكاملات المطلوبة وطريقة تشغيله وصيانته. ونستخدم IntelliJ لتنظيم العمل على الشيفرة وتتبع المشكلات وتحسين سير التطوير. ونهتم من البداية بوضوح الواجهات وتنظيم البيانات والأداء، حتى نقدّم لك منتجاً قابلاً للتوسع ويمكن تطويره وإضافة وظائف إليه دون تعقيد غير ضروري."
          : "We build scalable websites and web applications connecting user experience with core business operations using Node.js, .NET, PHP, and Ruby.",
      lightArt: `${BASE_URL}/static/r118/p8NcZI1VDIUhbwBsPcD7KYBA.webp`,
      darkArt: `${BASE_URL}/static/r118/VzC4vdiOF6drvgkPgiS6J4qw.webp`,
      technologies: [
        {
          name: "IntelliJ",
          lightImg: `${BASE_URL}/static/r118/HVckjUMBSJzO9TXfUqJ2B6Zh.webp?v=c8400759de7d6d6b`,
          darkImg: `${BASE_URL}/static/r118/eLSzcqJm5meZ4sTRRgDUCQBg.webp?v=c643228a7d38a01d`,
        },
        {
          name: ".NET",
          lightImg: `${BASE_URL}/static/r118/REc8QAMWGPsMiBy9TsKEnKVH.webp?v=f864f1c629be7ce3`,
          darkImg: `${BASE_URL}/static/r118/F5Xvo45eatCg2qqWpzzs1lTI.webp?v=fa69760075142d92`,
        },
        {
          name: "PHP",
          lightImg: `${BASE_URL}/static/r118/ju8uhkMIEFsF8Shi6BeDN5Fk.webp?v=eeab79db65fb5c13`,
          darkImg: `${BASE_URL}/static/r118/Q0CjwDONGJS5odYhaOcNvSjK.webp?v=64f04bcffbe8943e`,
        },
        {
          name: "NodeJS",
          lightImg: `${BASE_URL}/static/r118/xGuVziFFEWGzNlnuTxHXWKI4.webp?v=ed65414d8964917c`,
          darkImg: `${BASE_URL}/static/r118/MXVV2gWiOET9r0fQdq3vgIDV.webp?v=601922f54d3f2a11`,
        },
        {
          name: "Ruby",
          lightImg: `${BASE_URL}/static/r118/qI40n2LZGOTxxFQzkd7go6nL.webp?v=22b2a16de3f64fe4`,
          darkImg: `${BASE_URL}/static/r118/K8apSnhDJcf41FfXVKNEMEx7.webp?v=5325b2ac1abbfa05`,
        },
      ],
    },
  ];

  return (
    <section
      id="expertise"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative bg-transparent py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* رأس القسم */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
            {lang === "ar" ? (
              <>
                <span className="relative inline-block">
                  حلولنا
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
                البرمجية عبر المنصات
              </>
            ) : (
              <>
                Our Cross-Platform{" "}
                <span className="relative inline-block">
                  Solutions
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
                </span>
              </>
            )}
          </h2>

          <p className="mt-5 text-base sm:text-lg text-muted font-medium leading-relaxed max-w-2xl mx-auto">
            {lang === "ar"
              ? "نجمع في خدماتنا لتطوير تطبيقات الجوال والمواقع الإلكترونية والأنظمة المكتبية بين الخبرة والابتكار لتقديم حلول ذات أثر، تمنحك الكفاءة والاتساق وتختصر عليك الوقت والتكلفة."
              : "We combine engineering expertise and innovation across mobile, web, and desktop development to deliver impactful, scalable solutions."}
          </p>
        </div>

        {/* شبكة البطاقات (Platform Grid) */}
        <div className="platform-grid grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-6xl mx-auto">
          {platforms.map((platform) => (
            <article
              key={platform.id}
              className="platform-card group relative bg-surface border border-border hover:border-brand/40 rounded-[32px] sm:rounded-[40px] p-7 sm:p-10 flex flex-col items-center text-center shadow-[0_6px_25px_rgba(0,0,0,0.03)] dark:shadow-[0_6px_25px_rgba(0,0,0,0.25)] hover:shadow-[0_14px_40px_var(--brand-glow)] transition-all duration-300"
            >
              {/* رأس البطاقة: الصورة + العنوان */}
              <div className="platform-card-header flex flex-col items-center mb-4">
                <figure
                  className="platform-art relative w-36 h-36 sm:w-40 sm:h-40 mb-4 flex items-center justify-center select-none"
                  aria-hidden="true"
                >
                  <img
                    className="platform-art-image platform-art-image--light w-full h-full object-contain mix-blend-multiply dark:hidden transition-transform duration-500 group-hover:scale-105"
                    src={platform.lightArt}
                    alt=""
                    width={320}
                    height={320}
                    decoding="async"
                  />
                  <img
                    className="platform-art-image platform-art-image--dark hidden dark:block w-full h-full object-contain mix-blend-lighten transition-transform duration-500 group-hover:scale-105"
                    src={platform.darkArt}
                    alt=""
                    width={320}
                    height={320}
                    decoding="async"
                  />
                </figure>

                <h3 className="text-xl sm:text-2xl font-extrabold text-foreground group-hover:text-brand transition-colors duration-300">
                  {platform.title}
                </h3>
              </div>

              {/* الوصف التفصيلي */}
              <p className="platform-description text-sm sm:text-[15.5px] text-muted font-medium leading-loose mb-8 flex-grow">
                {platform.description}
              </p>

              {/* شريط أيقونات التقنيات السفلي داخل البطاقة */}
              <div
                className="tech-carousel w-full pt-6 border-t border-border/70"
                role="group"
                aria-roledescription="قائمة التقنيات"
              >
                <ul
                  dir="ltr"
                  className="technology-list flex items-start justify-center flex-wrap sm:flex-nowrap gap-4 sm:gap-5"
                >
                  {platform.technologies.map((tech) => (
                    <li
                      key={tech.name}
                      data-tech={tech.name}
                      className="flex flex-col items-center gap-2 min-w-[68px] group/tech"
                    >
                      <span
                        className="technology-art w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center transition-transform duration-300 group-hover/tech:-translate-y-1.5"
                        aria-hidden="true"
                      >
                        <img
                          className="technology-art-image technology-art-image--light w-full h-full object-contain mix-blend-multiply dark:hidden"
                          src={tech.lightImg}
                          alt=""
                          width={120}
                          height={120}
                          decoding="async"
                        />
                        <img
                          className="technology-art-image technology-art-image--dark hidden dark:block w-full h-full object-contain mix-blend-lighten"
                          src={tech.darkImg}
                          alt=""
                          width={120}
                          height={120}
                          decoding="async"
                        />
                      </span>
                      <span className="text-xs sm:text-[13px] font-english font-bold text-foreground/85">
                        {tech.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}