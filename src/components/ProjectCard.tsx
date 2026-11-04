import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group rounded-lg border border-gray-700 overflow-hidden bg-white hover:shadow-lg hover:border-gold/50 transition-all"
    >
      <div className="aspect-[4/3] bg-gray-700 relative overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <p className="text-xs text-gold uppercase tracking-wider mb-1">{project.type}</p>
        <Heading className="text-lg font-semibold mb-1 group-hover:text-gold transition-colors">
          {project.title}
        </Heading>
        <p className="text-sm text-gray-400 mb-2">{project.location}</p>
        <p className="text-sm text-gray-400">{project.description}</p>
        <p className="text-gold text-sm mt-4 font-medium">View Project &rarr;</p>
      </div>
    </Link>
  );
}
