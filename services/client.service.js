import { apiRequest } from "./api";
import { getToken } from "@/utils/token";

// Get all clients
export async function getClients() {
  const token = getToken();
  return apiRequest("/clients", "GET", null, token);
}

// Get cases by client phone
export async function getClientCases(clientPhone) {
  const token = getToken();
  return apiRequest(`/clients/${clientPhone}/cases`, "GET", null, token);
}
