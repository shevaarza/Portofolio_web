export interface EducationItem {
  level: string;
  institution: string;
  department: string;
  program?: string;
  period: string;
  logo: string;
  website?: string;
  note?: string;
}

export const education: EducationItem[] = [
  {
    level: "Higher Education (Current)",
    institution: "Politeknik Negeri Malang (Polinema)",
    department: "Jurusan Teknologi Informasi",
    program: "Program Studi D-IV Teknik Informatika",
    period: "2025 – Present",
    logo: "/images/logo_polinema.png",
    website: "https://www.polinema.ac.id",
    note: "Focusing on Artificial Intelligence, Machine Learning, Computer Vision, Database Systems, and Full-Stack Software Engineering.",
  },
  {
    level: "Senior High School",
    institution: "SMAN 2 Kota Mojokerto",
    department: "Jurusan Teknik (Kurikulum Merdeka)",
    period: "Graduated 2025",
    logo: "/images/logo_sman2.jpg",
    website: "https://www.youtube.com/@officialsman2kotamojokerto213",
    note: "Completed high school education under the Kurikulum Merdeka engineering track, building foundational analytical, mathematical, and problem-solving skills.",
  },
];

// Biarkan array interests yang sudah ada di bawah ini tetap seperti semula
export const interests = [
  {
    title: "Machine Learning & Deep Learning",
    text: "Building and evaluating predictive and neural models using Python, TensorFlow, PyTorch, and scikit-learn.",
  },
  {
    title: "Computer Vision",
    text: "Experimenting with image and video classification, object detection, and feature extraction pipelines.",
  },
  {
    title: "Data Science & Analysis",
    text: "Cleaning, exploring, and visualizing structured and unstructured datasets to uncover actionable insights.",
  },
  {
    title: "AI Agents & Applied AI",
    text: "Designing intelligent workflows that connect models to practical decision-making tools.",
  },
  {
    title: "Backend & Web Integration",
    text: "Wrapping machine learning models into REST APIs and full-stack web applications using Flask, PHP, and PostgreSQL.",
  },
  {
    title: "Model Evaluation & Optimization",
    text: "Testing hypotheses systematically, tuning hyperparameters, and validating generalization on unseen data.",
  },
];