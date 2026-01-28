export default function TaskCard({
  task,
  onToggle,
  onDelete,
  onEdit,
}) {
  if (!task) return null;

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow flex justify-between items-center">
      <div>
        <h3
          className={`font-semibold ${
            task.completed ? "line-through text-gray-500" : ""
          }`}
        >
          {task.title}
        </h3>
        {task.description && (
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {task.description}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(task._id)}
          className="px-2 py-1 bg-green-600 text-white rounded"
        >
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => onEdit(task)}
          className="px-2 py-1 bg-yellow-500 text-white rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="px-2 py-1 bg-red-600 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
