import BlogPreview from "@/components/BlogPreview";
import Achievements from "@/components/Achievements";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import TutorialPreview from "@/components/TutorialPreview";
import {
  BLOG_URL,
  SITE_URL,
  getAchievements,
  getEducation,
  getExperience,
  getLatestPosts,
  getPopularTutorials,
  getProfile,
  getProjects,
} from "@/lib/api";

// Render on every request so changes made in admin show up without a rebuild.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [profile, projects, experience, education, achievements, posts, lessons] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperience(),
    getEducation(),
    getAchievements(),
    getLatestPosts(3),
    getPopularTutorials(3),
  ]);

  return (
    <>
      <JsonLd profile={profile} siteUrl={SITE_URL} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-3 focus:text-on-brand"
      >
        Skip to content
      </a>
      <Navbar
        name={profile.name}
        blogUrl={posts.length > 0 ? BLOG_URL : null}
        tutorialUrl={`${BLOG_URL}/tutorials/`}
        hasSkills={Boolean(profile.skills?.length)}
        hasAchievements={achievements.length > 0}
        hasFaq={Boolean(profile.faq?.length)}
      />
      <main id="main" className="mx-auto max-w-5xl px-5">
        <Hero profile={profile} />
        <Projects projects={projects} />
        {profile.skills && profile.skills.length > 0 && <Skills skills={profile.skills} />}
        <ExperienceTimeline experience={experience} education={education} />
        <Achievements items={achievements} />
        <TutorialPreview lessons={lessons} blogUrl={BLOG_URL} />
        <BlogPreview posts={posts} blogUrl={BLOG_URL} />
        {profile.faq && profile.faq.length > 0 && <Faq items={profile.faq} />}
      </main>
      <Footer profile={profile} />
    </>
  );
}
