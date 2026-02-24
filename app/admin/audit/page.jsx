"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getAuditLogs } from "@/services/admin.service";

export default function AuditLogsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await getAuditLogs();
      setLogs(res);
    }
    load();
  }, []);

  return (
    <ProtectedRoute>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">
          Audit Logs
        </h1>

        {logs.map((log) => (
          <div
            key={log.id}
            className="bg-white p-4 rounded shadow mb-3"
          >
            <p><strong>Action:</strong> {log.action}</p>
            <p><strong>Description:</strong> {log.description}</p>
            <p><strong>Date:</strong> {log.created_at}</p>
          </div>
        ))}
      </div>
    </ProtectedRoute>
  );
}
