const ProjectModal = ({ project, setSelected }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">

      <div className="bg-base-100 rounded-xl max-w-lg w-full p-6 relative">

        <button
          onClick={() => setSelected(null)}
          className="absolute top-2 right-2 btn btn-sm"
        >
          ✕
        </button>

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover rounded"
        />

        <h2 className="text-xl font-bold mt-4">
          {project.title}
        </h2>

        <p className="opacity-70 mt-2">
          {project.desc}
        </p>

        <div className="flex gap-3 mt-4">
          <a href={project.live} className="btn btn-primary btn-sm w-full">
            Live
          </a>
          <a href={project.github} className="btn btn-outline btn-sm w-full">
            GitHub
          </a>
        </div>

      </div>

    </div>
  );
};

export default ProjectModal;