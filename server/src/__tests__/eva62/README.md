# EVA-62 API Tests

Tests for the EVA-62 feature. This directory is the home for all API-level
integration tests related to EVA-62.

## Test Pattern

Follow the established pattern in this project:

```typescript
import { describe, expect, it, vi } from "vitest";
import express from "express";
import request from "supertest";
import type { Db } from "@paperclipai/db";

function createApp(db?: Db) {
  const app = express();
  // mount routes here
  return app;
}

describe("EVA-62 feature", () => {
  it("works as expected", async () => {
    const app = createApp();
    const res = await request(app).get("/eva62/...");
    expect(res.status).toBe(200);
  });
});
```

## Running

```bash
pnpm --filter @paperclipai/server vitest run src/__tests__/eva62/
```