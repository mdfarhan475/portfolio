import React from "react";
import { getPublicPortfolioData } from "@/lib/data";
import { fetchGitHubData } from "@/lib/github";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TimelineSection } from "@/components/TimelineSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BlogSection } from "@/components/BlogSection";
import { GitHubSection } from "@/components/GitHubSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { PageViewTracker } from "@/components/PageViewTracker";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { profile, projects, posts, skills, timeline } =
    await getPublicPortfolioData();

  const fallbackProfile = profile ?? {
    id: 1,
    fullName: "Md Farhan Shariar Nirzon",
    headline: "Android Developer (Kotlin)",
    typingRoles: ["Android Developer (Kotlin)", "CSE Student"],
    bio: "Building scalable web platforms and developer tools.",
    location: "San Francisco, CA",
    email: "mdfarhanshariarnirzon@gmail.com",
    githubUsername: process.env.GITHUB_USERNAME || "mdfarhan475",
    linkedinUrl: "",
    twitterUrl: "",
    websiteUrl: "",
    resumeSummary: "",
    availableForWork: true,
    updatedAt: new Date().toISOString(),
  };

  const githubData = await fetchGitHubData(fallbackProfile.githubUsername);

  return (
    <div className="flex min-h-screen flex-col">
      <PageViewTracker endpoint="/api/analytics/view" />
      <Navbar ownerName={fallbackProfile.fullName} />
      <main className="flex-1">
        <HeroSection
          profile={fallbackProfile}
          projectsCount={projects.length}
          postsCount={posts.length}
          skillsCount={skills.length}
        />
        <TimelineSection entries={timeline} />
        <SkillsSection skills={skills} />
        <ProjectsSection initialProjects={projects} />
        <BlogSection posts={posts} />
        <GitHubSection initialData={githubData} />
        <ContactSection
          email={fallbackProfile.email}
          location={fallbackProfile.location}
        />
      </main>
      <Footer profile={fallbackProfile} />
    </div>
  );
}
