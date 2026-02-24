import axios from "../utils/axios";

export const getAdminOverview = async () => {
  const res = await axios.get("/api/v1/admin/overview");
  return res.data;
};

export const getAllUsers = async () => {
  const res = await axios.get("/api/v1/admin/users");
  return res.data;
};

export const inspectUser = async (userId) => {
  const res = await axios.get(`/api/v1/admin/users/${userId}`);
  return res.data;
};

export const suspendUser = async (userId) => {
  const res = await axios.post(`/api/v1/admin/users/${userId}/suspend`);
  return res.data;
};

export const activateUser = async (userId) => {
  const res = await axios.post(`/api/v1/admin/users/${userId}/activate`);
  return res.data;
};

export const getAuditLogs = async () => {
  const res = await axios.get("/api/v1/admin/audit-logs");
  return res.data;
};

export const getSystemHealth = async () => {
  const res = await axios.get("/api/v1/admin/system-health");
  return res.data;
};
