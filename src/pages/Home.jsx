
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <h1>Freshly Baked Happiness!</h1>

          <p>
            Enjoy delicious pastries, cakes and cookies
            made with love.
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1488477181946-6428a0291777"
            alt="Delicious bakery desserts"
          />
        </div>
      </section>

      <section className="about">
        <h2>Welcome to Sweet Crumbs</h2>

        <p>
          We bring you freshly baked treats prepared
          with quality ingredients and lots of love.
          Make every moment sweeter with us!
        </p>

        <Link to="/products" className="shop-btn">
          Explore Our Products
        </Link>
      </section>

      <Footer />
    </>
  );
}

export default Home;
