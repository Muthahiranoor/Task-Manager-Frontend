import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // or "manager"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.post("/auth/signup", form);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4 text-center text-black dark:text-white">
          Signup
        </h2>

        <input
          name="name"
          placeholder="Name"
          className="w-full p-2 mb-3 border rounded"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          type="email"
          className="w-full p-2 mb-3 border rounded"
          onChange={handleChange}
        />

        <input
          name="password"
          placeholder="Password"
          type="password"
          className="w-full p-2 mb-3 border rounded"
          onChange={handleChange}
        />

        <select
          name="role"
          className="w-full p-2 mb-4 border rounded"
          onChange={handleChange}
        >
          <option value="user">User</option>
          <option value="manager">Manager</option>
        </select>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
