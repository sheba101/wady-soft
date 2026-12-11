"use client";

import React from "react";

interface ClientItem {
  id: string;
  name: string;
  sectorAr: string;
  sectorEn: string;
  url: string;
  logo: React.ReactNode;
}

interface ClientsSectionProps {
  lang?: "ar" | "en";
}

export default function ClientsSection({ lang = "ar" }: ClientsSectionProps) {
  const clients: ClientItem[] = [
    {
      id: "extra",
      name: "Extra - إكسترا",
      sectorAr: "الإلكترونيات والأجهزة المنزلية",
      sectorEn: "Electronics & Home Appliances",
      url: "https://www.extra.com",
      logo: (
        <svg
          width="180"
          height="66"
          viewBox="0 0 180 66"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
          aria-hidden="true"
          className="w-44 h-16"
        >
          <path
            fill="var(--foreground)"
            d="M119.836,37.846h-4.761l0.085,3.06l3.91-0.085c1.529,0,2.55-0.086,2.55,1.275v0.254c-4.675,0.085-8.159,1.36-8.159,4.76c0,2.721,2.295,4.081,6.459,4.081c2.466,0,4.591-0.341,5.78-1.021v-7.82C125.53,38.78,123.065,37.846,119.836,37.846L119.836,37.846z M121.535,47.96c-0.51,0.17-1.02,0.256-1.529,0.256c-1.615,0-2.636-0.341-2.636-1.275c0-2.125,1.615-1.87,4.165-2.04V47.96z M105.045,38.525L105.045,38.525c1.53-0.68,4.336-0.851,7.99-0.766v3.146c-1.19-0.085-3.061-0.085-3.654,0.17v9.859h-4.336V38.525z M100.625,35.04v2.806h2.975v3.06h-2.975v5.865c0,1.02,0.425,1.529,1.36,1.529c0.34,0,0.596,0,0.851-0.084v2.634c-0.681,0.255-1.361,0.341-2.125,0.341c-3.061,0-4.505-1.785-4.505-3.825V35.04H100.625z M79.545,45.75h-8.67c-0.17,2.04,1.53,2.21,3.145,2.21h4.166l0.084,3.061h-4.505c-4.59,0-7.479-1.615-7.479-6.63c0-4.081,2.635-6.8,6.8-6.8C78.44,37.591,79.545,40.479,79.545,45.75z M70.79,42.604h4.76c0-1.699-0.51-2.38-2.38-2.38S70.79,41.415,70.79,42.604z M113.545,15.32h4.25v17.51h-4.25V15.32z M54.3,15.32h4.165v17.51H54.3V15.32z M111.506,27.56L111.506,27.56c0,3.145-2.04,5.27-5.695,5.27H65.69c-0.596,3.229-3.146,5.1-6.12,5.27v-2.55c1.444-0.425,2.04-1.359,2.04-3.995v-9.69h4.25v7.396h3.145v-7.396h4.335v7.396h4.59v-7.396h4.25v7.396H84.9v-7.396h4.335v7.396h2.721v-7.396h4.334v7.396h9.01c1.275,0,1.786-0.765,1.786-1.7V26.2c0-0.935-0.511-1.7-1.786-1.7h-2.039l2.125-3.06c0.084,0,0.255,0,0.339,0c3.656,0,5.695,1.955,5.695,5.1v1.02H111.506z M68.835,19.655c-1.104,0-1.955-0.935-2.04-2.04c0.085-1.104,0.936-1.955,2.04-2.04c1.105,0.085,1.955,0.935,2.04,2.04C70.79,18.805,69.94,19.655,68.835,19.655z M73.255,19.655L73.255,19.655c-1.104-0.084-1.955-0.935-2.04-2.04c0.085-1.104,0.936-1.955,2.04-1.955c1.105,0,1.955,0.85,2.04,1.955C75.21,18.805,74.36,19.655,73.255,19.655z"
          />
          <path
            fill="var(--brand)"
            d="M74.615,57.479l9.604-13.43l-4.335-6.29h5.271l1.785,2.55l3.995-5.439h4.93l-6.545,9.01l5.271,6.97h-5.44l-2.465-3.314l-6.971,9.944H74.615z M109.466,8.52h5.015L103.345,24.5h-5.1L109.466,8.52z"
          />
        </svg>
      ),
    },
    {
      id: "alameen",
      name: "الأمين - Alameen",
      sectorAr: "أنظمة المحاسبة وإدارة الموارد المؤسسية (ERP)",
      sectorEn: "Accounting & ERP Software Solutions",
      url: "https://alameensoft.com/",
      logo: (
        <svg
          width="180"
          height="66"
          viewBox="0 0 180 66"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
          aria-hidden="true"
          className="w-44 h-16"
        >
          <rect x="65" y="6" width="50" height="42" rx="4" fill="var(--brand)" />
          <text
            x="90"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-sans font-extrabold text-[20px]"
          >
            الأمين
          </text>
          <text
            x="90"
            y="59"
            textAnchor="middle"
            fill="var(--foreground)"
            className="font-english font-black text-[12.5px] tracking-[0.14em]"
          >
            ALAMEEN
          </text>
        </svg>
      ),
    },
    {
      id: "novelsoft",
      name: "نوفل سوفت - NovelSoft",
      sectorAr: "تطوير الأنظمة والحلول البرمجية المتكاملة",
      sectorEn: "Integrated Software Systems & Solutions",
      url: "https://novelsoft.com.co/",
      logo: (
        <svg
          width="180"
          height="66"
          viewBox="0 0 180 66"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
          aria-hidden="true"
          className="w-44 h-16"
        >
          <g transform="translate(77, 4)">
            <path
              d="M3 31V6L23 23V29L8 16.5V34.5L3 31Z"
              fill="var(--brand)"
            />
            <path
              d="M23 11L28 14.5V39.5L8 22.5V16.5L23 29V11Z"
              fill="var(--foreground)"
            />
          </g>
          <text
            x="90"
            y="53"
            textAnchor="middle"
            fill="var(--foreground)"
            className="font-english font-extrabold text-[15px] tracking-tight"
          >
            Novel<tspan fill="var(--brand)">Soft</tspan>
          </text>
          <text
            x="90"
            y="62"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            className="font-english font-semibold text-[6.5px] tracking-[0.16em]"
          >
            SOFTWARE SOLUTIONS
          </text>
        </svg>
      ),
    },
    {
      id: "getmsg",
      name: "قت مسج - GET MSG",
      sectorAr: "بوابة إشعارات واتساب والربط السحابي",
      sectorEn: "WhatsApp Notification & Cloud Gateway",
      url: "https://get-msg.com/",
      logo: (
        <svg
          width="180"
          height="66"
          viewBox="0 0 180 66"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
          aria-hidden="true"
          className="w-44 h-16"
        >
          <g transform="translate(75, 4)">
            <path
              d="M23 1C27 1 30 4 30 8M23 -2C29 -2 33 2 33 8"
              stroke="var(--brand)"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
            <rect x="2" y="4" width="24" height="23" rx="6" fill="var(--brand)" />
            <path d="M6 27L3 32V25" fill="var(--brand)" />
            <path
              d="M7 15.5L20 10L16 22L13.5 17.5L7 15.5Z"
              fill="#FFFFFF"
            />
            <path
              d="M13.5 17.5L20 10L16 22L13.5 17.5Z"
              fill="var(--foreground)"
              opacity="0.35"
            />
          </g>

          <text
            x="90"
            y="47"
            textAnchor="middle"
            fill="var(--foreground)"
            className="font-english font-extrabold text-[11.5px] tracking-[0.08em]"
          >
            GET <tspan fill="var(--brand)">MSG</tspan>
          </text>

          <line
            x1="54"
            y1="50.5"
            x2="126"
            y2="50.5"
            stroke="var(--foreground)"
            strokeWidth="1.2"
          />

          <text
            x="90"
            y="61"
            textAnchor="middle"
            fill="var(--foreground)"
            className="font-sans font-bold text-[10.5px]"
          >
            قــت مـســج
          </text>
        </svg>
      ),
    },
    {
      id: "coast-guard-mukalla",
      name: "خفر السواحل - قطاع حضرموت",
      sectorAr: "الأمن البحري وحماية السواحل - المكلا",
      sectorEn: "Coast Guard - Hadhramaut Sector (Al-Mukalla)",
      url: "https://www.facebook.com/profile.php?id=100063899226789&locale=nl_BE#",
      logo: (
        <svg
  
          width="180"
          height="66"
          viewBox="0 0 180 66"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
          aria-hidden="true"
          className="w-44 h-16"
        >
          <g transform="translate(10, 4)">
            <path
              d="M23 51C10 45 6 31 8 16"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M29 51C42 45 46 31 44 16"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <g fill="var(--brand)">
              <ellipse cx="6" cy="38" rx="2.5" ry="5.5" transform="rotate(-40 6 38)" />
              <ellipse cx="4.5" cy="28" rx="2.5" ry="5.5" transform="rotate(-30 4.5 28)" />
              <ellipse cx="8" cy="18" rx="2.5" ry="5" transform="rotate(-20 8 18)" />
              <ellipse cx="13" cy="10" rx="2" ry="4" transform="rotate(-10 13 10)" />
              <ellipse cx="46" cy="38" rx="2.5" ry="5.5" transform="rotate(40 46 38)" />
              <ellipse cx="47.5" cy="28" rx="2.5" ry="5.5" transform="rotate(30 47.5 28)" />
              <ellipse cx="44" cy="18" rx="2.5" ry="5" transform="rotate(20 44 18)" />
              <ellipse cx="39" cy="10" rx="2" ry="4" transform="rotate(10 39 10)" />
            </g>

            <circle
              cx="26"
              cy="8"
              r="3.5"
              fill="none"
              stroke="var(--foreground)"
              strokeWidth="1.8"
            />
            <path
              d="M26 11.5V41M16 18H36"
              fill="none"
              stroke="var(--foreground)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M12 32C12 40 17 46 26 46C35 46 40 40 40 32"
              fill="none"
              stroke="var(--foreground)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            <path d="M22 8.5 C22 4, 30 4, 30 8.5" fill="none" stroke="var(--brand)" strokeWidth="1" />

            <circle cx="26" cy="26" r="6.5" fill="var(--surface)" stroke="var(--brand)" strokeWidth="1.5" />
            <path d="M26 16.5V35.5M16.5 26H35.5" stroke="var(--brand)" strokeWidth="0.8" />
            <circle cx="26" cy="26" r="2.5" fill="var(--foreground)" />

            <path
              d="M10 49 L 16 47 Q 26 43 36 47 L 42 49 L 36 53 Q 26 50 16 53 Z"
              fill="var(--brand)"
            />
          </g>

          <g textAnchor="middle" fontFamily="sans-serif">
            <text
              x="119"
              y="26"
              fill="var(--foreground)"
              fontSize="17.5"
              fontWeight="900"
            >
              خفر السواحل
            </text>

            <text
              x="119"
              y="40"
              fill="var(--brand)"
              fontSize="11"
              fontWeight="850"
            >
              قطاع حضرموت
            </text>

            <line
              x1="84"
              y1="46"
              x2="154"
              y2="46"
              stroke="var(--brand)"
              strokeWidth="1"
              opacity="0.8"
            />

            <text
              x="119"
              y="56"
              fill="var(--muted-foreground)"
              fontSize="8.5"
              fontWeight="700"
            >
              المكلا - الجمهورية اليمنية
            </text>
          </g>
        </svg>
      ),
    },
    {
      id: "johart-alarab",
      name: "جوهرة العرب - Johart Alarab",
      sectorAr: "متجر إلكتروني للمنتجات الطبيعية",
      sectorEn: "E-Commerce & Natural Products",
      url: "https://www.johart-alarab.com/",
      logo: (
        <svg
          width="180"
          height="66"
          viewBox="0 0 180 66"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
          aria-hidden="true"
          className="w-44 h-16"
        >
          {/* الأيقونة موحدة الهوية بألوان الموقع (var(--brand) و var(--foreground)) */}
          <g transform="translate(6, 4)">
            {/* القاعدة الدائرية السفلية بلون البراند */}
            <path
              d="M 10,24 C 10,40 18,48 29,48 C 40,48 48,40 48,24"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* المقابض الجانبية */}
            <path
              d="M 6,24 C 3,24 2,21 4,19"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 52,24 C 55,24 56,21 54,19"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* الغطاء العلوي بلون النص الأساسي */}
            <path
              d="M 18,11 L 40,11 C 40,11 39,7 29,7 C 19,7 18,11 18,11 Z"
              fill="var(--foreground)"
            />
            <rect x="27.5" y="4" width="3" height="3" rx="1.5" fill="var(--foreground)" />

            {/* الألماسة بلون النص الأساسي */}
            <polygon
              points="15,13 43,13 48,21 29,50 10,21"
              fill="var(--foreground)"
            />

            {/* الخطوط الداخلية للألماسة بلون البراند ولون السطح */}
            <polygon
              points="20,13 38,13 41,21 29,45 17,21"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="1.3"
            />
            <line x1="29" y1="13" x2="29" y2="50" stroke="var(--surface)" strokeWidth="1.1" opacity="0.6" />
            <line x1="15" y1="13" x2="17" y2="21" stroke="var(--surface)" strokeWidth="0.9" opacity="0.6" />
            <line x1="43" y1="13" x2="41" y2="21" stroke="var(--surface)" strokeWidth="0.9" opacity="0.6" />
            <line x1="20" y1="13" x2="29" y2="21" stroke="var(--surface)" strokeWidth="0.9" opacity="0.6" />
            <line x1="38" y1="13" x2="29" y2="21" stroke="var(--surface)" strokeWidth="0.9" opacity="0.6" />
            <line x1="17" y1="21" x2="29" y2="21" stroke="var(--surface)" strokeWidth="0.9" opacity="0.6" />
            <line x1="41" y1="21" x2="29" y2="21" stroke="var(--surface)" strokeWidth="0.9" opacity="0.6" />
          </g>

          {/* نصوص الشعار موحدة مع خفر السواحل وبقية البطاقات */}
          <g textAnchor="middle" fontFamily="sans-serif">
            <text
              x="118"
              y="27"
              fill="var(--foreground)"
              fontSize="17.5"
              fontWeight="900"
            >
              جوهرة العرب
            </text>

            <text
              x="118"
              y="42"
              fill="var(--brand)"
              fontSize="10"
              fontWeight="800"
              letterSpacing="0.8"
              fontFamily="Arial, sans-serif"
            >
              JOHART ALARAB
            </text>

            <line
              x1="82"
              y1="48"
              x2="154"
              y2="48"
              stroke="var(--brand)"
              strokeWidth="1"
              opacity="0.8"
            />

            <text
              x="118"
              y="57"
              fill="var(--muted-foreground)"
              fontSize="8.5"
              fontWeight="700"
            >
              للمنتجات الطبيعية والعسل
            </text>
          </g>
        </svg>
      ),
    },
  ];

  return (
    <section
      id="clients"
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-labelledby="clients-title"
      className="relative bg-transparent py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* رأس القسم */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <h2
            id="clients-title"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight"
          >
            {lang === "ar" ? (
              <>
                <span className="relative inline-block">
                  عملاؤنا
                  <svg
                    viewBox="0 0 150 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute -bottom-2 inset-x-0 w-full h-2.5 text-brand pointer-events-none"
                  >
                    <path
                      d="M3 11C40 5.5 95 3.5 147 7"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                من قطاعات متنوعة
              </>
            ) : (
              <>
                Our{" "}
                <span className="relative inline-block">
                  Clients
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
                Across Sectors
              </>
            )}
          </h2>

          <p className="mt-5 text-base sm:text-lg text-muted font-medium leading-relaxed max-w-2xl mx-auto">
            {lang === "ar"
              ? "نلتزم في وادي سوفت بتقديم حلول برمجية شاملة من البداية إلى النهاية، مصممة لتعزيز قدرة عملائنا وشركائنا على التكيف والنمو في عالم رقمي دائم التطور."
              : "At WadiSoft, we deliver end-to-end software solutions designed to empower our clients and partners to adapt and grow in an evolving digital world."}
          </p>
        </div>

        {/* شبكة بطاقات العملاء - ريسبونسف على العرض الكامل (1 في الجوال، 2 في التابلت، 3 في الشاشات الكبيرة) */}
        <div className="max-w-5xl mx-auto">
          <ul className="client-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {clients.map((client) => (
              <li key={client.id}>
                <a
                  href={client.url}
                  target={client.url.startsWith("http") ? "_blank" : undefined}
                  rel={client.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={client.name}
                  title={`${client.name} — ${
                    lang === "ar" ? client.sectorAr : client.sectorEn
                  }`}
                  className="client-card group h-24 sm:h-28 rounded-[22px] sm:rounded-[26px] bg-surface border border-border hover:border-brand/40 px-4 flex flex-col items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.025)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_10px_30px_var(--brand-glow)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    {client.logo}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}