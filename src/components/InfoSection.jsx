import React from "react";
import "./InfoSection.css";

const InfoSection = () => {
  
const infoItems = [
  {
    icon: "/icons/returns.svg",
    text: "7 Days Easy Return",
  },
  {
    icon: "/icons/cod.svg",
    text: "Cash on Delivery",
  },
  {
    icon: "/icons/lowest-price.svg",
    text: "Lowest Prices",
  },
];

  return (
    <div className="info-section-wrapper">
      <div className="info-section">
        {infoItems.map((item, index) => (
          <div className="info-item" key={index}>
            <img
              src={item.icon}
              alt={item.text}
              className="info-icon"
              loading="lazy"
            />
            <span className="info-text">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoSection;
