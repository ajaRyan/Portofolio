export interface Profile {
  name: string;
  role: string;
  headline: string;
  location: string;
  availability: string;
  email: string;
  socials: {
    github: string;
    linkedin: string;
    twitter?: string;
    instagram?: string;
  };
  bioSummary: string[];
}

export const profile: Profile = {
  name: "Defrian Aidi Ansyah",
  role: "Beginner Software Developer & Systems Architect",
  headline: "Building high-performance distributed systems, resilient cloud infrastructure, and craft-driven Software applications.",
  location: "Riau Islands, Indonesia",
  availability: "Available for select Junior engineering roles & architectural consulting",
  email: "AjaRyan586@gmail.com",
  socials: {
    github: "https://github.com/ajaRyan",
    linkedin: "https://linkedin.com/in/example",
    twitter: "https://x.com/example",
    instagram: "https://www.instagram.com/defrian.aidi/",
  },
  bioSummary: [
    "Creating high-quality software solutions for business applications.",
    "Building multi-platform business software across desktop (C#), native mobile (Kotlin), and modern web (TypeScript/JavaScript).",
    "Currently learning clean architecture for maintainable web and mobile applications, as well as studying Python.",
  ],
};
