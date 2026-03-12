import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [value, setValue] = useState("");

  // when the form is submitted, we call the addTask function passed as a prop with the current input value, then clear the input
  function onSubmit(e) {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    addTask(v);
    setValue("");
  }

  return (
    <div className="task-form-container">
      <form onSubmit={onSubmit}>
        <input
          placeholder="Add a todo"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Add todo"
          className="task-input"
        />
        <button type="submit" className="add-button">
          Add
        </button>
      </form>
    </div>
  );
}
