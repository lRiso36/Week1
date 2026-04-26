import React, { use } from 'react'
import ProblemCard from '../extras/ProblemCard';

export const GroupUsers = () => {
  const users = [
    { id: 1, name: "Ava", role: "admin" },
    { id: 2, name: "Noah", role: "user" },
    { id: 3, name: "Mia", role: "user" },
  ];
  const userGroups = users.reduce((groups:any, user) => {
    groups[user.role] = groups[user.role] || [];
    groups[user.role].push(user);

    return groups;
  }, {})

  const groupKeys = Object.keys(userGroups);

  return (
    <ProblemCard
      title="Reduce 06 — Group items"
      method="reduce"
      question="Use reduce() to group users by role. (Example: { admin: [...], user: [...] })"
      dataPreview={users}
    >
      <div>
        {/* TODO: const grouped = users.reduce((acc, u) => {...}, {} as Record<string, typeof users>) */}
        {groupKeys.map((role) => {
          return <div>
            {`${role}s: `}

            {userGroups[role].map((user:any) => {
              return <span>{`${user.name} `}</span>
            })}
            </div>;
        })}
      </div>
    </ProblemCard>
  );
}
