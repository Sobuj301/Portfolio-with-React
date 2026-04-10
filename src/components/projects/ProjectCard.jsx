const ProjectCard = ({ project, setSelected }) => {
  return (
    <div className="bg-base-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">

      <img
        src={project.image}
        alt={project.title}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">
        <h2 className="font-semibold">{project.title}</h2>

        <p className="text-sm opacity-70 mt-1">
          {project.category}
        </p>

        <button
          onClick={() => setSelected(project)}
          className="btn btn-primary btn-sm mt-3 w-full"
        >
          View Details
        </button>
      </div>

    </div>
  );
};

export default ProjectCard;