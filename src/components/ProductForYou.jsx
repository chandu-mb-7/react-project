import { useEffect, useState } from "react";

export default function ProductForYou() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedGender, setSelectedGender] = useState("");

  const sortOptions = ["Relevance", "New Arrivals", "Price (High to Low)", "Price (Low to High)", "Ratings", "Discount"];
  const categoryOptions = [
    "Women T-shirts","Women Tops And Tunics","Analog Watches","Bangles & Bracelets",
    "Bedsheets","Bike Covers","Blouses","Bluetooth Headphones","Boxes, Baskets & Bins",
    "Dresses","Dupatta Sets","Earrings & Studs"
  ];
  const genderOptions = ["Boys","Girls","Men","Women"];
  const otherFilters = [
    "Color","Fabric","Size","Price","Rating","Combo","Discount",
    "Meesho Gold","Meesho Mall","Material","Print Or Pattern Type",
    "Bottom Pattern Type","Surface Styling","Top Type",
    "Compatible Models","Waist Rise","Bottom Type","Heel Type"
  ];

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(
          data.map(item => {
            const price = Math.floor(item.price * 80);
            const mrp = price + Math.floor(Math.random() * 50 + 20);
            const discount = Math.floor(((mrp - price) / mrp) * 100);
            return { ...item, price, mrp, discount, rating: item.rating.rate.toFixed(1), freeDelivery: Math.random() > 0.5 };
          })
        );
      });
  }, []);

  return (
    <div className="container mt-4">

      {/* Products For You Heading */}
      <h5 className="mb-3">Products For You</h5>

      <div className="row">

        {/* Left Panel */}
        <div className="col-md-3 mb-3">
  {/* Sort By Dropdown */}
<div className="mb-3">
  <div className="dropdown">
    <button
      className="btn btn-outline-secondary btn-sm dropdown-toggle w-100 d-flex justify-content-between align-items-center"
      type="button"
      data-bs-toggle="dropdown"
      aria-expanded="false"
      style={{ minWidth: "140px" }}
    >
      <span>Sort by: Relevance</span>
    </button>
    <ul className="dropdown-menu w-100">
      {sortOptions.map((opt, idx) => (
        <li key={idx}>
          <button className="dropdown-item">{opt}</button>
        </li>
      ))}
    </ul>
  </div>
</div>
          <div className="border p-3 h-100">

       
                <div className="fw-bold mb-2">FILTERS</div>
<div className="fw-bold mb-3">1000+ Products</div>
            {/* Category Search */}
            <h6>Category</h6>
            <div className="input-group mb-2">
              <span className="input-group-text bg-white border-end-0">
                <img 
                  src="https://www.iconpacks.net/icons/2/free-icon-search-2903.png" 
                  alt="search" 
                  style={{ width: "16px", height: "16px" }} 
                />
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Category Checkboxes */}
            {categoryOptions.map((cat, idx) => (
              <div className="form-check" key={idx}>
                <input className="form-check-input" type="checkbox" id={`cat${idx}`} />
                <label className="form-check-label" htmlFor={`cat${idx}`}>{cat}</label>
              </div>
            ))}
            <button className="btn btn-link p-0 mt-1 mb-3">Show More</button>

            {/* Gender Buttons */}
            <h6>Gender</h6>
            <div className="d-flex flex-wrap mb-3">
              {genderOptions.map((g, idx) => (
                <button
                  key={idx}
                  className={`btn btn-outline-secondary btn-sm me-2 mb-2 ${selectedGender === g ? "btn-primary text-white" : ""}`}
                  onClick={() => setSelectedGender(g)}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Other Filters */}
            {otherFilters.map((f, idx) => (
              <div key={idx} className="mb-2"><h6>{f}</h6></div>
            ))}

          </div>
        </div>

        {/* Right Panel - Product Grid */}
        <div className="col-md-9">
          <div className="row">
            {products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
              .map(product => (
                <div className="col-md-4 col-sm-6 mb-4" key={product.id}>
                  <div className="border p-2 text-center h-100">
                    
                    <img src={product.image} alt={product.title} className="img-fluid mb-2 mx-auto d-block" style={{height:"150px", objectFit:"contain"}} />
                    <h6 className="mb-1">{product.title.length>25 ? product.title.slice(0,25)+"..." : product.title}</h6>
                    <div className="mb-2">
                      <span className="text-muted text-decoration-line-through me-2">₹{product.mrp}</span>
                      <span className="fw-bold">₹{product.price}</span>
                      <span className="text-danger ms-2">{product.discount}% off</span>
                    </div>

                    {/* Free Delivery */}
                    {product.freeDelivery && (
                      <span className="badge rounded-pill bg-light text-dark mb-1" style={{fontSize:"0.8rem"}}>
                        Free Delivery
                      </span>
                    )}


                  </div>
                </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
