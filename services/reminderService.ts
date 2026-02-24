import { apiRequest } from "./api";
import { getToken } from "@/utils/token";

// =============================
// Get Reminders
// =============================
export async function getReminders(status?: string) {
  const token = getToken();

  const query = status ? `?status=${status}` : "";

  return apiRequest(`/reminders${query}`, "GET", null, token);
}

// =============================
// Delete Reminder
// =============================
export async function deleteReminder(id: number) {
  const token = getToken();
  return apiRequest(`/reminders/${id}`, "DELETE", null, token);
}