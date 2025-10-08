import React, { useRef } from "react";
import "./CategorySlider.css";

const CategorySlider = () => {
  const sliderRef = useRef(null);

  const categories = [
    { img: "https://images.meesho.com/images/marketing/1758189302519.webp" },
    { img: "https://images.meesho.com/images/marketing/1758189349962.webp" },
    { img: "https://images.meesho.com/images/marketing/1758189394066.webp" },
    { img: "https://images.meesho.com/images/marketing/1758189448637.webp" },
    { img: "https://images.meesho.com/images/marketing/1758189484873.webp" },
    { img: "https://images.meesho.com/images/marketing/1758189541871.webp" },
    { img: "https://images.meesho.com/images/marketing/1758189570549.webp" },
    { img: "https://images.meesho.com/images/marketing/1758189631621.webp" },
  ];

  return (
    <div className="container mt-4 position-relative">
      <div className="category-slider" ref={sliderRef}>
        {categories.map((cat, index) => (
          <div className="category-card" key={index}>
            <img src={cat.img} alt={`Category ${index}`} className="category-img" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySlider;
