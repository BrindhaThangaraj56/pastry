
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.log("Product loading error:", error));

    axios.get("http://localhost:5000/orders")
      .then((response) => setOrders(response.data))
      .catch((error) => console.log("Order loading error:", error));
  }, []);

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  );

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  );

  const totalRevenue = orders
    .filter((order) => order.status === "Completed")
    .reduce((sum, order) => {
      return sum + Number(order.total || order.totalAmount || 0);
    }, 0);

  const recentOrders = [...orders].reverse().slice(0, 5);

  return (
    <>
      <Navbar />

      <main className="admin-dashboard">

        <section className="admin-welcome">
          <div>
            <h1>Welcome, Admin!</h1>
            <p>Manage your Sweet Crumbs bakery from one place.</p>
          </div>

          <Link to="/manage-products" className="admin-action">
            + Add New Product
          </Link>
        </section>

        <section className="dashboard-cards">

          <div className="dashboard-card">
            <h3>Total Products</h3>
            <h2>{products.length}</h2>
            <p>Products available</p>
          </div>

          <div className="dashboard-card">
            <h3>Total Orders</h3>
            <h2>{orders.length}</h2>
            <p>Customer orders</p>
          </div>

          <div className="dashboard-card">
            <h3>Pending Orders</h3>
            <h2>{pendingOrders.length}</h2>
            <p>Waiting for preparation</p>
          </div>

          <div className="dashboard-card">
            <h3>Completed Orders</h3>
            <h2>{completedOrders.length}</h2>
            <p>Successfully completed</p>
          </div>

          <div className="dashboard-card revenue-card">
            <h3>Total Revenue</h3>
            <h2>₹{totalRevenue}</h2>
            <p>From completed orders</p>
          </div>

        </section>

        <section className="admin-content">

          <div className="recent-orders">

            <div className="section-heading">
              <h2>Recent Orders</h2>
              <Link to="/orders">View All</Link>
            </div>

            {recentOrders.length === 0 ? (
              <p>No orders available yet.</p>
            ) : (
              recentOrders.map((order) => (
                <div className="recent-order-item" key={order.id}>
                  <div>
                    <h4>{order.customerName || "Customer"}</h4>
                    <p>Order ID: {order.id}</p>
                    <p>₹{order.total || order.totalAmount || 0}</p>
                  </div>

                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
              ))
            )}

          </div>

          <div className="quick-actions">

            <h2>Quick Actions</h2>

            <Link to="/manage-products">
              Manage Products
            </Link>

            <Link to="/orders">
              View All Orders
            </Link>

            <Link to="/home">
              Visit Store
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default AdminDashboard;
