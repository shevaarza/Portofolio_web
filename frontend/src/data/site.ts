/** Central, editable site settings. Empty links are hidden everywhere. */
export const site = {
  name: "Sheva Arzadina",
  role: "Aspiring AI Engineer | Machine Learning Engineer",
  headline: "I build machine learning models and the software that puts them to use.",
  intro:
    "I train and evaluate models in Python, then wrap them in web applications and APIs so they can be used by real people.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    kaggle: process.env.NEXT_PUBLIC_KAGGLE_URL ?? "https://www.kaggle.com/shevaarza",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/6285607324955",
  },
  cvUrl: process.env.NEXT_PUBLIC_CV_URL ?? "",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;