import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Talent } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type SortOrder = "asc" | "desc";

export const getUniqueSkills = (talents: Talent[]): string[] => {
  const skills = talents.map((t) => t.primarySkill);
  return ["all", ...Array.from(new Set(skills))];
};

export const filterAndSortTalents = (
  talents: Talent[],
  skill: string,
  sortOrder: SortOrder
): Talent[] => {
  let result = [...talents];

  if (skill !== "all") {
    result = result.filter((t) => t.primarySkill === skill);
  }

  result.sort((a, b) => {
    return sortOrder === "asc"
      ? a.yearsExperience - b.yearsExperience
      : b.yearsExperience - a.yearsExperience;
  });

  return result;
};
