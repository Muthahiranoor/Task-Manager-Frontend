import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div className="p-6">
      <h2 className="text-xl">Welcome {user?.name}</h2>

      <h3 className="mt-4 font-bold">Assigned Tasks</h3>

      {user?.role === "manager" && (
        <>
          <h3 className="mt-4 font-bold">Tasks Created By You</h3>
        </>
      )}
    </div>
  );
}
