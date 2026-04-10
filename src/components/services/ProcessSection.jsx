const ProcessSection = () => {
  const steps = [
    "Discuss Requirements",
    "Design & Planning",
    "Development",
    "Delivery",
  ];

  return (
    <section className="px-4 text-center">

      <h2 className="text-2xl font-bold mb-6">My Process</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {steps.map((step, i) => (
          <div key={i} className="bg-base-200 p-4 rounded-xl">
            {step}
          </div>
        ))}

      </div>

    </section>
  );
};

export default ProcessSection;