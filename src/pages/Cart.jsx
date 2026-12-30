
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MessagePopup from "../components/MessagePopup";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const { user } = useUser();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  // Delivery information
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [instructions, setInstructions] = useState("");

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async (e) => {
    e.preventDefault();

    if (!user || user.role !== "customer") {
      navigate("/");
      return;
    }

    if (
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !pincode.trim() ||
      !deliveryDate ||
      !deliveryTime
    ) {
      setMessage("Please fill in all delivery details.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(pincode.trim())) {
      setMessage("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (deliveryDate < minDate) {
      setMessage("Please select today or a future delivery date.");
      return;
    }

    const order = {
      customerName: user.name,
      customerEmail: user.email,
      phone,
      deliveryAddress: address,
      city,
      pincode,
      deliveryDate,
      deliveryTime,
      deliveryInstructions: instructions,
      items: cart,
      total: total,
      status: "Pending",
      deliveryStatus: "Order Placed",
      date: new Date().toLocaleDateString(),
    };

    try {
      await axios.post("http://localhost:5000/orders", order);

      clearCart();
      setMessage("Your order has been placed successfully!");
    } catch (error) {
      console.log(error);
      setMessage("Unable to place order. Please try again.");
    }
  };

  return (
    <>
      <Navbar />

      <section className="cart-page">
        <h1>My Shopping Cart</h1>

        {cart.length === 0 ? (
          <div>
            <p>Your cart is empty.</p>
            <Link to="/products">Continue Shopping</Link>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <div>
                  <button onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    disabled={item.quantity >= item.stock}
                  >
                    +
                  </button>
                </div>

                <p>
                  Subtotal: ₹{item.price * item.quantity}
                </p>

                <button onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            ))}

            <h2>Total: ₹{total}</h2>

            <form onSubmit={placeOrder} className="delivery-form">
              <h2>Delivery Information</h2>
              <p>Please provide your delivery details.</p>

              <label>Customer Name</label>
              <input
                type="text"
                value={user?.name || ""}
                readOnly
              />

              <label>Email Address</label>
              <input
                type="email"
                value={user?.email || ""}
                readOnly
              />

              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter 10-digit phone number"
                value={phone}
                maxLength="10"
                onChange={(e) => setPhone(e.target.value)}
              />

              <label>House No. and Street Address</label>
              <textarea
                placeholder="Enter your complete delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <label>City</label>
              <input
                type="text"
                placeholder="Enter your city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />

              <label>PIN Code</label>
              <input
                type="text"
                placeholder="Enter 6-digit PIN code"
                value={pincode}
                maxLength="6"
                onChange={(e) => setPincode(e.target.value)}
              />

              <label>Required Delivery Date</label>
              <input
                type="date"
                min={minDate}
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
              />

              <label>Preferred Delivery Time</label>
              <select
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
              >
                <option value="">Select delivery time</option>
                <option value="9 AM - 12 PM">9 AM - 12 PM</option>
                <option value="12 PM - 3 PM">12 PM - 3 PM</option>
                <option value="3 PM - 6 PM">3 PM - 6 PM</option>
                <option value="6 PM - 9 PM">6 PM - 9 PM</option>
              </select>

              <label>Delivery Instructions (Optional)</label>
              <textarea
                placeholder="Any special instructions?"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
              />

              <button type="submit">
                Confirm and Place Order
              </button>
            </form>
          </>
        )}
      </section>

      <Footer />

      <MessagePopup
        message={message}
        onClose={() => {
          setMessage("");
          if (message.includes("successfully")) {
            navigate("/my-orders");
          }
        }}
      />
    </>
  );
}

export default Cart;
