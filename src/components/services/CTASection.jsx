import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="text-center py-10 bg-base-200 rounded-xl mx-4">

      <h2 className="text-2xl font-bold">
        Ready to Start Your Project?
      </h2>

      <p className="opacity-70 mt-2">
        Let’s build something amazing together.
      </p>

      <Link to="/contact" className="btn btn-primary mt-4">
        Contact Me
      </Link>

    </section>
  );
};

export default CTASection;