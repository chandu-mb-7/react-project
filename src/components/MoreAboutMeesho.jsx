import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function MoreAboutMeesho() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <div className="container mt-4">
      <div className="border p-3 rounded">
        {/* Heading */}
        <div 
          className="d-flex justify-content-between align-items-center"
          style={{cursor: "pointer"}}
          onClick={toggleDropdown}
        >
          <h5 className="mb-0">More About Meesho</h5>
          <span className="fw-bold">{isOpen ? "▲" : "▼"}</span>
        </div>

        {/* Content */}
        {isOpen && (
          <div className="mt-3" style={{maxHeight: "600px", overflowY: "auto"}}>
            <p>
              Discover a World of Affordable Fashion & Everyday Essentials.
              Upgrade your wardrobe and stock your home with the latest trends and essentials at prices designed for everyday value...
            </p>

            <h6>Shop Millions of Products Across All Categories</h6>
            <p>
              From trendy fashion finds to essential homeware, Meesho is your one-stop shop for everything you need...
            </p>

            <h6>Latest Women's Fashion Is Right Here</h6>
            <p>Western Wear for Women: Are you looking to revamp your wardrobe...</p>

            <h6>Accessories, Jewellery, and Footwear</h6>
            <p>Elevate your outfit and add a touch of personality with Meesho's diverse range...</p>

            <h6>Largest Collection of Menswear and Accessories</h6>
            <p>Men’s Western Wear: Upgrade your casual or formal attire...</p>

            <h6>Men's Ethnic Wear</h6>
            <p>Need a new sherwani or Indian Attire for a wedding function?...</p>

            <h6>Men’s Accessories and Footwear</h6>
            <p>From men's accessories to the latest footwear collection...</p>

            <h6>Top Quality Beauty & Personal Care Products</h6>
            <p>With thousands of different cosmetic brands and products...</p>

            <h6>Baby Care & Kids Fashion Wear</h6>
            <p>Parenthood calls for constant buying of new clothes for your kids...</p>

            <h6>Shop Home Decor & Kitchen Products, Electronics, and Much More</h6>
            <p>Kitchen Products: Discover and browse a wide variety...</p>

            <h6>Health, Fitness & Sports</h6>
            <p>Health is wealth! Explore a range of fitness and wellness products...</p>

            <h6>Office Supplies and Stationery</h6>
            <p>We have a wide range of stationery items which will help you stay tidy...</p>

            <h6>Join the Meesho Community</h6>
            <p>For a seamless online shopping experience, download the Meesho App...</p>
          </div>
        )}
      </div>
    </div>
  );
}
