import { describe, expect, it } from "vitest";
import { createUser } from "../src/user.js";
import { ERROR_MESSAGES } from "../src/assets/error-messages.js";

describe("user functions", () => {
  it("should return a user with the right shape", () => {
    const newUser = createUser({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "UserOne",
    });

    expect(newUser).toMatchObject({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "UserOne",
    });
  });

  it("should return the exact user object", () => {
    const newUser = createUser({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "UserOne",
    });

    expect(newUser).toEqual({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "UserOne",
    });
  });

  it("should have the expected name and email properties", () => {
    const newUser = createUser({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "UserOne",
    });

    expect(newUser).toHaveProperty("name", "UserOne");
    expect(newUser).toHaveProperty("email", "email@example.com");
  });

  it("should contain '@' in the user email", () => {
    const newUser = createUser({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "UserOne",
    });

    expect(newUser.email).toContain("@");
  });

  it("should throw an error when email is undefined", () => {
    const userData = {
      avatar: "somepic.jpeg",
      email: undefined as unknown as string,
      name: "UserOne",
    };

    expect(() => createUser(userData)).toThrow(ERROR_MESSAGES.emailError);
  });
});