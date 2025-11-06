import React from 'react';
import '../styles/HeroSection.css';
import { useNavigate } from 'react-router-dom';
import { ArrowBigLeft, ArrowRight } from 'lucide-react';

const HeroSection = () => {
    const navigate = useNavigate();

    const scrollToServices = () => {
        const servicesSection = document.getElementById('services-section');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="crtd-hero-container">
            <div className="crtd-hero-main-content">

                <h1 className="crtd-hero-main-title">
                <span className="block sm:inline">Building Future-Ready</span>{" "}
                <span className="block sm:inline">
                    <span className="crtd-hero-blue-highlight"></span>
                    <br className="hidden sm:block" />{" "}
                    <span className="crtd-hero-gradient-highlight">Teams & Talent</span>
                </span>
                </h1>

                <p className="crtd-hero-description-text">
                    {" "}
                    <br className="hidden md:block" />
                    Transforming aspiring graduates into professionals companies trust.{" "}
                    <br className="hidden md:block" />
                    {" "}
                </p>
                <div className="crtd-hero-button-group">
                    <button
                        className="crtd-hero-primary-btn"
                        onClick={scrollToServices}
                    >
                        <span>Explore Services </span>
                        <span className='pt-0.5'><ArrowRight size={20}/></span> 
                    </button>
                    <button
                        className="crtd-hero-secondary-btn"
                        onClick={() => navigate('/contact-Us')}
                    >
                        Contact Us
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;