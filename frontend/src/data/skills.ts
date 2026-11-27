export interface Skill {
  name: string;
  /** Shown as a small note, e.g. "learning". Leave unset for no note. */
  note?: string;
}
export interface SkillGroup {
  title: string;
  skills: Skill[];
}

/** Editable list. Entries are topics I work with, not proficiency ratings. */
export const skillGroups: SkillGroup[] = [
  { title: "Programming", skills: [{ name: "Python" }, { name: "JavaScript" }, { name: "SQL" }, { name: "PHP" }] },
  {
    title: "AI and machine learning",
    skills: [{ name: "TensorFlow" },{name:"Pytoarch"}, { name: "scikit-learn" }, { name: "Neural networks" }, { name: "Classification" }, { name: "Model evaluation" }],
  },
  {
    title: "Computer vision",
    skills: [{ name: "CNN" }, { name: "Transfer learning" }, { name: "Image classification" }, { name: "Video classification experiments" }],
  },
  {
    title: "Backend development",
    skills: [{ name: "Flask" }, { name: "Django", note: "learning" }, { name: "REST API development" }],
  },
  { title: "Databases", skills: [{ name: "PostgreSQL" }, { name: "MySQL" }] },
  { title: "Tools", skills: [{ name: "Git" }, { name: "GitHub" }, { name: "Jupyter Notebook" }, { name: "Google Colab" }] },
];
