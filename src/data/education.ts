export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Engineering (B.E.)",
    institution: "Sathyabama University, Chennai",
    period: "2011 – 2015",
  },
];

export const certifications: Certification[] = [];

export const achievements: Achievement[] = [];
