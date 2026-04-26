import React from "react";
import ProblemCard from "../extras/ProblemCard";

export const Stats = () => {
  const nums = [4, 9, 2, 10, 7];
  const stats = nums.reduce((things:any, num) => {
    things.total += num;
    things.max = Math.max(things.max, num);
    things.min = Math.min(things.min, num);
    return things;
  }, {
    total: 0,
    max: nums[0],
    min: nums[0],
  })

  stats.average = stats.total / nums.length;
  const statKeys = Object.keys(stats);
  return (
    <ProblemCard
      title="Reduce 10 — Reduce + render summary stats"
      method="reduce"
      question="Use reduce() to compute: total, max, and average. Then render them."
      dataPreview={nums}
    >
      <div>
        {/* TODO:
            - total via reduce
            - max via reduce
            - average = total / nums.length
        */}
        {
          statKeys.map((stat) => {
            return <div>{`${stat}: ${stats[stat]}`}</div>
          })
        }
      </div>
    </ProblemCard>
  );
};
