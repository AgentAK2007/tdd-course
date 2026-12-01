import { describe, it, expect } from "vitest";
import { sayhello } from "../src/index.js";
import { ERROR_MESSAGES } from "../src/assets/error-messages.js";

describe("tests for sayhello function with different values", () => {
  it("should return a greeting message with the provided name", () => {
    const r = sayhello("Arkar Thurein");
    expect(r).toBe("Hello ARKAR THUREIN");
  });
});

it.each([
  [12, "a number"],
  [true, "a boolean"],
  [null, "null"],
  [{name: "Arkar Thurein"}, "an object"],
  [[1, 2, 3], "an array"],
])("throws when %s is passed", (input: unknown, _description: string) => {
  expect(() => sayhello(input as string)).toThrow(ERROR_MESSAGES.stringError);
});
