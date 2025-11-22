import React, { useState } from 'react';
import './Sec_9.css';
import { faqData } from '../../data/faqData';
import UIShape from '../UIShape/UIShape';

const Sec_9 = () => {
    const [activeIndex, setActiveIndex] = useState(null);
    const { image, titleTop, titleMiddle, titleBottom, items, callIcon } = faqData;

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq-section" id='faqs'>
            <div className="faq-container">
                <div className='faq-flex'>
                    <div className='faq-left'>
                        <UIShape className="faq-shape" />
                        <img
                            src={image}
                            alt={'Faq Image'}
                            loading="lazy"
                            className='faq-left-img'
                        />
                        <div className="call-icon-wrapper">
                            <div className="call-shape">
                                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                                    <img src={callIcon} alt="camera" className="camera-icon" />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className='faq-right'>
                        {/* HEADER */}
                        <div className="faq-header">
                            <h1 className="faq-main-title">
                                {titleTop} <br /> {titleMiddle} <span className="highlight">{titleBottom}</span>
                            </h1>
                        </div>

                        {/* FAQ LIST */}
                        <div className="faq-list">
                            {items.map((faq, index) => (
                                <div key={index} className="faq-item">
                                    <div
                                        className="faq-question"
                                        onClick={() => toggleFAQ(index)}
                                    >
                                        <div className="faq-question-content">
                                            <span className={`toggle-icon ${activeIndex === index ? 'expanded' : ''}`}>
                                                <svg
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 16 16"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    {activeIndex === index ? (
                                                        <path
                                                            d="M3 8H13"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                        />
                                                    ) : (
                                                        <path
                                                            d="M8 3V13M3 8H13"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                        />
                                                    )}
                                                </svg>
                                            </span>
                                            <span className="faq-text">{faq.question}</span>
                                        </div>
                                    </div>
                                    <div className={`faq-answer ${activeIndex === index ? 'active' : ''}`}>
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Sec_9;