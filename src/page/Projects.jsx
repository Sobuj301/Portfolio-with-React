import { useState } from "react";
import ProjectsHero from "../components/projects/ProjectsHero";
import ProjectControls from "../components/projects/ProjectControls";
import ProjectGrid from "../components/projects/ProjectsGrid";
import ProjectModal from "../components/projects/ProjectsModal";


const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-commerce UI",
      category: "react",
      image: "https://via.placeholder.com/400",
      live: "#",
      github: "#",
      desc: "Modern ecommerce UI with React and Tailwind",
    },
    {
      id: 2,
      title: "Landing Page",
      category: "html",
      image: "https://via.placeholder.com/400",
      live: "#",
      github: "#",
      desc: "Responsive landing page design",
    },
    {
      id: 3,
      title: "Dashboard App",
      category: "react",
      image: "https://via.placeholder.com/400",
      live: "#",
      github: "#",
      desc: "Admin dashboard with charts",
    },
  ];

  const filtered = projects.filter((p) => {
    const matchCategory =
      filter === "all" || p.category === filter;

    const matchSearch = p.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-16">

      <ProjectsHero />

      <ProjectControls
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
      />

      <ProjectGrid projects={filtered} setSelected={setSelected} />

      {selected && (
        <ProjectModal project={selected} setSelected={setSelected} />
      )}

    </div>
  );
};

export default Projects;