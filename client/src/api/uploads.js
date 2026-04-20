import { request } from "./http";

export function uploadImages(files) {
  const formData = new FormData();
  Array.from(files).forEach((file) => {
    formData.append("images", file);
  });

  return request("/uploads", {
    method: "POST",
    body: formData
  });
}
