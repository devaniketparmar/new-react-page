import React from 'react';
import './UIShape.css';

const UIShape = ({ className }) => {
    return (
        <div className={`ui-shape-wrapper ${className || ''}`}>
            <svg
                viewBox="0 0 200 200"
                xmlns="http://www.w3.org/2000/svg"
                className="ui-shape-svg"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="shapeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#506052', stopOpacity: 0.2 }} />
                        <stop offset="100%" style={{ stopColor: '#506052', stopOpacity: 0.05 }} />
                    </linearGradient>
                </defs>
                <path
                    fill="url(#shapeGradient)"
                    d="M45.7,-76.3C58.9,-69.3,69.1,-55.6,76.3,-40.8C83.5,-26,87.6,-10.2,85.6,4.8C83.6,19.8,75.4,34,65.3,46.3C55.2,58.6,43.1,69,29.6,74.6C16.1,80.2,1.2,81,-12.6,78.3C-26.4,75.6,-39.1,69.4,-50.3,60.3C-61.5,51.2,-71.2,39.2,-77.1,25.5C-83,11.8,-85.1,-3.6,-80.8,-17.6C-76.5,-31.6,-65.8,-44.2,-53.6,-51.6C-41.4,-59,-27.7,-61.2,-14.2,-63.8C-0.7,-66.4,12.8,-69.4,26.3,-72.4L45.7,-76.3Z"
                    transform="translate(100 100)"
                />
            </svg>
        </div>
    );
};

export default UIShape;
