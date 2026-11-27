export const interests = [
  { title: "Artificial intelligence", text: "Understanding how learning systems behave and where they fail." },
  { title: "Machine learning", text: "Framing problems, preparing data and comparing models honestly." },
  { title: "Deep learning", text: "Building neural networks with TensorFlow." },
  { title: "Computer vision", text: "Image and video classification with CNNs and transfer learning." },
  { title: "Data science", text: "Cleaning data, checking class balance and analysing errors." },
  { title: "AI application development", text: "Connecting trained models to APIs and web interfaces." },
  { title: "Model evaluation and deployment", text: "Measuring results properly, then getting models in front of users." },
];

export interface EducationEntry {
  institution: string;
  program?: string;
  period?: string;
  note?: string;
}

/**
 * Add verified education here. Nothing is shown until you add an entry.
 * Example: { institution: "…", program: "…", period: "2022 to 2026" }
 */
export const education: EducationEntry[] = [];
