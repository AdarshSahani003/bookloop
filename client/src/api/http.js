const API_ROOT = "/api";

export async function request(path, options = {}) {
  const token = localStorage.getItem("lendwise_token");
  const headers = {
    ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_ROOT}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    let message = "Something went wrong";
    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // Ignore parsing errors for non-JSON responses.
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}
