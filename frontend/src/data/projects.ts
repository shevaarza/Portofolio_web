export type ProjectCategory =
  | "AI / Machine Learning"
  | "Computer Vision"
  | "Web Development";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: "Completed" | "In progress" ;
  description: string;
  tags: string[];
  image?: string; // Path gambar di public/images/projects/...
  githubUrl: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "warasin",
    title: "WARASIN: Stress Level Classification",
    category: "AI / Machine Learning",
    status: "Completed",
    description:
      "Questionnaire-based stress-level classification with a TensorFlow multilayer perceptron, integrated through a Flask backend and interactive dashboard.",
    tags: ["Python", "TensorFlow", "Neural networks", "Flask"],
    image: "/images/projects/project_warasin.jpeg",
    githubUrl: "https://github.com/CapstoneCC26-PSU120/Warasin",
  },
  {
    slug: "forest-guard",
    title: "Forest-Guard: Detection Fire",
    category: "Computer Vision",
    status: "Completed",
    description:
      "A detection fire monitoring concept combining fire and smoke detection, a monitoring dashboard and environmental data visualization.",
    tags: ["Python", "Computer vision", "Data visualization", "REST API"],
    image: "/images/projects/project_DetectionFire.jpeg ",
    githubUrl: "https://github.com/shevaarza/Deployement_FirePrediction",
  },
  {
    slug: "exam-cheating-detection",
    title: "Exam Cheating Detection",
    category: "Computer Vision",
    status: "In progress",
    description:
      "Computer vision experiments on exam-behavior data using VideoMAE, MediaPipe landmarks, dataset cleaning, class distribution analysis, and ensemble model fusion.",
    tags: ["Python", "PyTorch", "MediaPipe", "Video classification"],
    image: "/images/projects/cheating-detection.png",
    githubUrl: "https://github.com/shevaarza",
  },
  {
    slug: "findit-campus",
    title: "FindIT: Campus Lost & Found Platform",
    category: "Web Development",
    status: "Completed",
    description:
      "Full-stack campus lost-and-found web application built with Native PHP (PDO) and PostgreSQL on Supabase, featuring QR pickup tokens, claim verification, and column-level encryption.",
    tags: ["PHP", "PostgreSQL", "Supabase", "Tailwind CSS"],
    image: "/images/projects/project_FindIT.jpeg",
    githubUrl: "https://github.com/shevaarza/Project_PBL_FindIT",
  }
];