
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MessagePopup from "../components/MessagePopup";

const API = "http://localhost:5000/products";

function ManageProducts() {
  const emptyForm = {
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    image: ""
  };

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");

  const loadProducts = () => {
    axios.get(API)
      .then((response) => setProducts(response.data))
      .catch(() => setMessage("Unable to load products."));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.category.trim() ||
      form.price === "" ||
      form.stock === "" ||
      !form.description.trim() ||
      !form.image.trim()
    ) {
      setMessage("Please fill all fields.");
      return;
    }

    if (Number(form.price) < 0 || Number(form.stock) < 0) {
      setMessage("Price and stock cannot be negative.");
      return;
    }

    const productData = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    };

    if (editId) {
      axios.put(`${API}/${editId}`, productData)
        .then(() => {
          setMessage("Product updated successfully!");
          setForm(emptyForm);
          setEditId(null);
          loadProducts();
        })
        .catch(() => setMessage("Unable to update product."));
    } else {
      axios.post(API, productData)
        .then(() => {
          setMessage("Product added successfully!");
          setForm(emptyForm);
          loadProducts();
        })
        .catch(() => setMessage("Unable to add product."));
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      description: product.description,
      image: product.image
    });

    setEditId(product.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios.delete(`${API}/${id}`)
        .then(() => {
          setMessage("Product deleted successfully!");
          loadProducts();
        })
        .catch(() => setMessage("Unable to delete product."));
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditId(null);
  };

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <main className="manage-products">

        <div className="manage-heading">
          <div>
            <h1>Product Management</h1>
            <p>Add, update and manage your bakery products.</p>
          </div>

          <div className="product-count">
            Total Products: {products.length}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="product-form">

          <h2>{editId ? "Update Product" : "Add New Product"}</h2>

          <label>Product Name</label>
          <input
            name="name"
            placeholder="Enter product name"
            value={form.name}
            onChange={handleChange}
          />

          <label>Category</label>
          <input
            name="category"
            placeholder="Example: Cakes"
            value={form.category}
            onChange={handleChange}
          />

          <div className="form-row">
            <div>
              <label>Price (₹)</label>
              <input
                name="price"
                type="number"
                min="0"
                placeholder="Enter price"
                value={form.price}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Available Stock</label>
              <input
                name="stock"
                type="number"
                min="0"
                placeholder="Enter stock"
                value={form.stock}
                onChange={handleChange}
              />
            </div>
          </div>

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Enter product description"
            value={form.description}
            onChange={handleChange}
          />

          <label>Product Image URL</label>
          <input
            name="image"
            placeholder="Paste image URL"
            value={form.image}
            onChange={handleChange}
          />

          <div className="form-buttons">
            <button type="submit">
              {editId ? "Update Product" : "Add Product"}
            </button>

            {editId && (
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>

        </form>

        <section className="product-list-section">

          <h2>Available Products</h2>

          <div className="product-filters">

            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

          </div>

          <div className="admin-product-list">

            {filteredProducts.length === 0 ? (
              <p>No products found.</p>
            ) : (
              filteredProducts.map((product) => (
                <div className="admin-product" key={product.id}>

                  <img src={product.image} alt={product.name} />

                  <h3>{product.name}</h3>

                  <p>Category: {product.category}</p>

                  <p>Price: ₹{product.price}</p>

                  <p>Stock: {product.stock}</p>

                  <div className="form-buttons">
                    <button onClick={() => handleEdit(product)}>
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              ))
            )}

          </div>

        </section>

      </main>

      <Footer />

      <MessagePopup
        message={message}
        onClose={() => setMessage("")}
      />
    </>
  );
}

export default ManageProducts;
