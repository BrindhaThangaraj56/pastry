
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MessagePopup from "../components/MessagePopup";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  const loadOrders = () => {
    axios
      .get("http://localhost:5000/orders")
      .then((response) => setOrders(response.data))
      .catch(() => setMessage("Unable to load orders."));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(
        `http://localhost:5000/orders/${id}`,
        { status }
      );

      setMessage("Order status updated successfully!");
      loadOrders();
    } catch (error) {
      console.log(error);
      setMessage("Unable to update order status.");
    }
  };

  const updateDeliveryStatus = async (id, deliveryStatus) => {
    try {
      await axios.patch(
        `http://localhost:5000/orders/${id}`,
        { deliveryStatus }
      );

      setMessage("Delivery status updated successfully!");
      loadOrders();
    } catch (error) {
      console.log(error);
      setMessage("Unable to update delivery status.");
    }
  };

  return (
    <>
      <Navbar />

      <main className="orders-page">
        <h1>All Customer Orders</h1>
        <p>Manage customer orders and deliveries.</p>

        <div className="order-summary">
          <div>
            <h3>{orders.length}</h3>
            <p>Total Orders</p>
          </div>

          <div>
            <h3>
              {orders.filter((o) => o.status === "Pending").length}
            </h3>
            <p>Pending Orders</p>
          </div>

          <div>
            <h3>
              {orders.filter((o) => o.deliveryStatus === "Delivered").length}
            </h3>
            <p>Delivered Orders</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <p>No orders available yet.</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h2>Order ID: {order.id}</h2>

              <h3>Customer Information</h3>
              <p>Name: {order.customerName || "Not available"}</p>
              <p>Email: {order.customerEmail || "Not available"}</p>
              <p>Phone: {order.phone || "Not provided"}</p>

              <h3>Delivery Information</h3>
              <p>
                Address: {order.deliveryAddress || "Not provided"}
              </p>
              <p>City: {order.city || "Not provided"}</p>
              <p>PIN Code: {order.pincode || "Not provided"}</p>
              <p>
                Delivery Date: {order.deliveryDate || "Not selected"}
              </p>
              <p>
                Preferred Time: {order.deliveryTime || "Not selected"}
              </p>
              <p>
                Instructions: {order.deliveryInstructions || "None"}
              </p>

              <h3>Ordered Products</h3>

              {order.items?.length > 0 ? (
                order.items.map((item, index) => (
                  <p key={item.id || index}>
                    {item.name} - Quantity: {item.quantity}
                    {" - ₹"}
                    {item.price * item.quantity}
                  </p>
                ))
              ) : order.products?.length > 0 ? (
                order.products.map((product, index) => (
                  <p key={index}>{product}</p>
                ))
              ) : (
                <p>Product details unavailable.</p>
              )}

              <h3>Total Amount: ₹{order.total ?? order.totalAmount ?? 0}</h3>

              <div className="order-status-control">
                <label>Order Status:</label>
                <select
                  value={order.status || "Pending"}
                  onChange={(e) =>
                    updateStatus(order.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="order-status-control">
                <label>Delivery Status:</label>
                <select
                  value={order.deliveryStatus || "Order Placed"}
                  onChange={(e) =>
                    updateDeliveryStatus(order.id, e.target.value)
                  }
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          ))
        )}
      </main>

      <Footer />

      <MessagePopup
        message={message}
        onClose={() => setMessage("")}
      />
    </>
  );
}

export default Orders;
