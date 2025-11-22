import React from 'react';
import './Sec_4.css';
import { featuresData } from '../../data/featuresData';

const Sec_4 = () => {
    return (
        <section
            className="video-section"
            style={{ backgroundImage: `url(${featuresData.backgroundImage})` }}
        >
            <div className='video-container'>
                {/* TEXT CONTENT - TOP */}
                <div className='video-text-content'>
                    <div className="quote-icon">
                        <span>◆ {featuresData.tag}</span>
                    </div>
                    <h2 className="video-title">
                        {featuresData.titleTop} <br />
                        <span className="highlight">{featuresData.titleBottom}</span>
                    </h2>

                    <p className="video-description">
                        {featuresData.description}
                    </p>
                </div>

                {/* VIDEO - BOTTOM */}
                <div className='video-player-container'>
                    <div className="video-wrapper">
                        <video
                            className="video-player"
                            controls
                        >
                            <source src={featuresData.video.source} type="video/mp4" />
                        </video>
                        {/* <img src={featuresData.videoThumbnail} alt="Video Thumbnail" /> */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Sec_4;