import React from 'react';
import CTASection from '../components/skills/CTASection';
import SkillLevel from '../components/skills/SkillLevel';
import BackendSection from '../components/skills/BackendSection';
import ToolsSection from '../components/skills/ToolsSection';
import CoreSkills from '../components/skills/CoreSkills';
import SkillsHero from '../components/skills/SkillsHero';

const Skills = () => {
    return (
        <div className="space-y-20">
            <SkillsHero />
            <CoreSkills />
            <ToolsSection />
            <BackendSection />
            <SkillLevel />
            <CTASection />
        </div>
    );
};

export default Skills;