
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../context/UserContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useUser();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const enteredEmail = email.trim().toLowerCase();

    if (!enteredEmail || !password) {
      setError("Please enter all details");
      return;
    }

    // Admin login
    if (enteredEmail === "admin" && password === "123456") {
      login({ username: "admin", role: "admin" });
      navigate("/admin");
      return;
    }

    try {
      // Get registered customers
      const response = await axios.get(
        "http://localhost:5000/customers"
      );

      // Find matching email and password
      const customer = response.data.find(
        (item) =>
          item.email.trim().toLowerCase() === enteredEmail &&
          item.password === password
      );

      if (customer) {
        login({
          name: customer.name,
          email: customer.email,
          role: "customer"
        });

        navigate("/home");
      } else {
        setError("Invalid email or password");
      }
    } catch (error) {
      console.log("Login error:", error);
      setError("Unable to connect to the server");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <h2>Welcome to Sweet Crumbs</h2>
        <p>Login to continue</p>

        <input
          type="text"
          placeholder="Username or Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>

        <p>
          New customer? <Link to="/signup">Create Account</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
