
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useUser } from "../context/UserContext";

function CustomerOrders() {
  const { user } = useUser();

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user && user.email) {
      axios
        .get(
          `http://localhost:5000/orders?customerEmail=${encodeURIComponent(user.email)}`
        )
        .then((response) => {
          setOrders(response.data);
        })
        .catch((error) => {
          console.log("Error loading orders:", error);
        });
    }
  }, [user]);

  return (
    <>
      <Navbar />

      <section className="orders-page">
        <h1>My Orders</h1>

        {orders.length === 0 ? (
          <p>You have not placed any orders yet.</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order ID: {order.id}</h3>

              <p>Date: {order.date}</p>

              <p>Total: ₹{order.total}</p>

              <p>
                Status: <strong>{order.status}</strong>
              </p>

              <h4>Ordered Products</h4>

              {order.items.map((item) => (
                <p key={item.id}>
                  {item.name} - Quantity: {item.quantity}
                </p>
              ))}
            </div>
          ))
        )}
      </section>

      <Footer />
    </>
  );
}

export default CustomerOrders;
