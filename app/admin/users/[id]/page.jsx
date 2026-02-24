"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  inspectUser,
  suspendUser,
  activateUser,
} from "@/services/admin.service";

export default function AdminUserInspection() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    async function load() {
      const res = await inspectUser(id);
      setData(res);
    }
    load();
  }, [id]);

  if (!data) return <div className="p-6">Loading...</div>;

  const { user, cases, hearings, documents } = data;

  const handleSuspend = async () => {
    await suspendUser(user.id);
    const refreshed = await inspectUser(id);
    setData(refreshed);
  };

  const handleActivate = async () => {
    await activateUser(user.id);
    const refreshed = await inspectUser(id);
    setData(refreshed);
  };

  return (
    <ProtectedRoute>
      <div className="p-6 space-y-6">

        <h1 className="text-2xl font-bold">
          Inspect User #{user.id}
        </h1>

        <div className="bg-white p-6 rounded shadow">
          <p>Phone: {user.phone}</p>
          <p>Status: {user.is_active ? "Active" : "Suspended"}</p>

          {user.is_active ? (
            <button
              onClick={handleSuspend}
              className="bg-red-600 text-white px-4 py-2 rounded mt-4"
            >
              Suspend
            </button>
          ) : (
            <button
              onClick={handleActivate}
              className="bg-green-600 text-white px-4 py-2 rounded mt-4"
            >
              Activate
            </button>
          )}
        </div>

        <Section title="Cases" count={cases.length} />
        <Section title="Hearings" count={hearings.length} />
        <Section title="Documents" count={documents.length} />

      </div>
    </ProtectedRoute>
  );
}

function Section({ title, count }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold">
        {title}: {count}
      </h2>
    </div>
  );
}
