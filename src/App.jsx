
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { UserProvider, useUser } from "./context/UserContext";
import { CartProvider } from "./context/CartContext";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import CustomerOrders from "./pages/CustomerOrders";
import AdminDashboard from "./pages/AdminDashboard";
import ManageProducts from "./pages/ManageProducts";
import Orders from "./pages/Orders";

function ProtectedPage({ children, role }) {
  const { user } = useUser();

  if (!user) {
    return <Navigate to="/" />;
  }

  if (user.role !== role) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/home"} />;
  }

  return children;
}

function AppRoutes() {
  const { user } = useUser();

  return (
    <Routes>
      <Route
        path="/"
        element={user ? (
          <Navigate to={user.role === "admin" ? "/admin" : "/home"} />
        ) : (
          <Login />
        )}
      />

      <Route path="/signup" element={<Signup />} />

      <Route
        path="/home"
        element={
          <ProtectedPage role="customer">
            <Home />
          </ProtectedPage>
        }
      />

      <Route
        path="/products"
        element={
          <ProtectedPage role="customer">
            <Products />
          </ProtectedPage>
        }
      />

      <Route
        path="/products/:id"
        element={
          <ProtectedPage role="customer">
            <ProductDetails />
          </ProtectedPage>
        }
      />

      <Route
        path="/cart"
        element={
          <ProtectedPage role="customer">
            <Cart />
          </ProtectedPage>
        }
      />

      <Route
        path="/my-orders"
        element={
          <ProtectedPage role="customer">
            <CustomerOrders />
          </ProtectedPage>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedPage role="admin">
            <AdminDashboard />
          </ProtectedPage>
        }
      />

      <Route
        path="/manage-products"
        element={
          <ProtectedPage role="admin">
            <ManageProducts />
          </ProtectedPage>
        }
      />

      <Route
        path="/orders"
        element={
          <ProtectedPage role="admin">
            <Orders />
          </ProtectedPage>
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </CartProvider>
    </UserProvider>
  );
}

export default App;
