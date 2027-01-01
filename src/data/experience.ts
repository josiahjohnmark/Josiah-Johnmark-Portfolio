/* ==========================================================================
   Work history, from Josiah's CV. Newest first. When the work for a role is
   ready, add `href` (a case study or film) and the row links to it.
   ========================================================================== */

export type Role = {
  company: string;
  role: string;
  /** Contract type and where the work happened */
  terms: string;
  years: string;
  /** One line: what the work was */
  line: string;
  href?: string;
};

export const experience: Role[] = [
  {
    company: "Freecords",
    role: "Motion & Visual Designer",
    terms: "Contract · Amsterdam, remote",
    years: "2026",
    line: "Designed the company logo, made its promotional and logo animations, and drew interface concepts.",
  },
  {
    company: "Copperworks Studio",
    role: "Motion & Visual Designer",
    terms: "Project-based",
    years: "2026",
    line: "Promotional edits, motion graphics and brand animation for the studio's projects.",
  },
  {
    company: "Wheelhouse",
    role: "Motion Designer",
    terms: "Project-based",
    years: "2026",
    line: "An animated piece for the studio, built around a short visual story.",
  },
  {
    company: "Lottielab",
    role: "Video Editor & Visual Designer",
    terms: "Project-based",
    years: "2025",
    line: "Promotional videos that show the product's features and what it can make.",
  },
  {
    company: "Tella",
    role: "Motion Graphics Designer",
    terms: "Project-based",
    years: "2025",
    line: "Two explainer videos that turn the product and how it works into a clear story.",
  },
  {
    company: "Grizzle",
    role: "Animation & Video Editing Intern",
    terms: "Internship",
    years: "2024",
    line: "Animation and editing inside a studio production team.",
  },
  {
    company: "Independent practice",
    role: "Freelance UI/UX Designer, Motion Designer & Video Editor",
    terms: "Remote",
    years: "2021–now",
    line: "Websites, motion and video for clients including Dakar Dapper, USH Community and Zubairu Mustapha Foundation.",
  },
];
