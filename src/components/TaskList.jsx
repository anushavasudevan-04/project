import React, { useState } from "react";
import edit from "../assets/images/edit-task.svg";
import dlt from "../assets/images/delete.png";

function TaskList({ tasks, updateStatus, deleteTask, updateTitle }) {
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");

  // when the user clicks the edit button, we set the editingTaskId to the id of the task being edited and initialize editedTitle with the current title of the task
  const startEdit = (task) => {
    setEditingTaskId(task.id);
    setEditedTitle(task.title);
  };

  /* when the user finishes editing (either by blurring the input or pressing Enter),
  we call the updateTitle function passed as a prop to update the title in Firebase Realtime Database, then reset editingTaskId to null to exit edit mode */
  const saveEdit = (id) => {
    if (editedTitle.trim()) {
      updateTitle(id, editedTitle);
    }
    setEditingTaskId(null);
  };
  if (!tasks || tasks.length === 0)
    return <div className="no-tasks">No tasks</div>;

  return (
    <div className="task-list">
      {tasks.map((t) => (
        <div key={t.id} className="task-item">
          <div className="title-time">
            {editingTaskId === t.id ? (
              <input
                className="task-edit-input"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                onBlur={() => saveEdit(t.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveEdit(t.id);
                }}
                autoFocus
              />
            ) : (
              <div className="task-title">{t.title}</div>
            )}
            <div className="task-created">{t.createdAt}</div>
          </div>
          <div className="task-status-update">
            <select
              className={`task-status ${t.status.replace(" ", "-").toLowerCase()}`}
              value={t.status}
              onChange={(e) => updateStatus(t.id, e.target.value)}
            >
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            <button
              className="task-edit"
              onClick={() => startEdit(t)}
              title="Edit task"
            >
              <img src={edit} alt="Edit" />
            </button>
            <button
              className="task-delete"
              onClick={() => deleteTask(t.id)}
              title="Delete task"
            >
              <img src={dlt} alt="Delete" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default React.memo(TaskList);
