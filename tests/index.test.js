import { describe, it, expect } from "vitest";
import { sayhello } from "../src/index.js";

describe("tests for sayhello function with different values", () => {
  it("should return a greeting message with the provided name", () => {
    const r = sayhello("Arkar Thurein");
    expect(r).toBe("Hello ARKAR THUREIN");
  });
});