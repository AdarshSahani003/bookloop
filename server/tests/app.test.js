import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

process.env.JWT_SECRET = "test-secret";
process.env.CLIENT_URL = "http://localhost:5173";

const { default: app } = await import("../src/app.js");

test("GET /api/health returns ok", async () => {
  const response = await request(app).get("/api/health");
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { ok: true });
});

test("unknown routes return 404 json", async () => {
  const response = await request(app).get("/api/unknown");
  assert.equal(response.statusCode, 404);
  assert.equal(response.body.message, "Route not found");
});
