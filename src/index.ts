import { ERROR_MESSAGES } from "./assets/error-messages.js";

export function sayhello(name: unknown): string {
  if (typeof name !== "string") {
    throw new TypeError(ERROR_MESSAGES.INVALID_TYPE);
  }
  if (name.trim() === "") {
    throw new Error(ERROR_MESSAGES.EMPTY_NAME);
  }
  return `Hello ${name.toUpperCase()}`;
}