import {
  Routes,
  Route,
} from "react-router-dom";

// PAGES
import Home from "./pages/Home";

import Shop from "./pages/Shop";

import Login from "./pages/auth/Login";

import Register from "./pages/auth/Register";

import Cart from "./pages/Cart";

import Men from "./pages/Men";

import Women from "./pages/Women";

import Genz from "./pages/Genz";

// CSS
import "./index.css";

function App() {
  return (

    <Routes>

      {/* HOME */}
      <Route
        path="/"
        element={<Home />}
      />

      {/* SHOP */}
      <Route
        path="/shop"
        element={<Shop />}
      />

      {/* CART */}
      <Route
        path="/cart"
        element={<Cart />}
      />

      {/* AUTH */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* COLLECTIONS */}
      <Route
        path="/men"
        element={<Men />}
      />

      <Route
        path="/women"
        element={<Women />}
      />

      <Route
        path="/genz"
        element={<Genz />}
      />

    </Routes>

  );
}

export default App;