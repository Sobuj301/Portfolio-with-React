const CoreSkills = () => {
  const skills = ["React", "JavaScript", "HTML", "CSS", "Tailwind"];

  return (
    <section className="px-4 text-center">

      <h2 className="text-2xl font-bold mb-6">Core Skills</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {skills.map((skill, i) => (
          <div key={i} className="bg-base-200 p-4 rounded-xl hover:shadow-md">
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
};

export default CoreSkills;