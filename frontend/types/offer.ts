export type Offer = {
  id: number;
  title: string;
  source: string;
  company: string;
  workMode: "remote" | "hybrid" | "onsite";
  location: string;
  salaryMin?: number;
  salaryMax?: number;
  schedule: "part-time" | "full-time" | "flexible";
  experienceLevel: "intern" | "junior";
  tags: string[];
};