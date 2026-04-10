import React from 'react';
import AboutHero from '../components/about/AboutHero';
import StorySection from '../components/about/StorySection';
import SkillsSummary from '../components/about/SkillsSummary';
import WorkStyle from '../components/about/WorkStyle';
import StatsSection from '../components/about/StatsSection';
import CTASection from '../components/about/CTASection';

const About = () => {
    return (
        <div className="space-y-20">

            <AboutHero />
            <StorySection />
            <SkillsSummary />
            <WorkStyle />
            <StatsSection />
            <CTASection />

        </div>
    );
};

export default About;