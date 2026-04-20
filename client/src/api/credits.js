import { request } from "./http";

export function getTransactions() {
  return request("/credits/transactions");
}
