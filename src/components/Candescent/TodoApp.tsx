import { useMemo, useState } from "react";
import type { Todo } from "../../data/types";

interface Props {
  addTask: (todo: Todo) => void;
  todos: Todo[];
  handleToggle: (id: number | null) => void;
  handleTodoDelete: (id: number | null) => void;
}

function TodoApp({ addTask, todos, handleToggle, handleTodoDelete }: Props) {
  const [text, setText] = useState("");
  const [selectedOption, setSelectedOption] = useState("all");

  const options = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
  ];

  const handleSubmit = () => {
    const todoItem = { id: null, text: text, completed: false };
    addTask(todoItem);
    setText("");
  };

  const filteredTodos = useMemo(() => {
    if (selectedOption === "all") return todos;
    if (selectedOption === "active")
      return todos.filter((todo) => todo.completed === false);
    if (selectedOption === "completed")
      return todos.filter((todo) => todo.completed === true);
  }, [selectedOption, todos]);

  return (
    <>
      <div>
        <select
          value={selectedOption}
          onChange={(e) => setSelectedOption(e.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button onClick={() => handleSubmit()}>Add</button>
      </div>

      <div>
        {filteredTodos
          ? filteredTodos.map((todo) => (
              <li key={todo?.id}>
                {todo.id}
                {"  "}
                {todo.text}
                {"  "}
                {
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo.id)}
                  />
                }
                {"  "}
                <button onClick={() => handleTodoDelete(todo.id)}>
                  Delete
                </button>
              </li>
            ))
          : ""}
      </div>
    </>
  );
}

export default TodoApp;
