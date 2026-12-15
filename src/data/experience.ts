export interface ExperienceTranslation {
  role: string;
  company: string;
  location: string;
  description: string;
  keyContributions: string[];
}

export interface ExperienceItem extends ExperienceTranslation {
  period: string;
  technologies: string[];
  /** Optional Indonesian overrides; falls back to the default English fields when omitted. */
  id?: Partial<ExperienceTranslation>;
}

export const experiences: ExperienceItem[] = [
  {
    period: "2026.06.01 - 2026.12.31",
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
    technologies: [
      "Kotlin",
      "KMP",
      "Compose Multiplatform",
      "Ktor Client",
      "Decompose",
      "REST API",
    ],
    id: {
      location: "Kepulauan Riau, Indonesia",
      description:
        "Membangun MySkynet, aplikasi self-service dan operasional lapangan lintas platform untuk pelanggan ISP dan teknisi.",
      keyContributions: [
        "Mengimplementasikan modul mandiri pelanggan termasuk pengecekan paket, diagnostik kecepatan Wi-Fi di aplikasi, dan pembuatan tiket bantuan.",
        "Membangun alur kerja teknisi untuk menerima tiket tugas sesuai PIC dan memperbarui status penanganan secara real-time.",
        "Mengintegrasikan siaran pemberitahuan admin dan eskalasi penanganan dengan backend REST API.",
      ],
    },
  },
  {
    period: "2026.01.01 - 2026.05.31",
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
    technologies: [
      "C#",
      "ASP.NET Core",
      ".NET Framework",
      "Kotlin",
      "Android SDK",
      "Jetpack Compose",
      "SQL Server",
    ],
    id: {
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
  },
];
