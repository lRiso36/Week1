import React from "react";
import ProblemCard from "../extras/ProblemCard";

export const EmptyState = () => {
  const items = ["Apple", "Banana"];
  const searchTerm = "zzz";
  const searched = items.filter((item) => 
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <ProblemCard
      title="Filter 09 — Empty state handling"
      method="filter"
      question='Filter by searchTerm. If no results, show "No results found".'
      dataPreview={{ items, searchTerm }}
    >

    {
      searched.length > 0 ? (
        searched.map((item) => (
          <div>{item}</div>
        ))) 
        : (
          <div>No results found</div>
        )   
      }
      

    </ProblemCard>
  );
};
