import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Project() {
  return (
    <section className="bg-gray-50">

      <div className="mx-auto max-w-7xl  px-8 py-16">

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Our Projects
          </h1>

          <p className="mt-3 text-gray-600">
            Explore our latest projects.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </div>

    </section>
  );
}