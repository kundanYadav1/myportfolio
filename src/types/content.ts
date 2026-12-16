// Shapes mirror the content API contract. Dates are ISO-8601 UTC strings as returned over JSON.

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProfileSettings {
  name: string;
  heroTitle: string;
  heroSubtitle: string;
  profileImageURL: string | null;
  resumeURL: string | null;
  email: string;
  phone?: string;
  location?: string;
  socials: { label: string; url: string }[];
  /** Not served by the API yet: kept from the built-in content when the API omits it. */
  skills?: string[];
  faq?: FaqItem[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageURL: string | null;
  link: string | null;
  apkURL?: string | null;
  techStack: string[];
  order: number;
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  startDate: string;
  endDate: string | null; // null = present
  details: string;
  order: number;
}

export type Education = Experience;

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  link: string | null;
  imageURL: string | null;
  order: number;
}

/** Item shape of GET /api/blogs → posts[] */
export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  createdAt: string;
}

export interface BlogListResponse {
  posts: BlogPostSummary[];
  page: number;
  totalPages: number;
}

/** Item shape of GET /api/tutorials/popular */
export interface TutorialSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  subject: { name: string; slug: string };
}
