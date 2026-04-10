import ProjectCard from "./ProjectCard";

const ProjectGrid = ({ projects, setSelected }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">

      {projects.length === 0 && (
        <p className="text-center col-span-full opacity-70">
          No projects found
        </p>
      )}

      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          setSelected={setSelected}
        />
      ))}

    </div>
  );
};

export default ProjectGrid;