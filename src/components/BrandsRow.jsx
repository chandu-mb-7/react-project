import React, { useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./BrandsRow.css";

const brands = [
   
  { img: "https://images.meesho.com/images/marketing/1759496576624.webp" },
  { img: "https://images.meesho.com/images/marketing/1758186984378.webp" },
   { img:"https://images.meesho.com/images/marketing/1758187096687.webp"},
   { img:"https://images.meesho.com/images/marketing/1758187166500.webp"},
   { img:"https://images.meesho.com/images/marketing/1758187227169.webp"},
   { img:"https://images.meesho.com/images/marketing/1758187248366.webp"},
   { img:"https://images.meesho.com/images/marketing/1758187069141.webp"},
   { img:"https://images.meesho.com/images/marketing/1758187198579.webp"},
   { img:"https://images.meesho.com/images/marketing/1758186849665.webp"},

 
];

export default function BrandsRow() {
  const sliderRef = useRef(null);

  return (
    <div className="container mt-4 brand-container">
      
      <div className="brands-header">
        <h4 className="brands-title">
          Original Brands
          
        </h4>
        <button className="view-more-btn">View More &gt;</button>
      </div>

      {/* Scrollable Row */}
      <div className="brands-row" ref={sliderRef}>
        {brands.map((brand, index) => (
          <div key={index} className="brand-card">
            <img src={brand.img} alt={`Brand ${index}`} className="brand-img" />
            
          </div>
        ))}
      </div>
    </div>
  );
}
