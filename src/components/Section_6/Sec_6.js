import React from 'react';
import './Sec_6.css';
import { servicesData } from '../../data/servicesData';

const Sec_6 = () => {
    const { aLaCarte } = servicesData;
    const services = aLaCarte.items;

    return (
        <section className="custom-services-section" id='services'>
            <div className="services-container">
                {/* HEADER */}
                <div className="services-header">
                    <div className="quote-icon">
                        <span>◆ {aLaCarte.tag}</span>
                    </div>
                    <h1 className="services-main-title">
                        <span style={{ color: "#4a5e54" }}>{aLaCarte.titleTop}</span> {aLaCarte.anotherTitleTop} <br /> {aLaCarte.titleBottom}
                    </h1>
                    <p className="services-subtitle">
                        {aLaCarte.subtitle}
                    </p>
                </div>

                {/* SERVICES GRID */}
                <div className="services-grid">
                    {services.map((service) => (
                        <div key={service.id} className="service-card">
                            <div className='header-icon'>
                                <img src={service.icon} alt="icon" />
                            </div>
                            <div className="service-header">
                                <h3 className="service-title">{service.title}</h3>
                                <span className="service-price">{service.price}</span>
                            </div>
                            <p className="service-description">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* BOOK APPOINTMENT BUTTON */}
                <div className="appointment-section">
                    <button className="book-appointment-btn" onClick={() => window.open('https://www.moego.pet/', '_blank')}>
                        {aLaCarte.buttonText}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Sec_6;