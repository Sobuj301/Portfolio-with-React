import React from 'react';
import { Link } from 'react-router';

const SkillsPreview = () => {
     const skills = ["React", "Tailwind", "JavaScript", "API"];
    return (
        <section className="text-center">

            <h2 className="text-2xl font-bold mb-6">Skills</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {skills.map((skill, i) => (
                    <div key={i} className="p-4 bg-base-200 rounded-xl">
                        {skill}
                    </div>
                ))}
            </div>

            <Link to="/skills" className="link link-primary mt-4 inline-block">
                View All →
            </Link>

        </section>
    );
};

export default SkillsPreview;