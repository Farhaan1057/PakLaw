const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function buildHeaders(options, { isFormData }) {
  const token = sessionStorage.getItem("paklaw_token");

  const headers = {
    // Don't force a Content-Type when sending FormData - the browser
    // needs to set its own multipart boundary, which it only does if
    // the header isn't already present.
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function apiRequest(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = buildHeaders(options, { isFormData });

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      "Unable to connect to PakLaw. Check that the backend server is running."
    );
  }

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const validationMessage = result.errors
      ?.map((error) => error.message)
      .filter(Boolean)
      .join(" ");

    throw new Error(
      validationMessage || result.message || "Something went wrong."
    );
  }

  return result;
}

// For endpoints that return a raw file (PDF view/download) instead of
// JSON. Returns the blob plus a suggested filename pulled from the
// Content-Disposition header, if the server sent one.
export async function apiRequestBlob(endpoint, options = {}) {
  const headers = buildHeaders(options, { isFormData: false });
  delete headers["Content-Type"];

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      "Unable to connect to PakLaw. Check that the backend server is running."
    );
  }

  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.message || "Something went wrong.");
  }

  const blob = await response.blob();

  const disposition = response.headers.get("Content-Disposition") || "";
  const match = disposition.match(/filename="?([^"]+)"?/i);

  return {
    blob,
    filename: match ? match[1] : "document.pdf",
  };
}