import type { ContactPayload } from "@/types";

export type ContactErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const limits = { name: 100, subject: 150, message: 2000, minMessage: 10 } as const;

export function validateContact(v: Pick<ContactPayload, "name" | "email" | "subject" | "message">): ContactErrors {
  const errors: ContactErrors = {};
  const name = v.name.trim();
  const email = v.email.trim();
  const subject = v.subject.trim();
  const message = v.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length > limits.name) errors.name = `Use ${limits.name} characters or fewer.`;

  if (!email) errors.email = "Enter your email address.";
  else if (!EMAIL.test(email)) errors.email = "Enter a valid email address, like name@example.com.";

  if (!subject) errors.subject = "Enter a subject.";
  else if (subject.length > limits.subject) errors.subject = `Use ${limits.subject} characters or fewer.`;

  if (!message) errors.message = "Write a message.";
  else if (message.length < limits.minMessage) errors.message = `Write at least ${limits.minMessage} characters.`;
  else if (message.length > limits.message) errors.message = `Use ${limits.message} characters or fewer.`;

  return errors;
}
