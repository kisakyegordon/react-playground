import { useState } from "react";
import PageDisplay from "./components/PageDisplay";
import NavBar from "./components/NavBar";
import KanBanBoard from "./components/KanBan/KanBanBoard";
import { kanBanItems, scores, users } from "./data/data";
import type { KanBanItem } from "./components/KanBan/KanBanTask";
import { mergeUsersWithScores } from "./utilities";
import PracticeOne from "./components/Candescent/PracticeOne";
import UserDirectory from "./components/Candescent/UserDirectory";
import type { Todo } from "./data/types";
import TodoApp from "./components/Candescent/TodoApp";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [taskItems, setTaskItem] = useState<KanBanItem[]>(kanBanItems);
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleNextStage = (currentStage: number, name: string) => {
    if (currentStage === 3) return;
    const updated = taskItems.map((task) => {
      if (task.name === name) {
        return { ...task, stage: currentStage + 1 };
      }
      return task;
    });
    setTaskItem(updated);
  };

  const handlePrevStage = (currentStage: number, name: string) => {
    if (currentStage === 0) return;
    const updated = taskItems.map((task) => {
      if (task.name === name) {
        return { ...task, stage: currentStage - 1 };
      }
      return task;
    });
    setTaskItem(updated);
  };

  const handleAddTodo = (todo: Todo) => {
    let adjustedTodo = { ...todo, id: todos.length + 1 };
    setTodos([...todos, adjustedTodo]);
  };

  const handleToggle = (id: number | null) => {
    const adjusted = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(adjusted);
  };

  const handleTodoDelete = (id: number | null) => {
    const adjusted = todos.filter((todo) => todo.id !== id);
    setTodos(adjusted);
  };

  return (
    <>
      <NavBar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <PageDisplay currentPage={currentPage} />
      {/* <KanBanBoard
        handleNextStage={handleNextStage}
        handlePrevStage={handlePrevStage}
        kanBanTasks={taskItems}
      /> */}
      {mergeUsersWithScores(users, scores).map((item) => (
        <li key={item.id}>
          {item.id}
          {item.name}
          {item.age}
          {item.score}
        </li>
      ))}
      {/* <PracticeOne /> */}
      <UserDirectory />
      <TodoApp
        todos={todos}
        handleToggle={handleToggle}
        addTask={handleAddTodo}
        handleTodoDelete={handleTodoDelete}
      />
    </>
  );
}

export default App;
