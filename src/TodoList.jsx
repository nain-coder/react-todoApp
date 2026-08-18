import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./TodoList.css";

export default function TodoList() {
  const [todo, setTodo] = useState([
    { task: "Sample Task", id: uuidv4(), isDone: false },
  ]);

  const [newTodo, setNewTodo] = useState("");

  const addNewTask = () => {
    if (newTodo.trim() === "") return;

    setTodo((prevTodo) => [
      ...prevTodo,
      {
        task: newTodo,
        id: uuidv4(),
        isDone: false,
      },
    ]);

    setNewTodo("");
  };

  const updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  const deleteTodo = (id) => {
    setTodo((prevTodo) => prevTodo.filter((todo) => todo.id !== id));
  };

  const markAsDone = (id) => {
    setTodo((prevTodo) =>
      prevTodo.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              isDone: true,
            }
          : todo,
      ),
    );
  };

  const markAllDone = () => {
    setTodo((prevTodo) =>
      prevTodo.map((todo) => ({
        ...todo,
        isDone: true,
      })),
    );
  };

  return (
    <div className="todo-container">
      <h2>📝 Todo App</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTodo}
          onChange={updateTodoValue}
        />

        <button className="add-btn" onClick={addNewTask}>
          Add Task
        </button>
      </div>

      <hr />

      <h4>Todo List</h4>

      <ul>
        {todo.map((todo) => (
          <li key={todo.id}>
            <span className={todo.isDone ? "task completed" : "task"}>
              {todo.task}
            </span>

            <div className="actions">
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>

              <button className="done-btn" onClick={() => markAsDone(todo.id)}>
                Mark Done
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button className="mark-all-btn" onClick={markAllDone}>
        Mark All As Done
      </button>
    </div>
  );
}
