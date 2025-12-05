export interface scoreItem {
  userId: number;
  score: number;
}

export interface userItem {
  id: number;
  name: string;
  age: number;
}

export interface Todo {
  id: number | null;
  text: string;
  completed: boolean;
}
