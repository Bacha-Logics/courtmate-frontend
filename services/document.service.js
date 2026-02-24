import { getToken } from "@/utils/token";

const BASE_URL = "http://127.0.0.1:8000/api/v1";

export async function getCaseDocuments(caseId) {
  const token = getToken();

  const response = await fetch(
    `${BASE_URL}/documents/case/${caseId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch documents");
  }

  return response.json();
}

export async function uploadDocument(file, caseId) {
  const token = getToken();

  const formData = new FormData();
  formData.append("file", file);
  formData.append("case_id", caseId);

  const response = await fetch(
    `${BASE_URL}/documents`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
}

export function getDocumentPreviewUrl(documentId) {
  const token = getToken();

  return `${BASE_URL}/documents/${documentId}/download?token=${token}`;
}

export async function downloadDocument(documentId) {
  const token = getToken();

  const response = await fetch(
    `${BASE_URL}/documents/${documentId}/download`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Download failed");
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "document";
  a.click();
}

// =============================
// Delete Document
// =============================
export async function deleteDocument(documentId) {
  const token = getToken();

  const response = await fetch(
    `${BASE_URL}/documents/${documentId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Delete failed");
  }

  return true;
}