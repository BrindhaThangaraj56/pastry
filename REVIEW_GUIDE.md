# Pastry Shop - Technical Review Guide

## 1. Project objective

This project is a responsive bakery website built with React and Vite. It demonstrates login and signup screens, pastry browsing, dynamic product details, a shopping cart, product CRUD operations, and sample orders.

The project uses JSON Server as a demonstration backend. It does not use real authentication or payments.

## 2. How to run the project

Open two terminals in the project folder.

Terminal 1:

```bash
npm run dev
```

Terminal 2:

```bash
npx json-server db.json --port 5000
```

Open the Vite address shown in Terminal 1, usually `http://localhost:5173`.

## 3. Purpose of each main file

- `package.json` contains project dependencies and scripts.
- `index.html` contains the basic HTML page and the React mount point.
- `src/main.jsx` starts React and renders `App.jsx`.
- `src/App.jsx` contains the components, routes, state, context, and Axios calls.
- `src/App.css` contains the website layout and responsive design.
- `src/index.css` contains basic global styles.
- `db.json` stores product and order records for JSON Server.
- `REVIEW_GUIDE.md` explains the project for technical review.

## 4. Main components

- `CartProvider` stores and changes cart items for all pages.
- `MessagePopup` displays success or error messages with an OK button.
- `Navbar` shows navigation links and the number of cart items.
- `Footer` displays contact and opening information.
- `Login` validates demo login inputs and opens the home page.
- `Signup` validates registration inputs and checks matching passwords.
- `Home` displays the hero banner, categories, featured products, and about section.
- `ProductCard` is reusable for displaying a product and adding it to the cart.
- `Products` searches and filters products.
- `ProductDetails` reads a product ID from the URL and shows detailed information.
- `Cart` changes item quantities, removes items, calculates totals, and places orders.
- `Management` adds, reads, edits, and deletes products.
- `Orders` shows sample orders and updates order status.
- `App` defines routes and loads products from JSON Server.

## 5. React Hooks

### useState

`useState` creates a variable and a function that updates it. For example, `searchText` stores the text entered in the product search box.

### useEffect

`useEffect` runs code after the component first appears. In this project it is used to fetch products and orders from JSON Server.

### useContext

`useContext(CartContext)` allows components to access shared cart data and cart functions.

## 6. Props and State

Props are values passed from a parent component to a child component.

For example, `ProductCard` receives one product through `<ProductCard product={product} />`. State is data managed inside a component. For example, `searchText` is state inside `Products`.

## 7. Context API

The `CartContext` shares cart items between the product, details, cart, and other components.

`CartProvider` stores `cartItems` and functions such as `addToCart`, `removeFromCart`, `increaseQuantity`, and `decreaseQuantity`.

## 8. Dynamic routing

React Router DOM is used for navigation. The route `/products/:id` has a variable part named `id`.

`useParams()` reads the ID and `find` or a loop finds the matching product.

## 9. Axios and JSON Server

Axios sends HTTP requests to `http://localhost:5000`.

The project uses:

- `axios.get()` to read products and orders.
- `axios.post()` to add products and orders.
- `axios.put()` to update products and order status.
- `axios.delete()` to remove products.

The `.then()` method handles a successful response. The `.catch()` method handles an error.

## 10. Cart calculations

The subtotal is calculated by multiplying each product price with its quantity.

The total amount in this simple project is the subtotal because no tax or delivery charge is added.

Cart quantity cannot increase beyond the product stock.

## 11. Search and filtering

Search uses `toLowerCase()` and `includes()` to compare names.

Category filtering compares the selected category with the product category.

The `filter()` array method creates a new array containing only matching products.

## 12. CRUD explanation

- Create: `axios.post()` adds a product.
- Read: `axios.get()` loads products.
- Update: `axios.put()` changes a product.
- Delete: `axios.delete()` removes a product.

## 13. 25 technical review questions

1. **What is React?** React is a JavaScript library for building user interfaces using components.
2. **What is JSX?** JSX allows HTML-like code to be written inside JavaScript.
3. **What is a functional component?** It is a JavaScript function that returns JSX.
4. **Why is `App.jsx` important?** It contains the application components and routes.
5. **What is state?** State is information that a component can change and display.
6. **What is props?** Props are values passed from a parent component to a child component.
7. **What does `useState` do?** It creates state and provides an update function.
8. **What does `useEffect` do?** It performs actions after rendering, such as loading API data.
9. **What is React Router DOM?** It is a package that allows page navigation without manually refreshing the browser.
10. **What is dynamic routing?** It uses a variable in a URL, such as `/products/:id`.
11. **What does `useParams()` do?** It reads dynamic values from the current URL.
12. **What is Context API?** It shares data between components without passing props at every level.
13. **Why is Context used for the cart?** It keeps cart data available on products, details, and cart pages.
14. **What is Axios?** Axios is used to send requests to the JSON Server API.
15. **What is JSON Server?** It creates a simple local REST API using `db.json`.
16. **What is CRUD?** CRUD means Create, Read, Update and Delete.
17. **What does `map()` do?** It creates a new array by changing or displaying each item.
18. **What does `filter()` do?** It creates a new array containing items that match a condition.
19. **What does `find()` do?** It returns the first array item that matches a condition.
20. **What is a key in React lists?** A key is a unique identifier used when rendering array items.
21. **How is stock prevented from being exceeded?** The cart checks the quantity against `item.stock` before increasing it.
22. **How is login validation performed?** JavaScript checks empty fields, email format, and password length.
23. **How is password matching checked?** Signup compares the password and confirm password values.
24. **How does delete confirmation work?** `window.confirm()` asks the student or user to confirm before Axios sends the delete request.
25. **How is responsiveness implemented?** Plain CSS media queries change layouts for tablets and mobile screens.

## 14. Step-by-step project demonstration

1. Start JSON Server and open the Vite website.
2. Show the login page and demonstrate an empty-field validation error.
3. Enter a valid email and password, then open the home page.
4. Explain the logo, hero banner, categories, featured products, and footer.
5. Open Products and search for `Chocolate`.
6. Select a category and demonstrate filtering.
7. Open a product details page and explain dynamic routing.
8. Increase the quantity and add the product to the cart.
9. Open the cart and demonstrate increase, decrease, remove, and stock limits.
10. Place a sample order.
11. Open Orders and change the order status.
12. Open Product Management.
13. Add a temporary product and demonstrate the success popup.
14. Edit the temporary product and demonstrate update.
15. Delete the temporary product and demonstrate `window.confirm()`.
16. Refresh the browser and explain that JSON Server preserves records in `db.json`.

## 15. Functionality status to verify

Before the final review, test login, signup, product search, category filtering, dynamic details, cart limits, order placement, CRUD operations, mobile layout, and image loading.
