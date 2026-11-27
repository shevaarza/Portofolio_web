import type { ContactPayload } from "@/types";
import { apiFetch } from "./client";

/** Resolves only when the backend confirms the message was accepted. */
export function submitContact(payload: ContactPayload) {
  return apiFetch<{ status: string; message: string }>("/api/v1/contact/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
    timeoutMs: 10000,
  });
}
