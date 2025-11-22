// import React, { useState } from 'react';
// import './Sec_5.css';
// import Data from '../../utils/Data';
// import image from '../../assets/images/pet-1.png'

// const Sec_5 = () => {
//     const [activeTab, setActiveTab] = useState(0);

//     const packages = Data.packages.cards;
//     console.log(packages)

//     return (
//         <section className="packages-section">
//             <div className='packages-container'>
//                 {/* SECTION HEADER */}
//                 <div className='packages-header'>
//                     <h2 className="packages-title">
//                         Tailored packages <br />
//                         <span className="highlight">for every pet</span>
//                     </h2>

//                     <p className="packages-subtitle">
//                         Whether your pet needs a quick refresh or a full spa day, we've got the perfect package to suit their needs.
//                     </p>
//                 </div>

//                 {/* TAB MENU */}
//                 {/* <div className='tab-menu'>
//                     {packages.map((pkg, index) => (
//                         <button
//                             key={index}
//                             className={`tab-button ${activeTab === index ? 'active' : ''}`}
//                             onClick={() => setActiveTab(index)}
//                         >
//                             {pkg.title}
//                         </button>
//                     ))}
//                 </div> */}


//                 <div className='tab-menu'>
//                     <div className='sub-tab-menu'>
//                         {packages.map((item, index) => (
//                             <div className='menu-item-main'>
//                                 <div className={activeTab === index ? 'menu-item-active' : 'menu-item-sub'}>
//                                     <button
//                                         key={index}
//                                         className={`tab-button ${activeTab === index ? 'active' : ''}`}
//                                         onClick={() => setActiveTab(index)}
//                                     >
//                                         {/* <span className="tab-icon">{item.icon}</span> */}
//                                         <span className="tab-text">{item.title}</span>
//                                     </button>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* TAB CONTENT */}
//                 <div className='tab-content'>
//                     <div className='package-image'>
//                         <img
//                             // src={'packages[activeTab].image'}
//                             src={`${image}`}
//                             alt={packages[activeTab].title}
//                             className="package-img"
//                         />
//                     </div>
//                     {/* LEFT SIDE - PACKAGE DETAILS */}
//                     <div className='package-details'>
//                         <div className="package-card">
//                             <div className="card-price">$80</div>

//                             <h3 className="card-title">{packages[activeTab].title}</h3>

//                             <ul className="package-features">
//                                 {packages[activeTab].features.map((feature, featureIndex) => (
//                                     <li key={featureIndex} className="feature-item">
//                                         {feature}
//                                     </li>
//                                 ))}
//                             </ul>

//                             <button className="book-now-btn">↪ Book Now</button>
//                         </div>

//                     </div>

//                     {/* RIGHT SIDE - PACKAGE IMAGE */}

//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Sec_5;



//updated


import React, { useState } from 'react';
import './Sec_5.css';
import { servicesData } from '../../data/servicesData';

const Sec_5 = () => {
    const [activeTab, setActiveTab] = useState(0);

    const { packages } = servicesData;
    const cards = packages.cards;

    return (
        <section className="packages-section">
            <div className='packages-container'>
                {/* SECTION HEADER */}
                <div className='packages-header'>
                    <h2 className="packages-title">
                        {packages.titleTop} <br />
                        <span className="highlight">{packages.titleBottom}</span>
                    </h2>

                    <p className="packages-subtitle">
                        {packages.subtitle}
                    </p>
                </div>

                {/* TAB MENU */}
                <div className='tab-menu'>
                    <div className='sub-tab-menu'>
                        {cards.map((item, index) => (
                            <div key={index} className='menu-item-main'>
                                <div className={activeTab === index ? 'menu-item-active' : 'menu-item-sub'}>
                                    <button
                                        className={`tab-button ${activeTab === index ? 'active' : ''}`}
                                        onClick={() => setActiveTab(index)}
                                    >
                                        <span className="tab-text">{item.title}</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* TAB CONTENT */}
                <div className='tab-content'>
                    {/* PACKAGE IMAGE */}
                    <div className='package-image'>
                        <img
                            src={cards[activeTab].image}
                            alt={cards[activeTab].title}
                            className="package-img"
                        />
                    </div>

                    {/* PACKAGE DETAILS */}
                    <div className='package-details'>
                        <div className="package-card">
                            <div className="card-price">${cards[activeTab].price}</div>

                            <h3 className="card-title">{cards[activeTab].title}</h3>

                            <ul className="package-features">
                                {cards[activeTab].features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="feature-item">
                                        <span className="checkbox">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className="book-now-btn" onClick={() => window.open('https://www.moego.pet/', '_blank')}>↪ {cards[activeTab].buttonText}</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Sec_5;