// services/case.service.js

import { apiRequest } from "./api";
import { getToken } from "@/utils/token";

// =============================
// Get all cases
// =============================
export async function getCases() {
  const token = getToken();
  return apiRequest("/cases", "GET", null, token);
}

// =============================
// Get single case by ID
// =============================
export async function getCaseById(id) {
  const token = getToken();
  return apiRequest(`/cases/${id}`, "GET", null, token);
}

// =============================
// Create new case
// =============================
export async function createCase(data) {
  const token = getToken();
  return apiRequest("/cases", "POST", data, token);
}

// =============================
// Update case
// =============================
export async function updateCase(id, data) {
  const token = getToken();
  return apiRequest(`/cases/${id}`, "PUT", data, token);
}

// =============================
// Delete case
// =============================
export async function deleteCase(id) {
  const token = getToken();
  return apiRequest(`/cases/${id}`, "DELETE", null, token);
}
