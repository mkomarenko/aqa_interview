// https://simple-tool-rental-api.click
// Description of the endpoint: GET /status
// Returns the status of the API.
// UP indicates that the API is running as expected.
// DOWN indicates that the API is currently not working.

import { test, expect } from "@playwright/test";

const response = await fetch("https://simple-tool-rental-api.click/status");

expect(response.status).toBe(200); // OR expect(response.ok).toBe(true);
expect(await response.json()).toEqual({ status: "UP" });
