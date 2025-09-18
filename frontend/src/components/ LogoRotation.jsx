import React from 'react';
import './css/Home.css';

// import Google from './img/Google.png';
// import Microsoft from './img/Microsoft.png';
// import Alibaba from './img/Alibaba.png';
// import Amazon from './img/Amazon.png';
// import FlipKart from './img/Flipkart.png';
// import Tesla from './img/Tesla.png';

function  LogoRotation() {

     
//     // Duplicate logos  but here is not img for now
//   const duplicatedLogos = [...logos, ...logos];
  
//   const logos = [
//     { id: 1, name: 'Google', /* src: Google */ },
//     { id: 2, name: 'Microsoft', /* src: Microsoft */ },
//     { id: 3, name: 'Alibaba', /* src: Alibaba */ },
//     { id: 4, name: 'Amazon', /* src: Amazon */ },
//     { id: 5, name: 'FlipKart', /* src: FlipKart */ },
//     { id: 6, name: 'Tesla', /* src: Tesla */ },
//   ];


  const logos = [
    { id: 1, name: 'Google' },
    { id: 2, name: 'Microsoft' },
    { id: 3, name: 'Alibaba' },
    { id: 4, name: 'Amazon' },
    { id: 5, name: 'FlipKart' },
    { id: 6, name: 'Telsa' },
  ];

  // Duplicate the logo
  const duplicatedLogos = [...logos, ...logos];
 



  return (
    <>

   <div className="logo-marquee-section">
          <h3 className="marquee-title">Trusted by Industry Leaders</h3>
          <p className="marquee-subtitle">We partner with global brands to deliver exceptional results</p>
          
          <div className="marquee-container">
            <div className="marquee">
              {duplicatedLogos.map((logo, index) => (
                <div key={`${logo.id}-${index}`} className="logo-card">
                  <div className="logo-content">
                    <div className="logo-circle"></div>
                    <span className="logo-name">{logo.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

     
    
    
    </>
  )
}

export default  LogoRotation