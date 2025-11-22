import React from 'react';
import './Sec_8.css';
import { testimonialsData } from '../../data/testimonialsData';

const Sec_8 = () => {
    const { list } = testimonialsData;
    const testimonials = list.items;

    return (
        <section className='main-testimonial-section'>
            <div className="main-testimonial-container">
                {/* HEADER */}
                <div className="main-testimonial-header">
                    <div className="quote-icon">
                        <span>◆ {list.tag}</span>
                    </div>

                    <h1 className="main-testimonial-main-title">
                        {list.titleTop} <br /> <span className="highlight">{list.titleBottom}</span>
                    </h1>
                </div>

                {/* TESTIMONIALS GRID */}
                <div className="testimonials-grid">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="testimonial-card">
                            <div className="testimonial-content">
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <div className='testimonial-image'>
                                    <img
                                        src={testimonial.image}
                                        alt={'User Image'}
                                        loading="lazy"
                                    />
                                    <p className="testimonial-author">— {testimonial.author}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Sec_8;