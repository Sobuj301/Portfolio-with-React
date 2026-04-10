import React from 'react';
import { Link } from 'react-router';

const ProjectsPreview = () => {
    return (
        <section className="text-center">

            <h2 className="text-2xl font-bold mb-6">Featured Projects</h2>

            <div className="grid md:grid-cols-3 gap-6">

                {[1, 2, 3].map((item) => (
                    <div key={item} className="card bg-base-200">
                        <div className="card-body">
                            <h3>Project {item}</h3>
                        </div>
                    </div>
                ))}

            </div>

            <Link to="/projects" className="link link-primary mt-4 inline-block">
                View All →
            </Link>

        </section>
    );
};

export default ProjectsPreview;