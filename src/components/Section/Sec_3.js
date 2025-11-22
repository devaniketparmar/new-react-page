// javascript
import React from 'react';
import '../Section/Sec_3.css';
import { testimonialsData } from '../../data/testimonialsData';

const Sec_3 = () => {
    const testimonial = testimonialsData.featured;

    return (
        <section className="testimonial-section">
            <div className='testimonial-container'>
                <div className='testimonial-main'>
                    <div className='testimonial-left'>
                        <img src={testimonial.image} alt='section-image' className='sectionImage' />
                    </div>
                    <div className='testimonial-right'>
                        <div className="quote-icon">
                            <span>◆ {testimonial.tag}</span>
                        </div>

                        <blockquote className="testimonial-text">
                            "{testimonial.text}"
                        </blockquote>

                        <div className="rating">
                            {'★'.repeat(testimonial.rating)}
                        </div>

                        <div className="client-info">
                            <p className="client-name">{testimonial.author}</p>
                            <p className="client-relation">{testimonial.pet}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Sec_3;