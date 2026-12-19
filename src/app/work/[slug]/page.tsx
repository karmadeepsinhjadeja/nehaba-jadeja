import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Contact } from "@/components/contact";
import { ProjectView } from "@/components/project-view";
import { projects, site } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.title}, ${project.kind.toLowerCase()} | ${site.name}`, description: project.blurb };
}

// The slug is read inside <Suspense> so the page shell can show instantly.
async function ProjectBody({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const next = projects[(index + 1) % projects.length];
  return <ProjectView project={projects[index]} next={next} />;
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <Nav />
      <main id="top">
        <Suspense fallback={<div className="min-h-svh" />}>
          <ProjectBody params={params} />
        </Suspense>
      </main>
      <Contact />
    </>
  );
}
