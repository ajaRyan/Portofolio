"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Language = "en" | "id";

export interface Translations {
  nav: {
    home: string;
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
    displayLine1: string;
    displayLine2: string;
    letsTalk: string;
    scrollDown: string;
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
  statement: {
    text: string;
  };
  about: {
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    proficienciesHeading: string;
    proficienciesSubheading: string;
    learningHeading: string;
    learningSubheading: string;
    learningStatusLabel: string;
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
      home: "Home",
      about: "About",
      skills: "Capabilities",
      services: "Expertise",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      brandSuffix: "/ portfolio",
      viewGithub: "View GitHub",
      langToggleAria: "Switch language to Indonesian",
      langToggleTitle: "Switch to Indonesian (ID)",
    },
    hero: {
      availability: "Available for Junior Software Developer roles & project collaborations",
      location: "Batam, Indonesia",
      displayLine1: "Software&",
      displayLine2: "Systems",
      letsTalk: "Let’s Talk",
      scrollDown: "SCROLL DOWN",
      headline: "Engineering resilient distributed backends and craft-driven software applications.",
      greetingIntro: "Hello, I’m",
      greetingRole: "a software developer based in Batam, building .NET backends, Kotlin Multiplatform mobile apps, and modern web interfaces.",
      focus01: "Creating practical software solutions for business applications.",
      focus02: "Building multi-platform software across .NET / C# backends, Kotlin Multiplatform mobile apps, and React web interfaces.",
      focus03: "Currently learning PHP, Laravel, and Go alongside clean architecture for maintainable web and mobile apps.",
      focusTag01: "01 // Focus",
      focusTag02: "02 // Focus",
      focusTag03: "03 // Focus",
      learnMore: "View Projects",
      copyEmail: "Copy Email",
      copied: "Copied",
    },
    statement: {
      text: "Multi-platform engineering for practical business systems",
    },
    about: {
      title: "About Me",
      subtitle: "Full-Stack Software Architecture & Systems Craftsmanship",
      paragraph1:
        "I am a software developer based in Batam, Indonesia, focused on building multi-platform applications across mobile, desktop, and web environments. My primary stack centers on Kotlin and Jetpack Compose for native and cross-platform mobile solutions, paired with C# and the .NET ecosystem for desktop tools and backend APIs. Whether building declarative interfaces or structuring modular business logic, I emphasize clean architecture, predictable data flow, and minimal external bloat.",
      paragraph2:
        "My technical discipline grew through intensive training for Indonesia's Vocational Skills Competition (LKS) in IT Software Solutions for Business, where speed, precision, and solid software architecture were critical. Through my work with Skynet Indonesia Madani and vocational projects, I have built customer subscription applications, technician field management tools, and real-time training monitoring software. I aim to turn practical requirements into reliable, maintainable code that serves real users.",
      proficienciesHeading: "Core Technical Proficiencies",
      proficienciesSubheading: "All engineering competencies ranked by current depth & production mastery",
      learningHeading: "Currently Learning",
      learningSubheading: "Technologies I am actively studying and practicing beyond my core stack",
      learningStatusLabel: "Learning",
      scrollLeftAria: "Scroll left through proficiencies",
      scrollRightAria: "Scroll right through proficiencies",
    },
    skills: {
      badge: "Development Starter Packs",
      heading: "Engineering Kits & Architecture Stacks",
      description:
        "Curated technology starter kits configured for real production systems. Select any technology icon to inspect runtime roles, type systems, and architectural decisions.",
      searchLabel: "Search starter packs & technologies",
      searchPlaceholder: "Type a technology (e.g. C#, Kotlin, React, SQL Server)...",
      clearSearchAria: "Clear search input",
      noResultsTitle: "No starter packs found matching",
      noResultsHint: 'Try searching for terms like "C#", "Kotlin", "React", or "ASP.NET".',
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
            "Cross-platform and native Android applications built with Kotlin Multiplatform and Jetpack Compose, with Ktor networking and encrypted local storage.",
        },
        {
          id: "desktop-development",
          title: "Desktop Software Solutions",
          description:
            "Reliable desktop business applications engineered with C# and the .NET ecosystem, designed for local data integrity and daily operational workflows.",
        },
        {
          id: "backend-api",
          title: "Backend & ASP.NET Core",
          description:
            "Type-safe RESTful APIs and microservices built with ASP.NET Core in C#, Entity Framework Core, and SQL Server using clean architecture.",
        },
        {
          id: "ui-engineering",
          title: "UI Systems & Responsive Web",
          description:
            "Semantic HTML5, responsive CSS, Tailwind CSS design tokens, and accessible components that meet WCAG contrast and keyboard standards.",
        },
        {
          id: "architecture-consulting",
          title: "Systems & Clean Architecture",
          description:
            "Structured layering, MVI and Repository patterns, and automated tests to keep web and mobile codebases maintainable.",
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
    },
    contact: {
      badge: "Direct Outreach",
      heading: "Let’s talk!",
      subheading: "Available for junior software developer roles and multi-platform engineering collaborations.",
      connectLinkedin: "LinkedIn",
      connectInstagram: "Instagram",
      inspectGithub: "GitHub",
      footnote: "Typically responding within 24 hours.",
    },
    footer: {
      edgeBadge: "Static Export",
      craftedWith: "Defrian Aidi Ansyah",
    },
  },
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      skills: "Kapabilitas",
      services: "Keahlian",
      projects: "Proyek",
      experience: "Pengalaman",
      contact: "Kontak",
      brandSuffix: "/ portofolio",
      viewGithub: "Lihat GitHub",
      langToggleAria: "Ganti bahasa ke Bahasa Inggris",
      langToggleTitle: "Ganti ke Bahasa Inggris (EN)",
    },
    hero: {
      availability: "Tersedia untuk peran Junior Software Developer & kolaborasi proyek",
      location: "Batam, Indonesia",
      displayLine1: "Software&",
      displayLine2: "Sistem",
      letsTalk: "Mari Diskusi",
      scrollDown: "GULIR KE BAWAH",
      headline: "Mengembangkan backend terdistribusi yang tangguh dan aplikasi software berstandar tinggi.",
      greetingIntro: "Halo, saya",
      greetingRole: "software developer di Batam yang membangun backend .NET, aplikasi mobile Kotlin Multiplatform, dan antarmuka web modern.",
      focus01: "Menciptakan solusi software praktis untuk aplikasi bisnis.",
      focus02: "Membangun software multi-platform di backend .NET / C#, aplikasi mobile Kotlin Multiplatform, dan antarmuka web React.",
      focus03: "Sedang mempelajari PHP, Laravel, dan Go bersama clean architecture untuk aplikasi web dan mobile yang mudah dirawat.",
      focusTag01: "01 // Fokus",
      focusTag02: "02 // Fokus",
      focusTag03: "03 // Fokus",
      learnMore: "Lihat Proyek",
      copyEmail: "Salin Email",
      copied: "Tersalin",
    },
    statement: {
      text: "Rekayasa multi-platform untuk sistem bisnis nyata",
    },
    about: {
      title: "Tentang Saya",
      subtitle: "Arsitektur Software Full-Stack & Keahlian Rekayasa Sistem",
      paragraph1:
        "Saya adalah software developer berbasis di Batam, Indonesia, yang berfokus membangun aplikasi multi-platform di lingkungan mobile, desktop, dan web. Keahlian utama saya berpusat pada Kotlin dan Jetpack Compose untuk solusi mobile native maupun cross-platform, dipadukan dengan C# dan ekosistem .NET untuk software desktop dan backend API. Dalam merancang antarmuka deklaratif maupun menstrukturkan logika bisnis modular, saya mengutamakan clean architecture, aliran data yang terprediksi, dan efisiensi kode tanpa dependensi berlebih.",
      paragraph2:
        "Disiplin teknis saya terasah lewat pelatihan intensif Lomba Kompetensi Siswa (LKS) tingkat Nasional bidang IT Software Solutions for Business, di mana kecepatan, presisi, dan arsitektur software yang kokoh menjadi kunci utama. Melalui pengalaman di Skynet Indonesia Madani dan proyek vokasi, saya telah membangun aplikasi langganan pelanggan, sistem manajemen teknisi lapangan, dan software pemantauan pelatihan real-time. Saya berkomitmen mengubah kebutuhan praktis menjadi kode yang andal, mudah dirawat, dan berdampak nyata bagi pengguna.",
      proficienciesHeading: "Keahlian Teknis Utama",
      proficienciesSubheading: "Seluruh kompetensi rekayasa perangkat lunak berdasarkan kedalaman pemahaman & penerapan produksi",
      learningHeading: "Sedang Dipelajari",
      learningSubheading: "Teknologi yang sedang saya pelajari dan latih di luar stack utama saya",
      learningStatusLabel: "Belajar",
      scrollLeftAria: "Geser ke kiri pada daftar keahlian",
      scrollRightAria: "Geser ke kanan pada daftar keahlian",
    },
    skills: {
      badge: "Paket Fondasi Pengembangan",
      heading: "Fondasi Rekayasa & Tumpukan Arsitektur",
      description:
        "Paket fondasi teknologi pilihan yang dikonfigurasi untuk sistem produksi nyata. Pilih ikon teknologi mana pun untuk memeriksa peran runtime, sistem tipe data, dan keputusan arsitektur.",
      searchLabel: "Cari paket fondasi & teknologi",
      searchPlaceholder: "Ketik teknologi (mis. C#, Kotlin, React, SQL Server)...",
      clearSearchAria: "Hapus pencarian",
      noResultsTitle: "Tidak ada paket yang sesuai dengan",
      noResultsHint: 'Coba cari istilah seperti "C#", "Kotlin", "React", atau "ASP.NET".',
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
            "Aplikasi mobile lintas platform dan Android native menggunakan Kotlin Multiplatform dan Jetpack Compose, lengkap dengan Ktor dan penyimpanan lokal terenkripsi.",
        },
        {
          id: "desktop-development",
          title: "Solusi Software Desktop",
          description:
            "Aplikasi bisnis desktop yang andal menggunakan C# dan ekosistem .NET, dirancang untuk integritas data lokal dan alur operasional harian.",
        },
        {
          id: "backend-api",
          title: "Backend & ASP.NET Core",
          description:
            "RESTful API dan mikroservis yang type-safe menggunakan ASP.NET Core (C#), Entity Framework Core, dan SQL Server dengan prinsip clean architecture.",
        },
        {
          id: "ui-engineering",
          title: "Sistem UI & Web Responsif",
          description:
            "HTML5 semantik, CSS responsif, design token Tailwind CSS, dan komponen ramah aksesibilitas sesuai standar kontras dan navigasi keyboard WCAG.",
        },
        {
          id: "architecture-consulting",
          title: "Arsitektur Sistem & Clean Code",
          description:
            "Struktur layer yang rapi, pola MVI dan Repository, serta pengujian otomatis agar codebase web dan mobile mudah dirawat.",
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
    },
    contact: {
      badge: "Kontak Langsung",
      heading: "Mari diskusi!",
      subheading: "Tersedia untuk peran junior software developer dan kolaborasi rekayasa multi-platform.",
      connectLinkedin: "LinkedIn",
      connectInstagram: "Instagram",
      inspectGithub: "GitHub",
      footnote: "Biasanya merespons dalam 24 jam.",
    },
    footer: {
      edgeBadge: "Build Statis",
      craftedWith: "Defrian Aidi Ansyah",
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
