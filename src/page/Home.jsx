import React from 'react';
import CTASection from '../components/home/CTASection';
import ServicesPreview from '../components/home/ServicesPreview';
import ProjectsPreview from '../components/home/ProjectsPreview';
import SkillsPreview from '../components/home/SkillsPreview';
import AboutPreview from '../components/home/AboutPreview';
import HeroSection from '../components/home/HeroSection';

const Home = () => {
    return (
        <div className="space-y-16">
            <HeroSection />
            <AboutPreview />
            <SkillsPreview />
            <ProjectsPreview />
            <ServicesPreview />
            <CTASection />
        </div>
    );
};

export default Home;