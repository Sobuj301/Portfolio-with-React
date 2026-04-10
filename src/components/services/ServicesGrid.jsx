const ServicesGrid = () => {
  const services = [
    {
      title: "Figma to React",
      desc: "Convert Figma design into pixel-perfect React app",
    },
    {
      title: "Landing Page",
      desc: "High-converting responsive landing pages",
    },
    {
      title: "Responsive Website",
      desc: "Fully responsive website for all devices",
    },
  ];

  return (
    <section className="px-4">

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {services.map((s, i) => (
          <div
            key={i}
            className="bg-base-200 p-6 rounded-xl shadow-sm hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{s.title}</h2>
            <p className="mt-2 text-sm opacity-70">{s.desc}</p>

            <button className="btn btn-primary btn-sm mt-4">
              Hire Me
            </button>
          </div>
        ))}

      </div>

    </section>
  );
};

export default ServicesGrid;