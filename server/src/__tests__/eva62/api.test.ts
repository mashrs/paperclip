import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import express from "express";
import request from "supertest";
import type { Db } from "@paperclipai/db";

/** Create an Express app with EVA-62 routes mounted. Replace with actual routes when implemented. */
function createApp(db?: Db) {
  const app = express();
  // TODO(EVA-62): mount actual routes here
  // app.use("/eva62", eva62Routes(db));
  return app;
}

describe("EVA-62 API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("responds to the root endpoint", async () => {
    const app = createApp();
    const res = await request(app).get("/");
    expect(res.status).toBe(404);
  });
});