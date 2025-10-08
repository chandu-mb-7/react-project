import React from "react";
import "./FestivalBanner.css";

const banners = [
  {
    img: "https://images.meesho.com/images/marketing/1759501393234.webp",
    title: "Dhanteras",
    link: "#",
  },
  {
    img: "https://images.meesho.com/images/marketing/1758199197481.webp",
    title: "Diwali",
    link: "#",
  },
  {
    img: "https://images.meesho.com/images/marketing/1759501321418.webp",
    title: "Chhath Pooja",
    link: "#",
  },
  {
    img: "https://images.meesho.com/images/marketing/1759501365093.webp",
    title: "Festival Special",
    link: "#",
  },
];

export default function FestivalBanner() {
  return (
    <div className="festival-hero">
      <div className="left-content">
        <button className="download-btn">Download Now</button>
      </div>

      <div className="right-cards">
        {banners.map((item, i) => (
          <a href={item.link} key={i} className="festival-card">
            <img src={item.img} alt={item.title} />
            <span className="card-title">{item.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
