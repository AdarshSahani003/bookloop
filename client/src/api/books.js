import { request } from "./http";

export function getBooks(searchParams = "") {
  return request(`/books${searchParams ? `?${searchParams}` : ""}`);
}

export function getBook(id) {
  return request(`/books/${id}`);
}

export function createBook(payload) {
  return request("/books", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getMyShelf() {
  return request("/books/shelf/me");
}
