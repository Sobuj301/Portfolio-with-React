const ToolsSection = () => {
  const tools = ["Git", "GitHub", "VS Code", "Figma", "Vite"];

  return (
    <section className="px-4 text-center">

      <h2 className="text-2xl font-bold mb-6">Tools & Workflow</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {tools.map((tool, i) => (
          <div key={i} className="bg-base-200 p-4 rounded-xl">
            {tool}
          </div>
        ))}
      </div>

    </section>
  );
};

export default ToolsSection;