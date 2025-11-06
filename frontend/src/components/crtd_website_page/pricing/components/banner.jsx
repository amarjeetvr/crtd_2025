import React from 'react';
import '../styles/Banner.css';

const Banner = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            window.scrollTo({
                top: element.offsetTop,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="crtd-banner-container">
            <div className="crtd-banner-content-wrapper">
                <h2 className="crtd-banner-heading">Ready to transform your hiring
                    process?</h2>
                <p className="crtd-banner-description">
                    Join hundreds of companies that trust CRTD Technologies for their fresher
                    recruitment needs.
                </p>
                <div className="crtd-banner-button-group">
                    <button
                        className="crtd-banner-primary-btn"
                        onClick={() => scrollToSection('contact-form')}
                    >
                        Contact Us Today
                    </button>
                    <button
                        className="crtd-banner-secondary-btn"
                        onClick={() => scrollToSection('pricing-section')}
                    >
                        View Pricing
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Banner;