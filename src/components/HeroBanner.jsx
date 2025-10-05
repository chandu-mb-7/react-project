import "./HeroBanner.css";

const HeroBanner = () => {
  return (
    <section className="hero-banner">
      <img src="https://images.meesho.com/images/marketing/1759234328642.webp" alt="Banner" className="banner-bg"/>

      <div className="banner-text">
        <h1>Smart Shopping</h1>
        <h1>Trusted by Millions</h1>
        <button className="banner-btn">Shop Now</button>
      </div>
    </section>
  );
};

export default HeroBanner;
