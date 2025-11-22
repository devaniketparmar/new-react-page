import React from 'react';
import './Sec_7.css';
import { portfolioData } from '../../data/portfolioData';

const Sec_7 = () => {
    const { images, tag, titleTop, titleBottom, subtitle } = portfolioData;

    // Duplicate images to create seamless loop (2 sets for animation)
    const duplicatedImages = [...images, ...images];

    return (
        <section className="transformation-section" id='gallery'>
            <div className="transformation-container">
                {/* HEADER */}
                <div className="transformation-header">
                    <div className="quote-icon">
                        <span>◆ {tag}</span>
                    </div>

                    <h1 className="transformation-main-title">
                        {titleTop}<br /> <span className="highlight">{titleBottom}</span>
                    </h1>

                    <p className="transformation-subtitle">
                        {subtitle}
                    </p>
                </div>

                {/* IMAGE SLIDER - FULL SCREEN WIDTH */}
                <div className="slider-wrapper">
                    <div className="image-slider">
                        {duplicatedImages.map((image, index) => (
                            <div className='slider-card-main' key={index}>
                                <div className="slider-card">
                                    <img
                                        src={image}
                                        alt={`Pet transformation ${(index % images.length) + 1}`}
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Sec_7;