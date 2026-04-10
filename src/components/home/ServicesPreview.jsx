import React from 'react';
import { Link } from 'react-router';

const ServicesPreview = () => {
    const services = ["Figma to React", "Landing Pages", "Responsive Websites"];
    return (
        <section className="text-center">

            <h2 className="text-2xl font-bold mb-6">Services</h2>

            <div className="grid md:grid-cols-3 gap-6">
                {services.map((s, i) => (
                    <div key={i} className="p-6 bg-base-200 rounded-xl">
                        {s}
                    </div>
                ))}
            </div>

            <Link to="/services" className="link link-primary mt-4 inline-block">
                View All →
            </Link>

        </section>
    );
};

export default ServicesPreview;