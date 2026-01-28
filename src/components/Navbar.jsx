import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <div className="p-4 bg-gray-200 dark:bg-gray-800 flex justify-between">
      <h1 className="font-bold">Task Manager</h1>
      <button
        onClick={() => setDark(!dark)}
        className="px-3 py-1 bg-black text-white rounded"
      >
        {dark ? "Light" : "Dark"}
      </button>
    </div>
  );
}
