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
  role: "Junior Software Developer",
  headline: "Building multi-platform business software across .NET backends, Kotlin Multiplatform mobile apps, and modern web interfaces.",
  location: "Batam, Riau Islands, Indonesia",
  availability: "Open to Junior Software Developer roles & project collaborations",
  email: "defrian.aidi.a@gmail.com",
  socials: {
    github: "https://github.com/ajaRyan",
    linkedin: "https://www.linkedin.com/in/defrian-aidi-ansyah-7baba1442/",
    instagram: "https://www.instagram.com/defrian.aidi/",
  },
  bioSummary: [
    "Creating practical software solutions for business applications.",
    "Building multi-platform software across .NET / C# backends, Kotlin Multiplatform mobile apps, and React web interfaces.",
    "Currently learning PHP, Laravel, and Go alongside clean architecture for maintainable web and mobile apps.",
  ],
};
