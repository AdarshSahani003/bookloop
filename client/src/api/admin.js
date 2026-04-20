import { request } from "./http";

export function getAdminDashboard() {
  return request("/admin/dashboard");
}

export function reviewBook(id, status) {
  return request(`/admin/books/${id}/review`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
}

export function toggleFeatured(id) {
  return request(`/admin/books/${id}/featured`, {
    method: "PATCH"
  });
}

export function toggleSuspended(userId) {
  return request(`/admin/users/${userId}/suspended`, {
    method: "PATCH"
  });
}

export function adjustCredits(userId, amount, description) {
  return request(`/admin/users/${userId}/credits`, {
    method: "POST",
    body: JSON.stringify({ amount, description })
  });
}
