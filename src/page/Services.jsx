import React from 'react';
import ServicesHero from '../components/services/ServicesHero';
import ServicesGrid from '../components/services/ServicesGrid';
import ProcessSection from '../components/services/ProcessSection';
import PricingSection from '../components/services/PricingSection';
import CTASection from '../components/home/CTASection';

const Services = () => {
    return (
        <div className="space-y-20">

            <ServicesHero />
            <ServicesGrid />
            <ProcessSection />
            <PricingSection />
            <CTASection />

        </div>
    );
};

export default Services;