import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Footer() {
  return (
    <footer className="bg-light mt-5 pt-5">
      <div className="container">

        {/* Footer Sections in One Row */}
        <div className="row text-center text-md-start">

          {/* Shop Non-Stop Section */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold mb-2">Shop Non-Stop on Meesho</h6>
            <ul className="list-unstyled">
              <li className="mb-2">Trusted by crores of Indians</li>
               
              <li className="mb-2">Cash on Delivery | Free Delivery</li>
              <li className="d-inline-block me-3">
                <a href="#">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" style={{height:"40px"}}/>
                </a>
              </li>
              <li className="d-inline-block me-3">
                <a href="#">
                  <img src="https://images.meesho.com/images/pow/appstore-icon-big_400.webp" alt="App Store" style={{height:"40px"}}/>
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
         <div className="col-md-2">
  <ul className="list-unstyled">
    <li className="mb-2"><a href="#" className="text-dark text-decoration-none">Careers</a></li>
    <li className="mb-2"><a href="#" className="text-dark text-decoration-none">Become a Supplier</a></li>
    <li className="mb-2"><a href="#" className="text-dark text-decoration-none">Hall of Fame</a></li>
    <li className="mb-2"><a href="#" className="text-dark text-decoration-none">Sitemap</a></li>
  </ul>
</div>


          {/* Legal & Policies */}
          <div className="col-md-2 mb-4">
            <ul className="list-unstyled ">
              <li className="mb-2"><a href="#" className="text-dark text-decoration-none">Legal and Policies</a></li>
              <li className="mb-2"><a href="#" className="text-dark text-decoration-none">Meesho Tech Blog</a></li>
              <li className="mb-2"><a href="#" className="text-dark text-decoration-none">Notices and Returns</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-2 mb-3">
            <h6 className="fw-600">Reach Out To Us</h6>
            <ul className="list-unstyled d-flex gap-3">
              <li><a href="#"><i className="bi bi-facebook fs-5"></i></a></li>
              <li><a href="#"><i className="bi bi-instagram fs-5"></i></a></li>
              <li><a href="#"><i className="bi bi-youtube fs-5"></i></a></li>
              <li><a href="#"><i className="bi bi-linkedin fs-5"></i></a></li>
              <li><a href="#"><i className="bi bi-twitter fs-5"></i></a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-2 mb-3">
            <h6 className="fw-600">Contact Us</h6>
            <ul className="list-unstyled  small">
              <li>Meesho Technologies Private Limited</li>
              <li>CIN: U62099KA2024PTC186568</li>
              <li>3rd Floor, Wing-E, Helios Business Park, Kadubeesanahalli Village, Varthur Hobli, Outer Ring Road Bellandur, Bangalore, Karnataka, India, 560103</li>
              <li>Email: <a href="mailto:query@meesho.com" className="text-decoration-none">query@meesho.com</a></li>
            </ul>
          </div>

        </div>

        <hr />

        {/* Copyright */}
        <div className="row">
          <div className="col text-center py-3">
            <small>© 2015-2025 Meesho.com</small>
          </div>
        </div>

      </div>
    </footer>
  );
}
