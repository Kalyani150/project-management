
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function ProjectCard({ project }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <div className="rounded-xl bg-white p-4 shadow-md">
       
      <img
        src={project.image}
        alt={project.name}
        className="h-48 w-full rounded-lg object-cover"
      />
      
      <h2 className="mt-5 text-xl font-bold text-gray-900">
        {project.name}
      </h2>

      <p className="text-gray-600">
        {project.category}
      </p>

      <p className="text-gray-600">
         {project.location}
      </p>

      <p className="text-gray-600">
         {project.year}
      </p>

      <p className="mt-2 text-gray-700">
        {project.shortDescription}
      </p>

      <p className="mt-2 line-clamp-2 text-gray-400">
        {project.longDescription}
      </p>

      <Link
  to="/projects/1"
  className="mt-5 inline-block w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-center font-medium text-white transition hover:bg-blue-700 sm:w-auto"
>
  View Details
</Link>
    </div>
  );
}

export default ProjectCard;

