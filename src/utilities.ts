import type { scoreItem, userItem } from "./data/types";

export function mergeUsersWithScores(users: userItem[], scores: scoreItem[]) {
  const modifiedUsers = users.map((user) => {
    let scoreObject = scores.find((score) => score?.userId === user.id);
    return { ...user, score: scoreObject?.score || null };
  });

  return modifiedUsers.sort(
    (a, b) => (b.score ?? -Infinity) - (a.score ?? -Infinity)
  );
}
