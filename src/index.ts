import { ERROR_MESSAGES } from "./assets/error-messages.js";

export function sayhello(name: unknown): string {
  if (typeof name !== "string") {
    throw new TypeError(ERROR_MESSAGES.stringError);
  }
  if (name.trim() === "") {
    throw new Error(ERROR_MESSAGES.emptyNameError);
  }
  return `Hello ${name.toUpperCase()}`;
}