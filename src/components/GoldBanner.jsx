// src/components/GoldBanner.jsx
import React from "react";
import "./GoldBanner.css";

const bannerImage = "https://images.meesho.com/images/marketing/1744698265981.webp";

const categories = [
  { img: "https://images.meesho.com/images/marketing/1744722796811.webp", title: "Lehengas" },
  { img: "https://images.meesho.com/images/marketing/1744635113661.webp", title: "Menwear" },
  { img: "https://images.meesho.com/images/marketing/1744635139351.webp", title: "Sarees" },
  { img: "https://images.meesho.com/images/marketing/1744635189897.webp", title: "Jewellery" },
];

export default function GoldBanner() {
  return (
    <div className="gold-banner position-relative text-light">
      {/* Main gold banner image */}
      <img src={bannerImage} className="img-fluid banner-image" alt="Gold Banner" />

      {/* ⬇ Button placed visually under 'Products' text area */}
      <div className="banner-text position-absolute">
        <button className="btn shop-btn px-4">Shop Now</button>
      </div>

      {/* ➡ 2x2 grid of category cards (top-right) */}
      <div className="category-grid position-absolute">
        {categories.map((cat, index) => (
          <div key={index} className="category-card text-center">
            <img src={cat.img} alt={cat.title} className="category-img" />
            <h6 className="text-light mt-2">{cat.title}</h6>
          </div>
        ))}
      </div>
    </div>
  );
}
