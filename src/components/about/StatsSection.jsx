const StatsSection = () => {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 text-center">

      <div className="bg-base-200 p-6 rounded-xl">
        <h2 className="text-2xl font-bold">10+</h2>
        <p>Projects</p>
      </div>

      <div className="bg-base-200 p-6 rounded-xl">
        <h2 className="text-2xl font-bold">5+</h2>
        <p>Clients</p>
      </div>

      <div className="bg-base-200 p-6 rounded-xl">
        <h2 className="text-2xl font-bold">1+</h2>
        <p>Year Experience</p>
      </div>

      <div className="bg-base-200 p-6 rounded-xl">
        <h2 className="text-2xl font-bold">100%</h2>
        <p>Dedication</p>
      </div>

    </section>
  );
};

export default StatsSection;