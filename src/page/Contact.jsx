import React from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactFrom';
import CTASection from '../components/contact/CTASection';

const Contact = () => {
    return (
        <div className="space-y-20">

            <ContactHero />

            <div className="grid md:grid-cols-2 gap-10 px-4">
                <ContactInfo />
                <ContactForm />
            </div>

            <CTASection />

        </div>
    );
};

export default Contact;