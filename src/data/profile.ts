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
  };
  bioSummary: string[];
}

export const profile: Profile = {
  name: "Defrian Aidi Ansyah",
  role: "Beginner Software Developer & Systems Architect",
  headline: "Building high-performance distributed systems, resilient cloud infrastructure, and craft-driven Software applications.",
  location: "Riau Islands, Indonesia",
  availability: "Available for select Junior engineering roles & architectural consulting",
  email: "AjaRyan586@example.com",
  socials: {
    github: "https://github.com/ajaRyan",
    linkedin: "https://linkedin.com/in/example",
    twitter: "https://x.com/example",
  },
  bioSummary: [
    "Provincial Champion & National Finalist in Indonesia's Vocational Skills Competition (LKS) for IT Software Solutions for Business.",
    "Building multi-platform business software across desktop (C#), native mobile (Kotlin), and modern web (TypeScript/JavaScript).",
    "Currently learning clean architecture for maintainable web and mobile applications, as well as studying Python.",
  ],
};
