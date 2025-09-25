import talents from "@/data/talents.json";

export type Talent = (typeof talents)[number];

export type SortOrder = "asc" | "desc";

export interface ApplyFormData {
  name: string;
  email: string;
  message: string;
  budget: string;
  timeline: string;
}
