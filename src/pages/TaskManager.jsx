import { useState } from "react";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const addTask = () => {
    setTasks([...tasks, { title, completed: false }]);
    setTitle("");
  };

  return (
    <div className="p-6">
      <input value={title}
        onChange={e => setTitle(e.target.value)}
        className="border p-2" />
      <button onClick={addTask}
        className="ml-2 bg-green-600 text-white px-3">
        Add
      </button>

      {tasks.map((t, i) => (
        <div key={i} className="mt-2 flex justify-between">
          <span className={t.completed ? "line-through" : ""}>
            {t.title}
          </span>
          <button onClick={() => {
            const copy = [...tasks];
            copy[i].completed = !copy[i].completed;
            setTasks(copy);
          }}>
            ✔
          </button>
        </div>
      ))}
    </div>
  );
}
