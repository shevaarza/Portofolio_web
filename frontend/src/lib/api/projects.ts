import type { Paginated, ProjectCategory, ProjectDetail, ProjectSummary, Result } from "@/types";
import { ApiError, apiFetch } from "./client";

const REVALIDATE_SECONDS = 60;

const str = (v: unknown) => (typeof v === "string" ? v : "");
const strList = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
const objList = <T>(v: unknown) => (Array.isArray(v) ? (v.filter((x) => x && typeof x === "object") as T[]) : []);

/** Defensive normalisation so a partial API response can never crash a page. */
function normalizeSummary(raw: Record<string, unknown>): ProjectSummary {
  return {
    title: str(raw.title),
    slug: str(raw.slug),
    short_description: str(raw.short_description),
    category: raw.category as ProjectCategory,
    technologies: strList(raw.technologies),
    status: raw.status as ProjectSummary["status"],
    thumbnail: str(raw.thumbnail),
    repository_url: str(raw.repository_url),
    demo_url: str(raw.demo_url),
    featured: raw.featured === true,
    display_order: typeof raw.display_order === "number" ? raw.display_order : 100,
  };
}

function normalizeDetail(raw: Record<string, unknown>): ProjectDetail {
  return {
    ...normalizeSummary(raw),
    description: str(raw.description),
    problem_statement: str(raw.problem_statement),
    objectives: strList(raw.objectives),
    contribution: str(raw.contribution),
    dataset_preprocessing: str(raw.dataset_preprocessing),
    architecture: str(raw.architecture),
    workflow: str(raw.workflow),
    implementation_status: objList(raw.implementation_status),
    evaluation_results: objList(raw.evaluation_results),
    challenges: str(raw.challenges),
    screenshots: objList(raw.screenshots),
    created_at: str(raw.created_at),
    updated_at: str(raw.updated_at),
  };
}

export async function getProjects(): Promise<Result<ProjectSummary[]>> {
  try {
    const page = await apiFetch<Paginated<Record<string, unknown>>>("/api/v1/projects/?page_size=100", {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!Array.isArray(page.results)) throw new ApiError("Unexpected response format.", 200, "invalid_response");
    return { ok: true, data: page.results.map(normalizeSummary) };
  } catch (err) {
    return { ok: false, message: err instanceof ApiError ? err.message : "Could not load projects." };
  }
}

/** `notFound` is true only when the API confirmed the project does not exist. */
export async function getProject(slug: string): Promise<Result<ProjectDetail> & { notFound?: boolean }> {
  try {
    const raw = await apiFetch<Record<string, unknown>>(`/api/v1/projects/${encodeURIComponent(slug)}/`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    return { ok: true, data: normalizeDetail(raw) };
  } catch (err) {
    if (err instanceof ApiError) return { ok: false, message: err.message, notFound: err.status === 404 };
    return { ok: false, message: "Could not load this project." };
  }
}
