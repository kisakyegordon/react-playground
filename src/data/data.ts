import type { scoreItem, userItem } from "./types";

export const kanBanItems = [
  { name: "Task 1", stage: 0 },
  { name: "Task 5", stage: 0 },
  { name: "Task 2", stage: 1 },
  { name: "Task 3", stage: 2 },
  { name: "Task 4", stage: 3 },
];

export const users: userItem[] = [
  { id: 1, name: "Alice", age: 31 },
  { id: 2, name: "Bob", age: 27 },
  { id: 3, name: "Carol", age: 25 },
];

export const scores: scoreItem[] = [
  { userId: 2, score: 70 },
  { userId: 1, score: 90 },
  { userId: 4, score: 60 },
];
