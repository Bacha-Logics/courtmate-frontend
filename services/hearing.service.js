import { apiRequest } from "./api";
import { getToken } from "@/utils/token";

// Get today hearings
export async function getTodayHearings() {
  const token = getToken();
  return apiRequest("/hearings/today", "GET", null, token);
}

// Get tomorrow hearings
export async function getTomorrowHearings() {
  const token = getToken();
  return apiRequest("/hearings/tomorrow", "GET", null, token);
}

// Get upcoming hearings (7 days)
export async function getUpcomingHearings() {
  const token = getToken();
  return apiRequest("/hearings/upcoming", "GET", null, token);
}

// Create hearing
export async function createHearing(data) {
  const token = getToken();
  return apiRequest("/hearings", "POST", data, token);
}
