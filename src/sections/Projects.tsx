import { useState } from "react";
import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/types";
import Card from "@/components/Card";
import AmpersandText from "@/components/AmpersandText";

type Filter = "All" | ProjectCategory;

const FILTERS: Filter[] = ["All", "Software & AI", "DevOps & Networking"];

function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeFilter),
        );

  return (
    <section
      id="projects"
      className="grid grid-cols-1 gap-8 sm:grid-cols-[12rem_1fr]"
    >
      <h2 className="font-heading text-lg font-bold">Projects</h2>
      <div className="space-y-6">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((filter) => {
            const isActive = filter === activeFilter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`font-heading border px-3 py-1.5 text-sm font-bold transition-colors ${
                  isActive ? "bg-black text-white" : "hover:bg-black/5"
                }`}
              >
                <AmpersandText text={filter} />
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((item) => (
            <Card key={item.id} project={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
