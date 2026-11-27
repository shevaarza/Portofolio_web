import { describe, expect, it } from "vitest";
import { validateContact } from "./validation";

const valid = { name: "Ada", email: "ada@example.com", subject: "Hello", message: "A message that is long enough." };

describe("validateContact", () => {
  it("accepts valid input", () => {
    expect(validateContact(valid)).toEqual({});
  });
  it("requires every field", () => {
    expect(Object.keys(validateContact({ name: " ", email: "", subject: "", message: "" }))).toEqual([
      "name", "email", "subject", "message",
    ]);
  });
  it("rejects malformed email", () => {
    expect(validateContact({ ...valid, email: "ada@example" }).email).toBeDefined();
  });
  it("enforces message length bounds", () => {
    expect(validateContact({ ...valid, message: "short" }).message).toBeDefined();
    expect(validateContact({ ...valid, message: "x".repeat(2001) }).message).toBeDefined();
  });
});
