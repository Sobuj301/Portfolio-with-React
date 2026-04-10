import React from 'react';
import { Link } from 'react-router';

const HeroSection = () => {
    return (
        <section className="text-center py-20">

            <h1 className="text-4xl md:text-6xl font-bold">
                Hi, I’m <span className="text-primary">Mr Green</span>
            </h1>

            <p className="mt-4 text-lg opacity-80">
                Frontend Developer | React & Tailwind Specialist
            </p>

            <div className="mt-6 flex justify-center gap-4">
                <Link className="btn btn-primary">Hire Me</Link>
                <Link to="/projects" className="btn btn-outline">Projects</Link>
            </div>

        </section>
    );
};

export default HeroSection;