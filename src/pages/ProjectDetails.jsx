
import { useParams, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";

import {
  FolderKanban,
  MapPin,
  CalendarDays,
} from "lucide-react";



function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentIndex = projects.findIndex(
    (project) => project.id === id
  );

  const project = projects[currentIndex];

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Project Not Found
          </h1>
        </div>
      </div>
    );
  }

  const previousProject =
    currentIndex > 0 ? projects[currentIndex - 1] : null;

  const nextProject =
    currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">

        {/* Project Image */}
        <img
          src={project.image}
          alt={project.name}
          className="h-64 w-full rounded-xl object-cover sm:h-96"
        />

        {/* All Content Below Image */}
        <div className="mt-8">

          {/* Project Name */}
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {project.name}
          </h1>

          {/* Project Information */}
          
<div className="mt-6 grid grid-cols-1 gap-4 min-[450px]:grid-cols-2 md:grid-cols-3">

  {/* Category Card */}
  <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md">

    {/* Icon */}
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
      <FolderKanban size={24} />
    </div>

    {/* Content */}
    <div className="min-w-0">
      <p className="text-sm font-semibold text-gray-500">
        Category
      </p>

      <p className="mt-1 truncate font-semibold text-gray-900">
        {project.category}
      </p>
    </div>

  </div>


  {/* Location Card */}
  <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md">

    {/* Icon */}
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
      <MapPin size={24} />
    </div>

    {/* Content */}
    <div className="min-w-0">
      <p className="text-sm font-semibold text-gray-500">
        Location
      </p>

      <p className="mt-1 truncate font-semibold text-gray-900">
        {project.location}
      </p>
    </div>

  </div>


  {/* Completion Year Card */}
  <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md">

    {/* Icon */}
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
      <CalendarDays size={24} />
    </div>

    {/* Content */}
    <div className="min-w-0">
      <p className="text-sm font-semibold text-gray-500">
        Completion Year
      </p>

      <p className="mt-1 font-semibold text-gray-900">
        {project.year}
      </p>
    </div>

  </div>

</div>



          {/* Short Description */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Project Description
            </h2>

            <p className="mt-3 text-base leading-8 text-gray-600">
              {project.shortDescription}
            </p>
          </div>

          
            

            
{/* Long Description */}
<div className="mt-8">
  <h2 className="text-3xl font-bold text-gray-900">
    About This Project
  </h2>

  <div className="mt-4 space-y-5">
    {project.longDescription
      .trim()
      .split(/\n\s*\n/)
      .map((paragraph, index) => (
        <p
          key={index}
          className="text-base leading-6 text-gray-600"
        >
          {paragraph.trim()}
        </p>
      ))}
  </div>
</div>
  </div>

          {/* Previous & Next Buttons */}
          <div className="mt-12 flex flex-col gap-4 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">

            {/* Previous Button */}
            <button
              onClick={() =>
                previousProject &&
                navigate(`/projects/${previousProject.id}`)
              }
              disabled={!previousProject}
              className={`w-full rounded-lg px-6 py-3 font-semibold transition sm:w-auto ${
                previousProject
                  ? "bg-gray-900 text-white hover:bg-gray-700"
                  : "cursor-not-allowed bg-gray-200 text-gray-400"
              }`}
            >
              ← Previous
            </button>

            {/* Project Counter */}
            

            {/* Next Button */}
            <button
              onClick={() =>
                nextProject &&
                navigate(`/projects/${nextProject.id}`)
              }
              disabled={!nextProject}
              className={`w-full rounded-lg px-6 py-3 font-semibold transition sm:w-auto ${
                nextProject
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "cursor-not-allowed bg-gray-200 text-gray-400"
              }`}
            >
              Next →
            </button>

          </div>

        </div>
      </div>
   
  );
}

export default ProjectDetails;
