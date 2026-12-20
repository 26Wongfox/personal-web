import { notFound } from "next/navigation";
import { projects } from "@/content/profile";
import { ProjectStory } from "@/components/project-story";
export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = projects.find((item) => item.slug === slug); if (!project) notFound(); return <ProjectStory slug={project.slug} title={project.title} summary={project.summary} outcomes={project.outcomes} />; }
