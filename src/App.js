import { useEffect, useState, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";
import "./components/Task.css";

import { db } from "./firebase";
import { ref, push, onValue, update, remove } from "firebase/database";
import TaskFilter from "./components/TaskFilter";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const tasksRef = ref(db, 'tasks');

    const unsubscribe = onValue(
      tasksRef,
      (snapshot) => {
        const data = snapshot.val();
        const list = data
          ? Object.entries(data).map(([key, value]) => ({
            id: key,
            title: value.title,
            status: value.status || 'Todo',
            createdAt: value.createdAtFormatted
              ? value.createdAtFormatted
              : value.createdAt
                ? new Date(value.createdAt).toLocaleString()
                : '',
          }))
          : [];
        setTasks(list);
      },
      (err) => {
        console.error('Failed to read tasks:', err);
      }
    );

    return () => unsubscribe();
  }, []);

  // to add a new task, we push a new entry to the "tasks" collection in Firebase Realtime Database
  const addTask = useCallback(async (title) => {
    const now = Date.now();
    const payload = {
      title,
      status: 'Todo',
      createdAt: now,
      createdAtFormatted: new Date(now).toLocaleString(),
    };

    try {
      await push(ref(db, 'tasks'), payload);
    } catch (err) {
      console.error('Failed to add task', err);
    }
  }, []);

  // to update a task's status, we update the "status" field of the corresponding entry in Firebase Realtime Database
  const updateStatus = useCallback(async (id, status) => {
    try {
      await update(ref(db, `tasks/${id}`), { status });
    } catch (err) {
      console.error('Failed to update status', err);
    }
  }, []);

  // to delete a task, we remove the corresponding entry from Firebase Realtime Database
  const deleteTask = useCallback(async (id) => {
    try {
      await remove(ref(db, `tasks/${id}`));
    } catch (err) {
      console.error('Failed to delete task', err);
    }
  }, []);

  // filter tasks based on the selected filter (All, Todo, In Progress, Done)
  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);


  // to update a task's title, we update the "title" field of the corresponding entry in Firebase Realtime Database
  const updateTitle = useCallback(async (id, title) => {
    try {
      await update(ref(db, `tasks/${id}`), { title });
    } catch (err) {
      console.error("Failed to update title", err);
    }
  }, []);

  return (
    <div className="app">
      <div className="to-do-container">
        <div className="header">
          <span>Todo List</span>
        </div>
        <div className="task-container">
          <TaskForm addTask={addTask} />
          <TaskFilter
            filter={filter}
            setFilter={setFilter}
            tasks={tasks}
          />

          <TaskList
            tasks={filteredTasks}
            updateStatus={updateStatus}
            deleteTask={deleteTask}
            updateTitle={updateTitle}
          />
        </div>
      </div>
    </div>
  );
}

export default App;