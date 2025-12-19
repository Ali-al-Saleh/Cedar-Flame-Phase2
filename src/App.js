import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import NavBar from "./components/NavBar";
import ModeSelect from "./components/ModeSelect";
import Home from "./components/Home";
import Menu from "./components/Menu";
import About from "./components/About";
import Contact from "./components/Contact";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Footer from "./components/Footer";
import FireToast from "./components/FireToast"; 
import Login from './components/Login';
import Signup from './components/Signup';
import Admin from './components/Admin';

import "./components/styles/App.css";

function App() {
  const [mode, setMode] = useState(null); 
  const [cart, setCart] = useState([]); 

  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const addToCart = (item) => {
    setCart((prevCart) => {
      const newItem = { 
        ...item, 
        cartId: Date.now() + Math.random(), 
        note: "" 
      };
      return [...prevCart, newItem];
    });

    setToastMsg(`Added ${item.name} to order!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };
  
  const clearCart = () => setCart([]);

  const updateNote = (index, note) => {
    setCart((prev) => {
      const newCart = [...prev];
      newCart[index].note = note;
      return newCart;
    });
  };

  return (
    <Router>
      <div className="App">
        {mode && <NavBar cart={cart} mode={mode} />}

        <Routes>
          {/* --- PUBLIC ROUTES --- */}
          <Route path="/mode-select" element={<ModeSelect setMode={setMode} />} />
          
          <Route
            path="/"
            element={!mode ? <ModeSelect setMode={setMode} /> : <Home mode={mode} />}
          />

          <Route
            path="/menu"
            element={<Menu addToCart={addToCart} mode={mode} />}
          />
          
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                onClear={clearCart}
                onUpdateNote={updateNote}
                mode={mode}
              />
            }
          />
          
          <Route path="/checkout" element={<Checkout cart={cart} mode={mode} />} />

          {/* --- AUTH ROUTES --- */}
          <Route path="/login" element={<Login setMode={setMode} />} />
          <Route path="/signup" element={<Signup />} />

          {/* --- ADMIN ROUTE --- */}
          <Route path="/admin" element={<Admin />} />

        </Routes>

        {mode && <Footer />}

        <FireToast message={toastMsg} show={showToast} />
        
      </div>
    </Router>
  );
}

export default App;