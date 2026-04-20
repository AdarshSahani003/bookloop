import { request } from "./http";

export function createBorrowRequest(payload) {
  return request("/borrow-requests", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getBorrowRequests() {
  return request("/borrow-requests");
}

export function respondToBorrowRequest(id, payload) {
  return request(`/borrow-requests/${id}/respond`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}
