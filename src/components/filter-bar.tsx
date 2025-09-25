import React from "react";

type SortOrder = "asc" | "desc";

interface FilterBarProps {
  resultsCount: number;
  skills: string[];
  selectedSkill: string;
  sortOrder: SortOrder;
  onSkillChange: (skill: string) => void;
  onSortToggle: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  resultsCount,
  skills,
  selectedSkill,
  sortOrder,
  onSkillChange,
  onSortToggle,
}) => (
  <div className="py-4 border-b border-gray-100">
    {/* Mobile layout: Results count and sort button on top */}
    <div className="flex items-center justify-between mb-3 md:hidden">
      <div className="text-sm text-gray-600">{resultsCount} results</div>
      <button
        onClick={onSortToggle}
        className="flex items-center space-x-1 px-3 py-1 rounded hover:bg-gray-50 text-sm text-gray-700"
      >
        <span>Experience {sortOrder === "asc" ? "↑" : "↓"}</span>
      </button>
    </div>

    {/* Desktop layout: Single row with results, filters, and sort */}
    <div className="hidden md:flex md:items-center md:justify-between">
      <div className="text-sm text-gray-600">{resultsCount} results</div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Filter:</span>
          <div className="flex space-x-2">
            {skills.map((skill) => (
              <button
                key={skill}
                onClick={() => onSkillChange(skill)}
                className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                  selectedSkill === skill
                    ? "bg-blue-50 border-blue-200 text-blue-700"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {skill === "all" ? "All" : skill}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={onSortToggle}
          className="flex items-center space-x-1 px-3 py-1 rounded hover:bg-gray-50 text-sm text-gray-700"
        >
          <span>Experience {sortOrder === "asc" ? "↑" : "↓"}</span>
        </button>
      </div>
    </div>

    {/* Mobile/Tablet filter section */}
    <div className="md:hidden">
      <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-2">
        <span className="text-sm text-gray-500 whitespace-nowrap">Filter:</span>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <button
              key={skill}
              onClick={() => onSkillChange(skill)}
              className={`px-3 py-1 rounded-full text-sm border transition-colors whitespace-nowrap ${
                selectedSkill === skill
                  ? "bg-blue-50 border-blue-200 text-blue-700"
                  : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {skill === "all" ? "All" : skill}
            </button>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default FilterBar;
export type { SortOrder };
