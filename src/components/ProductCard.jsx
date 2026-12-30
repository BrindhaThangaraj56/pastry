
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>{product.category}</p>

        <h4>₹{product.price}</h4>

        <p>
          {product.stock > 0
            ? `Stock: ${product.stock}`
            : "Out of Stock"}
        </p>

        <Link to={`/products/${product.id}`}>
          View Details
        </Link>

        <button
          onClick={() => addToCart(product)}
          disabled={product.stock <= 0}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
