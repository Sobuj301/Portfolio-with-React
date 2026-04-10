const SkillLevel = () => {
  const skills = [
    { name: "React", level: "90%" },
    { name: "JavaScript", level: "85%" },
    { name: "Tailwind", level: "95%" },
  ];

  return (
    <section className="px-4 max-w-3xl mx-auto">

      <h2 className="text-2xl font-bold text-center mb-6">
        Skill Levels
      </h2>

      <div className="space-y-4">

        {skills.map((skill, i) => (
          <div key={i}>
            <div className="flex justify-between text-sm mb-1">
              <span>{skill.name}</span>
              <span>{skill.level}</span>
            </div>

            <div className="w-full bg-base-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full"
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}

      </div>

    </section>
  );
};

export default SkillLevel;