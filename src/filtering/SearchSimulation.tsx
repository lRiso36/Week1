import React from "react";
import ProblemCard from "../extras/ProblemCard";


type searchTermType ={
  searchTerm: string;
}

export const SearchSimulation = ({searchTerm} : searchTermType) => {
  const items = ["React", "JavaScript", "TypeScript", "Node", "CSS"];
  
  const searched = items.filter((item) => {
    return item.toLowerCase().includes(searchTerm.toLowerCase());
  })

  return (
    <ProblemCard
      title="Filter 08 — Search simulation"
      method="filter"
      question="Filter items that include the searchTerm prop (case-insensitive), then render them."
      dataPreview={{ items, searchTerm }}
    >

      {searched.map((item) => {
        return <div>{item}</div>
      })}

    </ProblemCard>
  );
};
