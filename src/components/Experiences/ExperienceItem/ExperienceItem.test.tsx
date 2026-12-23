import { render, screen } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import type { Experience } from "../../../i18n/types";
import { ExperienceItem } from "./ExperienceItem";

const experience: Experience = {
  company: "Acme Corp",
  role: "Lead Engineer",
  place: "Remote",
  period: "2020 — 2024",
  summary: "Built things that matter for a lot of people.",
  points: [
    { label: "Products", text: "Shipped the core product end to end." },
    { label: "Architecture", text: "Rebuilt the stack from scratch." },
  ],
  tags: ["TypeScript", "React"],
};

describe("ExperienceItem", () => {
  it("renders company, period, place, role and summary", () => {
    render(<ExperienceItem experience={experience} />);
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Acme Corp");
    expect(screen.getByText("2020 — 2024")).toBeInTheDocument();
    expect(screen.getByText("Remote")).toBeInTheDocument();
    expect(screen.getByText("Lead Engineer")).toBeInTheDocument();
    expect(screen.getByText(experience.summary)).toBeInTheDocument();
  });

  it("renders a label/text pair for each point", () => {
    render(<ExperienceItem experience={experience} />);
    for (const point of experience.points) {
      expect(screen.getByText(point.label)).toBeInTheDocument();
      expect(screen.getByText(point.text)).toBeInTheDocument();
    }
  });

  it("renders the stack tags", () => {
    render(<ExperienceItem experience={experience} />);
    for (const tag of experience.tags) {
      expect(screen.getByText(tag)).toBeInTheDocument();
    }
  });

  it("renders no lists when there are neither points nor tags", () => {
    const { container } = render(
      <ExperienceItem experience={{ ...experience, points: [], tags: [] }} />,
    );
    expect(container.querySelectorAll("ul")).toHaveLength(0);
  });
});
