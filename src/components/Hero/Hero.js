import React from "react";
import "./Hero.css";
import { heroSectionData } from "../../data/heroSectionData";
import UIShape from "../UIShape/UIShape";

const Hero = () => {
    const { titleTop, titleMiddle, anotherTitleBottom, titleBottom, description, primaryButton, stats, images } = heroSectionData;

    return (
        <section className="hero-section">
            <div className="hero-container">
                {/* LEFT SECTION */}
                <div className="hero-left">
                    <h1 className="hero-title">
                        {titleTop} <br />
                        {titleMiddle} <br />
                        <span className="highlight">{titleBottom}</span> <br />
                        <span className="highlight">{anotherTitleBottom}</span>
                    </h1>

                    <p className="hero-subtext">
                        {description}
                    </p>

                    {/* <div className="hero-divider"></div> */}

                    <button className="hero-btn" onClick={() => window.open('https://www.moego.pet/', '_blank')}>{primaryButton}</button>
                </div>

                {/* RIGHT SECTION */}
                <div className="hero-right">
                    <UIShape className="hero-shape" />
                    <div className="image-wrapper">
                        <img src={images.heroDog} alt="Dog" className="hero-image" />

                        {/* FLOATING CAMERA ICON - Top Right with custom shape */}
                        <div className="camera-icon-wrapper">
                            <div className="camera-shape">
                                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                                    <img src={images.cameraIcon} alt="camera" className="camera-icon" />
                                </a>
                            </div>
                        </div>

                        {/* PETS AVATAR GROUP - Bottom Left with custom shape */}
                        <div className="avatar-box">
                            <div className="avatar-shape">
                                <div className="avatar-group">
                                    {images.avatars.map((pet, index) => (
                                        <img
                                            key={index}
                                            src={pet}
                                            alt={`pet${index + 1}`}
                                            className="avatar"
                                        />
                                    ))}
                                </div>
                                <span className="avatar-text">{stats.happyPets}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;