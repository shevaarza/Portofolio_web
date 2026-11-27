export interface ExperienceEntry {
  title: string;
  organization?: string;
  role?: string;
  period?: string;
  description?: string;
  href?: string;
  /** Set to true once the details are filled in and verified. */
  visible: boolean;
}
export interface ExperienceGroup {
  title: string;
  entries: ExperienceEntry[];
}

export const experienceGroups: ExperienceGroup[] = [
  {
    title: "Programs",
    entries: [
      {
        title: "Coding Camp powered by DBS Foundation",
        // role: "", period: "", description: "",  ← add verified details
        visible: true,
      },
    ],
  },
  {
    title: "Projects",
    entries: [
      {
        title: "WARASIN capstone project",
        description: "Stress-level classification from questionnaire answers, built as a team capstone.",
        href: "/projects/warasin-stress-level-classification",
        visible: true,
      },
    ],
  },
  {
    title: "Leadership and collaboration",
    entries: [
      // Fill in, then set visible: true
      { title: "Team leadership and collaboration", visible: false },
    ],
  },
  { title: "Certifications", entries: [] },
  { title: "Student organizations", entries: [] },
];
