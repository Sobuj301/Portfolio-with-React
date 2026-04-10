const BackendSection = () => {
  const backend = ["REST API", "JSON", "Fetch API", "Axios"];

  return (
    <section className="px-4 text-center">

      <h2 className="text-2xl font-bold mb-6">Backend & API</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {backend.map((item, i) => (
          <div key={i} className="bg-base-200 p-4 rounded-xl">
            {item}
          </div>
        ))}
      </div>

    </section>
  );
};

export default BackendSection;