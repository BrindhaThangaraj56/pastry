
import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { user, logout } = useUser();
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <Link to="/home" className="logo">
        Sweet Crumbs
      </Link>

      <div className="nav-links">
        {user && user.role === "customer" && (
          <>
            <Link to="/home">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart ({cart.length})</Link>
            <Link to="/my-orders">My Orders</Link>
          </>
        )}

        {user && user.role === "admin" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/manage-products">Manage Products</Link>
            <Link to="/orders">All Orders</Link>
          </>
        )}

        {user && (
          <button onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
