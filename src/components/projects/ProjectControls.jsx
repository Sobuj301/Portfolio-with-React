const ProjectControls = ({ filter, setFilter, search, setSearch }) => {
  const filters = ["all", "react", "html"];

  return (
    <div className="flex flex-col md:flex-row justify-between gap-4 px-4">

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`btn btn-sm capitalize ${
              filter === f ? "btn-primary" : "btn-outline"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search project..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input input-bordered input-sm w-full md:w-64"
      />

    </div>
  );
};

export default ProjectControls;