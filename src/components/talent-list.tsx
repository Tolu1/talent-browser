import React from "react";
import { Star, BadgeCheck } from "lucide-react";
import { Talent } from "@/types";

interface TalentCardProps {
  talent: Talent;
  onClick: () => void;
}

const TalentCard: React.FC<TalentCardProps> = ({ talent, onClick }) => (
  <div
    className="py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
    onClick={onClick}
  >
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-1">
          <h3 className="text-lg text-blue-600 hover:underline font-normal">
            {talent.name}
          </h3>
          {talent.verified && (
            <BadgeCheck className="w-4 h-4 text-emerald-500 stroke-2" />
          )}
        </div>

        <div className="text-sm text-gray-600 mb-2 max-w-2xl">{talent.bio}</div>

        <div className="flex items-center space-x-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <span>📍</span>
            <span>{talent.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>⏱️</span>
            <span>{talent.yearsExperience} years experience</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>💰</span>
            <span>${talent.rateUsdPerHour}/hour</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span>{talent.rating}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mt-2">
          <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded">
            {talent.primarySkill}
          </span>
          {talent.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

interface EmptyStateProps {
  message: string;
  subtitle?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message, subtitle }) => (
  <div className="py-12 text-center">
    <div className="text-gray-400">{message}</div>
    {subtitle && <div className="text-sm text-gray-500 mt-1">{subtitle}</div>}
  </div>
);

interface TalentListProps {
  talents: Talent[];
  onTalentClick: (talent: Talent) => void;
}

const TalentList: React.FC<TalentListProps> = ({ talents, onTalentClick }) => {
  if (talents.length === 0) {
    return (
      <EmptyState
        message="No results found"
        subtitle="Try adjusting your filters"
      />
    );
  }

  return (
    <div className="py-6">
      {talents.map((talent) => (
        <TalentCard
          key={talent.id}
          talent={talent}
          onClick={() => onTalentClick(talent)}
        />
      ))}
    </div>
  );
};

export default TalentList;
