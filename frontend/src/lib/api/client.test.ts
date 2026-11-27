import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

async function load() {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "http://api.test/");
  return import("./client");
}

describe("apiFetch", () => {
  beforeEach(() => vi.unstubAllGlobals());
  afterEach(() => vi.unstubAllEnvs());

  it("returns parsed JSON on success", async () => {
    const { apiFetch } = await load();
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: 1 }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(apiFetch("/x")).resolves.toEqual({ ok: 1 });
    expect(fetchMock.mock.calls[0]?.[0]).toBe("http://api.test/x");
  });

  it("maps API error bodies to ApiError", async () => {
    const { apiFetch, ApiError } = await load();
    const body = { error: { code: "validation_error", message: "Bad", details: { email: ["Invalid"] } } };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status: 400 })));
    const err = (await apiFetch("/x").catch((e: unknown) => e)) as InstanceType<typeof ApiError>;
    expect(err).toBeInstanceOf(ApiError);
    expect(err.status).toBe(400);
    expect(err.details).toEqual({ email: ["Invalid"] });
  });

  it("reports network failure", async () => {
    const { apiFetch } = await load();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fail")));
    await expect(apiFetch("/x")).rejects.toMatchObject({ code: "network_error" });
  });
});
