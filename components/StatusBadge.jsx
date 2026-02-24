export default function StatusBadge({ status }) {
  const base = "px-3 py-1 text-sm rounded-full text-white";

  const colors = {
    pending: "bg-yellow-500",
    active: "bg-blue-600",
    closed: "bg-green-600",
  };

  return (
    <span className={`${base} ${colors[status] || "bg-gray-500"}`}>
      {status}
    </span>
  );
}
