import React from 'react';
import '../Footer/Footer.css';
import { footerData } from '../../data/footerData';

const Footer = () => {
    const { copyright, builtBy, links, policies, logoPath } = footerData;

    const handleNavClick = (sectionId) => {
        // setIsMobileMenuOpen(false); // Close mobile menu on click
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 70;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };


    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-left">
                    {/* <span className="copyright">{copyright}</span> */}
                    <div className="footer-logo-container">
                        <img src={logoPath} alt="Logo" style={{ filter: "brightness(0) invert(1)" }} />
                    </div>
                    <span className="built-by">{builtBy}</span>
                </div>

                <div className="footer-right">
                    <div className="footer-links">
                        {links.map((link, index) => (
                            <a href={link.href} onClick={(e) => {
                                e.preventDefault();
                                handleNavClick(link.id);
                            }}>{link.text}</a>
                        ))}
                    </div>
                    <div className="footer-policies">
                        {policies.map((policy, index) => (
                            <a key={index} href={policy.href}>{policy.text}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;