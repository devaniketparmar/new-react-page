import React from "react";
import "./About.css";
import { aboutSectionData } from "../../data/aboutSectionData";

const About = () => {
  return (
    <section
      className="about-section"
      style={{ backgroundImage: `url(${aboutSectionData.backgroundImage})` }}
      id="about"
    >
      <div className="about-container">
        <div className="about-content-wrapper">
          {/* LEFT SIDE */}
          <div className="about-left">
            <div className="quote-icon">
              <span>◆ {aboutSectionData.tag}</span>
            </div>

            <h2 className="about-title">
              {aboutSectionData.title}
            </h2>

            <p className="about-description">
              {aboutSectionData.description}
            </p>

            <div className="about-divider"></div>
          </div>

          {/* RIGHT SIDE STATS */}
          <div className="stats-wrapper">
            {aboutSectionData.stats.map((stat, index) => (
              <div className="stat-item" key={index}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;