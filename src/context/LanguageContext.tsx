"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Language = "en" | "id";

export interface Translations {
  nav: {
    about: string;
    skills: string;
    services: string;
    projects: string;
    experience: string;
    contact: string;
    brandSuffix: string;
    viewGithub: string;
    langToggleAria: string;
    langToggleTitle: string;
  };
  hero: {
    availability: string;
    location: string;
    headline: string;
    greetingIntro: string;
    greetingRole: string;
    focus01: string;
    focus02: string;
    focus03: string;
    focusTag01: string;
    focusTag02: string;
    focusTag03: string;
    learnMore: string;
    copyEmail: string;
    copied: string;
  };
  about: {
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    downloadCv: string;
    downloadCvAria: string;
    proficienciesHeading: string;
    proficienciesSubheading: string;
    scrollLeftAria: string;
    scrollRightAria: string;
  };
  skills: {
    badge: string;
    heading: string;
    description: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearchAria: string;
    noResultsTitle: string;
    noResultsHint: string;
    resetFilter: string;
    inspectHint: string;
    hideDetail: string;
    modulesCount: string;
    showingPacks: string;
    prev: string;
    next: string;
  };
  services: {
    badge: string;
    heading: string;
    description: string;
    items: {
      id: string;
      title: string;
      description: string;
    }[];
  };
  projects: {
    badge: string;
    heading: string;
    description: string;
  };
  experience: {
    heading: string;
    subheading: string;
    items: {
      role: string;
      company: string;
      location: string;
      description: string;
      keyContributions: string[];
    }[];
  };
  contact: {
    badge: string;
    heading: string;
    subheading: string;
    connectLinkedin: string;
    connectInstagram: string;
    inspectGithub: string;
    footnote: string;
  };
  footer: {
    edgeBadge: string;
    craftedWith: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      about: "About",
      skills: "Capabilities",
      services: "Services",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      brandSuffix: "/ portfolio",
      viewGithub: "View GitHub",
      langToggleAria: "Switch language to Indonesian",
      langToggleTitle: "Switch to Indonesian (ID)",
    },
    hero: {
      availability: "Available for select Junior engineering roles & architectural consulting",
      location: "Riau Islands, Indonesia",
      headline: "Engineering resilient distributed backends and craft-driven Software applications.",
      greetingIntro: "Hi, I’m",
      greetingRole: "I am a Software Engineer with a passion for building high-quality products.",
      focus01: "Creating high-quality software solutions for business applications.",
      focus02: "Building multi-platform business software across desktop (C#), native mobile (Kotlin), and modern web (TypeScript/JavaScript).",
      focus03: "Currently learning clean architecture for maintainable web and mobile applications, as well as studying Python.",
      focusTag01: "01 // Focus",
      focusTag02: "02 // Focus",
      focusTag03: "03 // Focus",
      learnMore: "Learn More About Me",
      copyEmail: "Copy Email",
      copied: "Copied to clipboard",
    },
    about: {
      title: "About Me",
      subtitle: "Full-Stack Software Architecture & Systems Craftsmanship",
      paragraph1:
        "I am a software developer based in Batam, Indonesia, focused on building multi-platform applications across mobile, desktop, and web environments. My primary stack centers on Kotlin and Jetpack Compose for native and cross-platform mobile solutions, paired with C# and the .NET ecosystem for desktop tools and backend APIs. Whether building declarative interfaces or structuring modular business logic, I emphasize clean architecture, predictable data flow, and minimal external bloat.",
      paragraph2:
        "My technical discipline grew through intensive training for Indonesia's Vocational Skills Competition (LKS) in IT Software Solutions for Business, where speed, precision, and solid software architecture were critical. Through my work with Skynet Indonesia Madani and vocational projects, I have built customer subscription applications, technician field management tools, and real-time training monitoring software. I aim to turn practical requirements into reliable, maintainable code that serves real users.",
      downloadCv: "Download CV",
      downloadCvAria: "Download Curriculum Vitae (PDF)",
      proficienciesHeading: "Core Technical Proficiencies",
      proficienciesSubheading: "All engineering competencies ranked by current depth & production mastery",
      scrollLeftAria: "Scroll left through proficiencies",
      scrollRightAria: "Scroll right through proficiencies",
    },
    skills: {
      badge: "Development Starter Packs",
      heading: "Engineering Kits & Architecture Stacks",
      description:
        "Curated technology starter kits configured for real production systems. Select any technology icon to inspect runtime roles, type systems, and architectural decisions.",
      searchLabel: "Search starter packs & technologies",
      searchPlaceholder: "Type your favorite stack (e.g. Next.js, Mobile, Docker)...",
      clearSearchAria: "Clear search input",
      noResultsTitle: "No starter packs found matching",
      noResultsHint: 'Try searching for terms like "Next.js", "React Native", "Go", or "PostgreSQL".',
      resetFilter: "Reset filter",
      inspectHint: "Click any technology icon below to inspect architecture details",
      hideDetail: "Hide",
      modulesCount: "tech modules",
      showingPacks: "Showing pack",
      prev: "Previous",
      next: "Next",
    },
    services: {
      badge: "Services & Solutions",
      heading: "Services",
      description:
        "Comprehensive software development and architectural engineering services tailored for scalable, resilient, and multi-platform digital products.",
      items: [
        {
          id: "web-development",
          title: "Web Application Engineering",
          description:
            "High-performance modern web platforms engineered with Next.js, React, and TypeScript. Focused on streaming SSR, accessibility, and zero-jank responsiveness.",
        },
        {
          id: "mobile-development",
          title: "Mobile App Development",
          description:
            "Robust multi-platform and native mobile applications crafted with Kotlin and React Native, featuring offline caching, smooth 60fps animations, and native bridging.",
        },
        {
          id: "desktop-development",
          title: "Desktop Software Solutions",
          description:
            "Reliable cross-environment desktop business applications engineered with C# and the .NET ecosystem, designed for performance, local data integrity, and system ergonomics.",
        },
        {
          id: "backend-api",
          title: "Backend & ASP.NET Web API",
          description:
            "Scalable, type-safe RESTful and event-driven backend services powered by ASP.NET Web API in C# and PostgreSQL, structured around clean architecture principles.",
        },
        {
          id: "ui-engineering",
          title: "UI Systems & Design Systems",
          description:
            "Systematic design token implementations, accessible components compliant with WCAG standards, and crafted fluid interfaces with clean micro-interactions.",
        },
        {
          id: "architecture-consulting",
          title: "Systems & Clean Architecture",
          description:
            "Architectural audits, refactoring strategies, and clean code guidance to help development teams build scalable, testable, and maintainable software codebases.",
        },
      ],
    },
    projects: {
      badge: "Selected Work",
      heading: "Featured Projects",
      description:
        "Public repositories spanning cross-platform mobile, ASP.NET Core backends, full-stack MVC web apps, and collaborative game development.",
    },
    experience: {
      heading: "Engineering Track Record",
      subheading:
        "Hands-on software development track across cross-platform mobile, desktop systems, and competitive enterprise engineering.",
      items: [
        {
          role: "Mobile Software Engineer Intern",
          company: "Skynet Indonesia Madani & SMKN 1 Batam",
          location: "Riau Islands, Indonesia",
          description:
            "Engineering the cross-platform mobile client for NuSify to deliver company service features across Android and iOS.",
          keyContributions: [
            "Led technical execution for the mobile track, defining development priorities and core feature roadmaps.",
            "Engineered shared business logic and UI using Kotlin Multiplatform (KMP) and Jetpack Compose Multiplatform.",
            "Integrated networking and state layers using Ktor Client and Decompose for consistent cross-platform navigation.",
          ],
        },
        {
          role: "Mobile Software Engineer Intern",
          company: "Skynet Indonesia Madani",
          location: "Riau Islands, Indonesia",
          description:
            "Built MySkynet, a cross-platform self-service and field-operations app for ISP customers and technicians.",
          keyContributions: [
            "Implemented customer self-service modules including package status checking, in-app Wi-Fi speed diagnostics, and support ticket creation.",
            "Built technician workflows to receive dispatched tickets based on PIC assignments and update real-time fulfillment statuses.",
            "Integrated admin broadcast alerts and ticket escalation pipelines with backend REST services.",
          ],
        },
        {
          role: "Desktop Software Engineer Intern",
          company: "SMKN 1 Batam & Skynet Indonesia Madani",
          location: "Riau Islands, Indonesia",
          description:
            "Developed an automated proctoring desktop application to monitor remote LKS vocational training sessions from home.",
          keyContributions: [
            "Implemented client-side background monitoring routines to track webcam presence, keystroke activity, and active browser sessions.",
            "Integrated automated violation detection with a progressive 2-strike warning and study penalty system.",
            "Consumed backend REST APIs to stream student status telemetry and incident reports to instructor dashboards.",
          ],
        },
        {
          role: "LKS Competitor (IT Software Solutions for Business)",
          company: "Vocational High School 1 Batam (SMKN 1)",
          location: "Riau Islands & National, Indonesia",
          description:
            "Competed in the Vocational Skills Competition (LKS), winning 1st place in Riau Islands Province and reaching Top 7 as a National Finalist.",
          keyContributions: [
            "Awarded 1st Place (Champion) at LKS Provincial Level (Riau Islands) and competed as a Top 7 National Finalist in IT Software Solutions for Business.",
            "Engineered multi-tier enterprise solutions combining C# / .NET desktop software, ASP.NET Core REST APIs, and native Android clients under strict time constraints.",
            "Built offline-capable native Android applications without third-party dependencies using vanilla Android SDK, native HTTP handling, and SQLite.",
          ],
        },
        {
          role: "Software Developer Trainee (LKS Intensive Program)",
          company: "SMKN 1 Batam",
          location: "Riau Islands, Indonesia",
          description:
            "Completed a two-year intensive software engineering training program preparing for regional and national vocational competitions.",
          keyContributions: [
            "Trained across full-stack and multi-platform development using C#, ASP.NET Core, Kotlin, and Jetpack Compose.",
            "Designed relational schemas and complex query workflows using Microsoft SQL Server and SSMS.",
            "Studied microservices architecture patterns and clean code practices through mentored courses, applying principles to mock competition test projects.",
          ],
        },
      ],
    },
    contact: {
      badge: "Direct Outreach",
      heading: "Let’s build something extraordinary.",
      subheading: "When you need to hire software developers, I am available.",
      connectLinkedin: "Connect on LinkedIn",
      connectInstagram: "Connect on Instagram",
      inspectGithub: "Inspect GitHub",
      footnote: "Typically responding within 24 hours. No recruiter spam, please.",
    },
    footer: {
      edgeBadge: "Static Build • Hosted at Edge • Zero Tracking",
      craftedWith: "Hand-crafted with Next.js & Tailwind CSS.",
    },
  },
  id: {
    nav: {
      about: "Tentang",
      skills: "Kapabilitas",
      services: "Layanan",
      projects: "Proyek",
      experience: "Pengalaman",
      contact: "Kontak",
      brandSuffix: "/ portofolio",
      viewGithub: "Lihat GitHub",
      langToggleAria: "Ganti bahasa ke Bahasa Inggris",
      langToggleTitle: "Ganti ke Bahasa Inggris (EN)",
    },
    hero: {
      availability: "Tersedia untuk peran Junior Engineering & konsultasi arsitektur sistem",
      location: "Kepulauan Riau, Indonesia",
      headline: "Mengembangkan backend terdistribusi yang tangguh dan aplikasi software berstandar tinggi.",
      greetingIntro: "Halo, saya",
      greetingRole: "Saya seorang Software Engineer dengan dedikasi tinggi membangun produk software berkualitas.",
      focus01: "Menciptakan solusi software berkualitas tinggi untuk aplikasi bisnis.",
      focus02: "Membangun software bisnis multi-platform di desktop (C#), mobile native (Kotlin), dan web modern (TypeScript/JavaScript).",
      focus03: "Sedang mendalami clean architecture untuk aplikasi web dan mobile yang mudah dirawat, serta mempelajari Python.",
      focusTag01: "01 // Fokus",
      focusTag02: "02 // Fokus",
      focusTag03: "03 // Fokus",
      learnMore: "Pelajari Lebih Lanjut",
      copyEmail: "Salin Email",
      copied: "Tersalin ke papan klip",
    },
    about: {
      title: "Tentang Saya",
      subtitle: "Arsitektur Software Full-Stack & Keahlian Rekayasa Sistem",
      paragraph1:
        "Saya adalah software developer berbasis di Batam, Indonesia, yang berfokus membangun aplikasi multi-platform di lingkungan mobile, desktop, dan web. Keahlian utama saya berpusat pada Kotlin dan Jetpack Compose untuk solusi mobile native maupun cross-platform, dipadukan dengan C# dan ekosistem .NET untuk software desktop dan backend API. Dalam merancang antarmuka deklaratif maupun menstrukturkan logika bisnis modular, saya mengutamakan clean architecture, aliran data yang terprediksi, dan efisiensi kode tanpa dependensi berlebih.",
      paragraph2:
        "Disiplin teknis saya terasah lewat pelatihan intensif Lomba Kompetensi Siswa (LKS) tingkat Nasional bidang IT Software Solutions for Business, di mana kecepatan, presisi, dan arsitektur software yang kokoh menjadi kunci utama. Melalui pengalaman di Skynet Indonesia Madani dan proyek vokasi, saya telah membangun aplikasi langganan pelanggan, sistem manajemen teknisi lapangan, dan software pemantauan pelatihan real-time. Saya berkomitmen mengubah kebutuhan praktis menjadi kode yang andal, mudah dirawat, dan berdampak nyata bagi pengguna.",
      downloadCv: "Unduh CV",
      downloadCvAria: "Unduh Curriculum Vitae (PDF)",
      proficienciesHeading: "Keahlian Teknis Utama",
      proficienciesSubheading: "Seluruh kompetensi rekayasa perangkat lunak berdasarkan kedalaman pemahaman & penerapan produksi",
      scrollLeftAria: "Geser ke kiri pada daftar keahlian",
      scrollRightAria: "Geser ke kanan pada daftar keahlian",
    },
    skills: {
      badge: "Paket Fondasi Pengembangan",
      heading: "Fondasi Rekayasa & Tumpukan Arsitektur",
      description:
        "Paket fondasi teknologi pilihan yang dikonfigurasi untuk sistem produksi nyata. Pilih ikon teknologi mana pun untuk memeriksa peran runtime, sistem tipe data, dan keputusan arsitektur.",
      searchLabel: "Cari paket fondasi & teknologi",
      searchPlaceholder: "Ketik teknologi pilihan Anda (mis. Next.js, Mobile, Docker)...",
      clearSearchAria: "Hapus pencarian",
      noResultsTitle: "Tidak ada paket yang sesuai dengan",
      noResultsHint: 'Coba cari istilah seperti "Next.js", "React Native", "Go", atau "PostgreSQL".',
      resetFilter: "Atur Ulang Filter",
      inspectHint: "Klik ikon teknologi di bawah untuk melihat rincian arsitektur",
      hideDetail: "Tutup",
      modulesCount: "modul teknologi",
      showingPacks: "Menampilkan paket",
      prev: "Sebelumnya",
      next: "Berikutnya",
    },
    services: {
      badge: "Layanan & Solusi",
      heading: "Layanan Rekayasa Software",
      description:
        "Layanan komprehensif pengembangan software dan rekayasa arsitektur sistem yang dirancang untuk produk digital multi-platform yang skalabel dan andal.",
      items: [
        {
          id: "web-development",
          title: "Rekayasa Aplikasi Web",
          description:
            "Platform web modern berkinerja tinggi yang dibangun dengan Next.js, React, dan TypeScript. Berfokus pada streaming SSR, aksesibilitas, dan responsivitas tanpa hambatan.",
        },
        {
          id: "mobile-development",
          title: "Pengembangan Aplikasi Mobile",
          description:
            "Aplikasi mobile native dan multi-platform yang kokoh dengan Kotlin dan React Native, dilengkapi caching offline, animasi halus 60fps, dan integrasi native.",
        },
        {
          id: "desktop-development",
          title: "Solusi Software Desktop",
          description:
            "Aplikasi bisnis desktop lintas sistem operasi yang andal menggunakan C# dan ekosistem .NET, dirancang untuk performa, integritas data lokal, dan ergonomi sistem.",
        },
        {
          id: "backend-api",
          title: "Backend & ASP.NET Web API",
          description:
            "Layanan backend RESTful dan event-driven yang skalabel serta type-safe menggunakan ASP.NET Web API (C#) dan PostgreSQL, terstruktur dengan prinsip clean architecture.",
        },
        {
          id: "ui-engineering",
          title: "Sistem UI & Design Systems",
          description:
            "Implementasi design token sistematis, komponen ramah aksesibilitas sesuai standar WCAG, serta antarmuka dinamis dengan mikro-interaksi yang rapi.",
        },
        {
          id: "architecture-consulting",
          title: "Arsitektur Sistem & Clean Code",
          description:
            "Audit arsitektur software, strategi refaktorisasi, dan panduan clean code untuk membantu tim membangun kode yang skalabel, mudah diuji, dan terawat.",
        },
      ],
    },
    projects: {
      badge: "Karya Pilihan",
      heading: "Proyek Unggulan",
      description:
        "Repositori publik mencakup mobile lintas platform, backend ASP.NET Core, aplikasi web MVC full-stack, dan pengembangan game tim.",
    },
    experience: {
      heading: "Rekam Jejak Rekayasa",
      subheading:
        "Perjalanan langsung pengembangan software di bidang mobile multi-platform, sistem desktop, dan kompetisi rekayasa enterprise.",
      items: [
        {
          role: "Mobile Software Engineer Intern",
          company: "Skynet Indonesia Madani & SMKN 1 Batam",
          location: "Kepulauan Riau, Indonesia",
          description:
            "Mengembangkan aplikasi mobile client multi-platform untuk NuSify guna menghadirkan layanan perusahaan di Android dan iOS.",
          keyContributions: [
            "Memimpin eksekusi teknis pada divisi mobile, menentukan prioritas pengembangan dan peta fitur utama.",
            "Membangun logika bisnis dan antarmuka bersama menggunakan Kotlin Multiplatform (KMP) dan Jetpack Compose Multiplatform.",
            "Mengintegrasikan lapisan jaringan dan status menggunakan Ktor Client dan Decompose untuk navigasi lintas platform yang konsisten.",
          ],
        },
        {
          role: "Mobile Software Engineer Intern",
          company: "Skynet Indonesia Madani",
          location: "Kepulauan Riau, Indonesia",
          description:
            "Membangun MySkynet, aplikasi self-service dan operasional lapangan lintas platform untuk pelanggan ISP dan teknisi.",
          keyContributions: [
            "Mengimplementasikan modul mandiri pelanggan termasuk pengecekan paket, diagnostik kecepatan Wi-Fi di aplikasi, dan pembuatan tiket bantuan.",
            "Membangun alur kerja teknisi untuk menerima tiket tugas sesuai PIC dan memperbarui status penanganan secara real-time.",
            "Mengintegrasikan siaran pemberitahuan admin dan eskalasi penanganan dengan backend REST API.",
          ],
        },
        {
          role: "Desktop Software Engineer Intern",
          company: "SMKN 1 Batam & Skynet Indonesia Madani",
          location: "Kepulauan Riau, Indonesia",
          description:
            "Mengembangkan aplikasi desktop pengawas otomatis untuk memantau sesi pelatihan vokasi LKS jarak jauh dari rumah.",
          keyContributions: [
            "Mengembangkan rutin pemantauan latar belakang di sisi klien untuk mendeteksi keberadaan webcam, aktivitas pengetikan, dan sesi browser aktif.",
            "Mengintegrasikan deteksi pelanggaran otomatis dengan sistem peringatan bertahap 2 kali teguran dan penalti belajar.",
            "Menghubungkan backend REST API untuk mengirim telemetri status siswa dan laporan pelanggaran ke dashboard instruktur.",
          ],
        },
        {
          role: "Peserta LKS (IT Software Solutions for Business)",
          company: "SMKN 1 Batam",
          location: "Kepulauan Riau & Nasional, Indonesia",
          description:
            "Berkompetisi pada Lomba Kompetensi Siswa (LKS), meraih Juara 1 tingkat Provinsi Kepulauan Riau dan lolos Top 7 Finalis Nasional.",
          keyContributions: [
            "Meraih Juara 1 (Medali Emas) LKS Tingkat Provinsi Kepulauan Riau dan melaju sebagai Top 7 Finalis Nasional bidang IT Software Solutions for Business.",
            "Merekayasa solusi enterprise multi-tier menggabungkan software desktop C# / .NET, REST API ASP.NET Core, dan aplikasi Android native dalam batasan waktu ketat.",
            "Membangun aplikasi Android native berkemampuan offline tanpa library pihak ketiga menggunakan vanilla Android SDK, native HTTP, dan SQLite.",
          ],
        },
        {
          role: "Trainee Software Developer (Program Intensif LKS)",
          company: "SMKN 1 Batam",
          location: "Kepulauan Riau, Indonesia",
          description:
            "Menyelesaikan program pelatihan intensif rekayasa perangkat lunak selama dua tahun untuk persiapan kompetisi vokasi regional dan nasional.",
          keyContributions: [
            "Berlatih pengembangan full-stack dan multi-platform dengan C#, ASP.NET Core, Kotlin, dan Jetpack Compose.",
            "Merancang skema relasional dan alur kueri data kompleks menggunakan Microsoft SQL Server dan SSMS.",
            "Mempelajari pola arsitektur mikroservis dan praktik clean code dengan bimbingan mentor melalui implementasi proyek uji kompetisi.",
          ],
        },
      ],
    },
    contact: {
      badge: "Kontak Langsung",
      heading: "Mari bangun sesuatu yang luar biasa bersama.",
      subheading: "Ketika Anda membutuhkan software developer profesional, saya siap membantu.",
      connectLinkedin: "Terhubung di LinkedIn",
      connectInstagram: "Terhubung di Instagram",
      inspectGithub: "Kunjungi GitHub",
      footnote: "Biasanya merespons dalam waktu 24 jam. Terbuka untuk diskusi proyek dan kolaborasi.",
    },
    footer: {
      edgeBadge: "Build Statis • Dihosting di Edge • Tanpa Pelacak",
      craftedWith: "Dirancang dengan Next.js & Tailwind CSS.",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "portfolio_language_preference";
const LANGUAGE_CHANGE_EVENT = "portfolio-language-change";

function subscribeToLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, callback);
  };
}

function getClientLanguageSnapshot(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "id") {
      return stored;
    }
    const browserLang = navigator.language?.toLowerCase() || "";
    if (browserLang.startsWith("id")) {
      return "id";
    }
  } catch {
    // Fallback gracefully if localStorage is unavailable
  }
  return "en";
}

function getServerLanguageSnapshot(): Language {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getClientLanguageSnapshot,
    getServerLanguageSnapshot
  );

  const setLanguage = (lang: Language) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore write errors
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "id" : "en");
  };

  // Sync document language attribute on state changes
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    toggleLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
