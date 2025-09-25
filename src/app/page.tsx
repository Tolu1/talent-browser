"use client";

import React, { useEffect, useState, useMemo } from "react";
import talentsData from "@/data/talents.json";
import type { Talent, SortOrder } from "@/types";
import LoadingSpinner from "@/components/loading-spinner";
import Header from "@/components/header";
import FilterBar from "@/components/filter-bar";
import TalentList from "@/components/talent-list";
import ApplyForm from "@/components/apply-form";
import { getUniqueSkills, filterAndSortTalents } from "@/lib/utils";

export default function TalentBrowser() {
  const [talents, setTalents] = useState<Talent[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [loading, setLoading] = useState(true);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [selectedTalent, setSelectedTalent] = useState<Talent | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setTalents(talentsData);
      setLoading(false);
    }, 200);
  }, []);

  const skills = useMemo(() => getUniqueSkills(talents), [talents]);
  const filteredAndSorted = useMemo(
    () => filterAndSortTalents(talents, selectedSkill, sortOrder),
    [talents, selectedSkill, sortOrder]
  );

  const handleTalentClick = (talent: Talent) => {
    setSelectedTalent(talent);
    setShowApplyForm(true);
  };

  const handleCloseForm = () => {
    setShowApplyForm(false);
    setSelectedTalent(null);
  };

  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-6xl mx-auto px-6">
        <FilterBar
          resultsCount={filteredAndSorted.length}
          skills={skills}
          selectedSkill={selectedSkill}
          sortOrder={sortOrder}
          onSkillChange={setSelectedSkill}
          onSortToggle={toggleSort}
        />

        <TalentList
          talents={filteredAndSorted}
          onTalentClick={handleTalentClick}
        />
      </div>

      {selectedTalent && (
        <ApplyForm
          talent={selectedTalent}
          open={showApplyForm}
          onOpenChange={handleCloseForm}
        />
      )}
    </div>
  );
}
