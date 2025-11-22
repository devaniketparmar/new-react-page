import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { navbarData } from "../../data/navbarData";

const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle Sticky Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Handle Body Scroll Lock when Mobile Menu is Open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (sectionId) => {
    setIsMobileMenuOpen(false); // Close mobile menu on click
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

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className={`navbar ${isSticky ? "sticky" : ""}`}>
        <div className="navbar-container">
          <div className="navbar-left">
            <div className="logo-container">
              <img src={navbarData.logo.logoPath} alt="Logo" style={{ filter: "brightness(0) invert(1)" }} />
            </div>
            <h2 className="logo-text">{navbarData.logo.text}</h2>
          </div>

          {/* Desktop Navigation */}
          <ul className="nav-links desktop-nav">
            {navbarData.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>

          <button className="appointment-btn desktop-btn" onClick={() => window.open('https://www.moego.pet/pet-grooming-software', '_blank')}>{navbarData.buttonText}</button>

          {/* Mobile Menu Toggle Button (Hamburger) */}
          <div className="mobile-menu-icon" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6 6L18 18" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12H21" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 6H21" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 18H21" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? "open" : ""}`} onClick={toggleMobileMenu}>
        <div className={`mobile-menu-content ${isMobileMenuOpen ? "open" : ""}`} onClick={(e) => e.stopPropagation()}>
          {
            !isSticky && (
              <div className="mobile-menu-header">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div className="logo-container">
                    <img src={navbarData.logo.logoPath} alt="Logo" style={{ filter: "brightness(0) invert(1)" }} />
                  </div>
                  <h2 className="logo-text">{navbarData.logo.text}</h2>
                </div>
                <div className="close-icon" onClick={toggleMobileMenu}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6 6L18 18" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>)
          }
          <ul className="mobile-nav-links">
            {navbarData.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
          <button className="appointment-btn mobile-btn" onClick={() => window.open('https://www.moego.pet/pet-grooming-software', '_blank')}>{navbarData.buttonText}</button>
        </div>
      </div>
    </>
  );
};

export default Navbar;