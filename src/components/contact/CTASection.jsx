import { Link } from "react-router";

const CTASection = () => {
    return (
        <section className="text-center py-10 bg-base-200 rounded-xl mx-4">

            <h2 className="text-2xl font-bold">
                Let’s Work Together 🚀
            </h2>

            <p className="opacity-70 mt-2">
                I’m available for freelance work and collaborations.
            </p>

            <Link to="/contact">
                <button className="btn btn-primary mt-4">
                    Hire Me
                </button></Link>

        </section>
    );
};

export default CTASection;