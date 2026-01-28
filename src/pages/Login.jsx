import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [data, setData] = useState({ email: "", password: "" });

  return (
    <div className="p-6 max-w-md mx-auto">
      <input className="input" placeholder="Email"
        onChange={e => setData({ ...data, email: e.target.value })} />
      <input className="input mt-2" type="password" placeholder="Password"
        onChange={e => setData({ ...data, password: e.target.value })} />
      <button onClick={() => login(data)}
        className="mt-4 w-full bg-blue-600 text-white p-2">
        Login
      </button>
    </div>
  );
}
