import { apiRequest } from "./api";
import { getToken } from "@/utils/token";

export async function getDashboardOverview() {
  const token = getToken();
  return apiRequest("/dashboard", "GET", null, token);
}
