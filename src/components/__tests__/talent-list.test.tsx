import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TalentList from "../talent-list";
import { Talent } from "@/types";

const mockTalents: Talent[] = [
  {
    id: "t_001",
    name: "Amara Okoye",
    location: "Lagos, NG",
    timezone: "Africa/Lagos",
    primarySkill: "Frontend",
    skills: ["React", "Next.js", "TypeScript"],
    yearsExperience: 4,
    availabilityHrsPerWeek: 30,
    rateUsdPerHour: 20,
    rating: 4.6,
    verified: true,
    lastActive: "2025-09-12T10:15:00Z",
    bio: "Frontend engineer focused on DX and performance.",
    tags: ["web", "ux"],
  },
  {
    id: "t_002",
    name: "Kofi Mensah",
    location: "Accra, GH",
    timezone: "Africa/Accra",
    primarySkill: "Backend",
    skills: ["Go", "PostgreSQL", "Redis"],
    yearsExperience: 6,
    availabilityHrsPerWeek: 40,
    rateUsdPerHour: 28,
    rating: 4.7,
    verified: false,
    lastActive: "2025-09-15T08:00:00Z",
    bio: "Go developer with an eye for scalability.",
    tags: ["apis", "caching"],
  },
];

describe("TalentList", () => {
  const mockOnTalentClick = vi.fn();

  it("renders talents with all key information and handles clicks", () => {
    render(
      <TalentList talents={mockTalents} onTalentClick={mockOnTalentClick} />
    );

    expect(screen.getByText("Amara Okoye")).toBeInTheDocument();
    expect(screen.getByText("Kofi Mensah")).toBeInTheDocument();

    expect(
      screen.getByText("Frontend engineer focused on DX and performance.")
    ).toBeInTheDocument();
    expect(screen.getByText("Lagos, NG")).toBeInTheDocument();
    expect(screen.getByText("4 years experience")).toBeInTheDocument();
    expect(screen.getByText("$20/hour")).toBeInTheDocument();
    expect(screen.getByText("4.6")).toBeInTheDocument();

    const verifiedIcon = document.querySelector(".text-emerald-500");
    expect(verifiedIcon).toBeInTheDocument();

    expect(screen.getByText("Frontend")).toBeInTheDocument();
    expect(screen.getByText("Backend")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("Go")).toBeInTheDocument();

    const firstTalentCard = screen.getByText("Amara Okoye").closest("div");
    fireEvent.click(firstTalentCard!);

    expect(mockOnTalentClick).toHaveBeenCalledWith(mockTalents[0]);
  });
});
