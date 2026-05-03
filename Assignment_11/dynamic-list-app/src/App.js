import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todoList"));
    if (saved) setTodos(saved);
  }, []);

  // Save to localStorage
  const saveTodos = () => {
    localStorage.setItem("todoList", JSON.stringify(todos));
    alert("Saved!");
  };

  const addTodo = () => {
    if (input.trim() === "") {
      alert("Enter Valid Text");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: input,
      isChecked: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, isChecked: !todo.isChecked }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todos-bg-container">
      <h1 className="todos-heading">Todos</h1>

      <h2>Create Task</h2>
      <input
        className="todo-user-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button className="button" onClick={addTodo}>
        Add
      </button>

      <h2>My Tasks</h2>

      <ul className="todo-items-container">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item-container">
            <input
              type="checkbox"
              checked={todo.isChecked}
              onChange={() => toggleTodo(todo.id)}
            />

            <span className={todo.isChecked ? "checked" : ""}>
              {todo.text}
            </span>

            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <button className="button" onClick={saveTodos}>
        Save
      </button>
    </div>
  );
}

export default App;