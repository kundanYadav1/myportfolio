// Content access at request time. With API_URL set (e.g. https://api.kundanprasadyadav.com.np),
// content is fetched from the backend on every visit; otherwise, or when a request fails, the
// built-in content in src/data/sample.ts is used so the page always renders.
import * as sample from "@/data/sample";
import type {
  BlogListResponse,
  Achievement,
  BlogPostSummary,
  Education,
  Experience,
  ProfileSettings,
  Project,
  TutorialSummary,
} from "@/types/content";

const API_URL = process.env.API_URL?.replace(/\/$/, "");

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kundanprasadyadav.com.np"
).replace(/\/$/, "");

export const BLOG_URL = (
  process.env.NEXT_PUBLIC_BLOG_URL ?? "https://blog.kundanprasadyadav.com.np"
).replace(/\/$/, "");

async function get<T>(path: string, fallback: T): Promise<T> {
  if (!API_URL) return fallback;
  try {
    const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return (await res.json()) as T;
  } catch (err) {
    console.warn(`[api] GET ${path} failed, using built-in content:`, err);
    return fallback;
  }
}

const byOrder = <T extends { order: number }>(items: T[]) =>
  [...items].sort((a, b) => a.order - b.order);

// The API does not serve skills, FAQ or phone yet, so those stay from the built-in profile.
export async function getProfile(): Promise<ProfileSettings> {
  const fromApi = await get<Partial<ProfileSettings>>("/api/profile", sample.profile);
  return { ...sample.profile, ...fromApi };
}

// An empty list also falls back, so a section never goes blank before content is added in admin.
async function getList<T extends { order: number }>(path: string, fallback: T[]) {
  const items = await get<T[]>(path, fallback);
  return byOrder(items.length > 0 ? items : fallback);
}

export const getProjects = () => getList<Project>("/api/projects", sample.projects);

export const getExperience = () => getList<Experience>("/api/experience", sample.experience);

// Empty fallbacks: these sections stay hidden until the API has entries.
export const getEducation = () => getList<Education>("/api/education", []);

export async function getAchievements(): Promise<Achievement[]> {
  const items = await get<Achievement[]>("/api/achievements", []);
  return [...items].sort((a, b) => a.order - b.order);
}

export async function getLatestPosts(limit = 3): Promise<BlogPostSummary[]> {
  const data = await get<BlogListResponse>(`/api/blogs?page=1&limit=${limit}`, {
    posts: sample.latestPosts,
    page: 1,
    totalPages: 1,
  });
  return [...data.posts]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

// No built-in fallback: the section stays hidden until the API has lessons.
export const getPopularTutorials = (limit = 3) => get<TutorialSummary[]>(`/api/tutorials/popular?limit=${limit}`, []);
