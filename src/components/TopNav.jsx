import React from "react";
import { FaUser, FaShoppingCart } from "react-icons/fa";
import "./TopNav.css";

const TopNav = () => {
  return (
    <header className="top-nav">
      <div className="top-nav-left">
        <div className="logo">meesho</div>

        <input
          className="search-input"
          type="text"
          placeholder="Try Saree, Kurti or Search by Product Code"
        />
      </div>

      <div className="top-nav-right">
        {/* Become a Supplier */}
        <div className="nav-item two-line">
          <span className="nav-top">Become</span>
          <span className="nav-top">a</span>
          <span className="nav-bottom">Supplier</span>
        </div>

        <div className="divider" />

        {/* Investor Relations */}
        <div className="nav-item two-line">
          <span className="nav-top">Investor</span>
          <span className="nav-bottom">Relations</span>
        </div>

        <div className="divider" />

        {/* Profile */}
        <div className="nav-item icon-below">
          <FaUser className="nav-icon-btm" aria-hidden />
          <span className="nav-bottom">Profile</span>
        </div>

        {/* Cart */}
        <div className="nav-item icon-below">
          <FaShoppingCart className="nav-icon-btm" aria-hidden />
          <span className="nav-bottom">Cart</span>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
