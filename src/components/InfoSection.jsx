import React from "react";
import "./InfoSection.css";

// Array of info items
const infoItems = [
  {
    icon: "https://cdn-icons-png.flaticon.com/512/190/190411.png", // Example icon
    text: "7 Days Easy Return",
    alt: "Easy Return",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/2910/2910762.png",
    text: "Cash on Delivery",
    alt: "Cash on Delivery",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
    text: "Lowest Prices",
    alt: "Lowest Prices",
  },
];

const InfoSection = () => {
  return (
    <section className="info-section">
      {infoItems.map((item) => (
        <div key={item.text} className="info-item">
          <img src={item.icon} alt={item.alt} className="info-icon" />
          <span className="info-text">{item.text}</span>
        </div>
      ))}
    </section>
  );
};

export default InfoSection;
