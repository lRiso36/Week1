import React from "react";
import ProblemCard from "../extras/ProblemCard";
// cart.reduce((acc, curr) => , default value)

export const CountItems = () => {
  const items = ["a", "b", "c", "d", 12];
  const total = items.reduce((all:number, item) => {
    return all + 1;
  }, 0);

  return (
    <ProblemCard
      title="Reduce 02 — Count items"
      method="reduce"
      question="Use reduce() to count how many items are in the array (without using .length)."
      dataPreview={items}
    >

      {`Array Count: ${total}`}

    </ProblemCard>
  );
};
