import React from 'react';
import { Link } from 'react-router';

const AboutPreview = () => {
    return (
        <section className="text-center max-w-2xl mx-auto">

            <h2 className="text-2xl font-bold mb-3">About Me</h2>

            <p className="opacity-70">
                I am a frontend developer focused on building modern UI with React.
            </p>

            <Link to="/about" className="link link-primary mt-3 inline-block">
                Read More →
            </Link>

        </section>
    );
};

export default AboutPreview;