import { apiRequest } from "./api";
import { getToken } from "@/utils/token";

export async function getAnalyticsSummary() {
  const token = getToken();
  return apiRequest("/analytics/summary", "GET", null, token);
}

export async function getAnalyticsTrends() {
  const token = getToken();
  return apiRequest("/analytics/trends", "GET", null, token);
}
