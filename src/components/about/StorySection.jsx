const StorySection = () => {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center px-4">

      <div>
        <h2 className="text-2xl font-bold mb-4">My Journey</h2>

        <p className="opacity-70 leading-relaxed">
          I started my web development journey with curiosity about how websites
          work. Over time, I learned HTML, CSS, JavaScript and now specialize in React.
          I love building clean and scalable UI systems.
        </p>
      </div>

      <div className="bg-base-200 p-6 rounded-xl">
        <h3 className="font-semibold">Quick Info</h3>
        <ul className="mt-3 space-y-2 text-sm opacity-80">
          <li>📍 Location: Bangladesh</li>
          <li>💼 Role: Frontend Developer</li>
          <li>⚡ Focus: React & Tailwind</li>
        </ul>
      </div>

    </section>
  );
};

export default StorySection;