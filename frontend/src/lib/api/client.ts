import type { ApiErrorBody } from "@/types";

const BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string,
    public details?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const isApiConfigured = () => BASE_URL.length > 0;

type Options = RequestInit & { timeoutMs?: number };

/** Single place for every request: base URL, timeout, JSON parsing, error mapping. */
export async function apiFetch<T>(path: string, { timeoutMs = 8000, ...init }: Options = {}): Promise<T> {
  if (!isApiConfigured()) {
    throw new ApiError("NEXT_PUBLIC_API_BASE_URL is not set.", 0, "not_configured");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...init,
      headers: { Accept: "application/json", ...init.headers },
      signal: controller.signal,
    });
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === "AbortError";
    throw new ApiError(
      timedOut ? "The server took too long to respond." : "Could not reach the server.",
      0,
      timedOut ? "timeout" : "network_error",
    );
  } finally {
    clearTimeout(timer);
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // Non-JSON body; handled below.
  }

  if (!response.ok) {
    const err = (body as Partial<ApiErrorBody> | null)?.error;
    throw new ApiError(
      err?.message ?? `Request failed (${response.status}).`,
      response.status,
      err?.code ?? "http_error",
      err?.details,
    );
  }
  if (body === null) throw new ApiError("The server sent an unreadable response.", response.status, "invalid_response");
  return body as T;
}
