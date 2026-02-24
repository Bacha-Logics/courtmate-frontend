// services/api.ts

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

if (!API_BASE) {
  throw new Error(
    "NEXT_PUBLIC_API_URL is not defined. Please check your environment variables."
  );
}

const BASE_URL = `${API_BASE}/api/v1`;

export async function apiRequest(
  endpoint: string,
  method: string = "GET",
  data: any = null,
  token?: string | null
): Promise<any> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    method,
    headers,
  };

  if (data) {
    config.body = JSON.stringify(data);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  let responseData: any = null;

  try {
    responseData = await response.json();
  } catch {
    responseData = null;
  }

  if (!response.ok) {
    if (Array.isArray(responseData?.detail)) {
      throw new Error(responseData.detail[0]?.msg || "Validation error");
    }

    if (typeof responseData?.detail === "string") {
      throw new Error(responseData.detail);
    }

    throw new Error("Something went wrong");
  }

  return responseData;
}