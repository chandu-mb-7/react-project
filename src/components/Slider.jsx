import React from "react";
import "./Slider.css";

const Slider = () => {
  const images = [
    "https://images.meesho.com/images/marketing/1743159363205.webp",
    "https://images.meesho.com/images/marketing/1743159322237.webp",
    "https://images.meesho.com/images/marketing/1743159393231.webp",
    "https://images.meesho.com/images/marketing/1744636558884.webp",
    "https://images.meesho.com/images/marketing/1743159377598.webp",
    "https://images.meesho.com/images/marketing/1743159393231.webp",
    "https://images.meesho.com/images/marketing/1743159302944.webp",
    "https://images.meesho.com/images/marketing/1743159302944.webp",
    
  ];

  const scrollingImages = [...images, ...images];

  return (
    <div className="slider-wrapper">
      <div className="slider-track">
        {scrollingImages.map((img, index) => (
          <div className="slider-card" key={index}>
            <img src={img} alt={`slide-${index}`} className="slider-img" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
