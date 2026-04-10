const SkillsSummary = () => {
  const skills = ["React", "Tailwind", "JavaScript", "API", "Figma", "Git"];

  return (
    <section className="px-4 text-center">

      <h2 className="text-2xl font-bold mb-6">Skills</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="bg-base-200 p-3 rounded-lg hover:shadow-md transition"
          >
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
};

export default SkillsSummary;