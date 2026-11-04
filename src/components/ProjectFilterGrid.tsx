"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Project } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

type Filter = "all" | Project["sector"];

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
];

function Grid({ projects, initialFilter }: { projects: Project[]; initialFilter: Filter }) {
  const [filter, setFilter] = useState<Filter>(initialFilter);

  function choose(value: Filter) {
    setFilter(value);
    const url = value === "all" ? "/projects" : `/projects?sector=${value}`;
    window.history.replaceState(null, "", url);
  }

  const shown = filter === "all" ? projects : projects.filter((p) => p.sector === filter);

  return (
    <>
      <div className="flex flex-wrap gap-3 mb-10" role="group" aria-label="Filter projects by sector">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => choose(f.value)}
            aria-pressed={filter === f.value}
            className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors ${
              filter === f.value
                ? "bg-gold border-gold text-white"
                : "border-gray-700 text-gray-400 hover:border-gold hover:text-gold"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}

// Honors links like /projects?sector=commercial from the service pages
function GridFromUrl({ projects }: { projects: Project[] }) {
  const sector = useSearchParams().get("sector");
  const initialFilter: Filter = sector === "residential" || sector === "commercial" ? sector : "all";
  return <Grid key={initialFilter} projects={projects} initialFilter={initialFilter} />;
}

export default function ProjectFilterGrid({ projects }: { projects: Project[] }) {
  // The fallback is what the statically rendered page shows: every project
  return (
    <Suspense fallback={<Grid projects={projects} initialFilter="all" />}>
      <GridFromUrl projects={projects} />
    </Suspense>
  );
}
