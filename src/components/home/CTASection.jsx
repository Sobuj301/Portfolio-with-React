import React from 'react';
import { Link } from 'react-router';

const CTASection = () => {
    return (
        <section className="text-center py-10 bg-base-200 rounded-xl">

            <h2 className="text-2xl font-bold">Let’s Work Together</h2>

            <p className="opacity-70 mt-2">
                I am available for freelance projects.
            </p>

            <Link to="/contact" className="btn btn-primary mt-4">
                Hire Me
            </Link>

        </section>
    );
};

export default CTASection;