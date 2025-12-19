import React, { useState, useEffect } from "react";
import axios from 'axios';
import "./styles/Menu.css";

// 1. Define the specific order you want the categories to appear in
const categoryOrder = [
  "Side",      // Appetizers/Starters first
  "Salad", 
  "Soup", 
  "Pizza",     // Mains
  "Burger", 
  "Main",      // Platters/Steaks
  "Seafood", 
  "Pasta", 
  "Wrap", 
  "Vegan", 
  "Kids", 
  "Deals", 
  "Dessert",   // Sweets
  "Drink"      // Drinks last
];

function Menu({ mode, addToCart }) {
  const [menuItems, setMenuItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    axios.get('http://localhost:8081/menu')
      .then(res => {
        // 2. SORT the data immediately based on our custom list
        const sortedData = res.data.sort((a, b) => {
          return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
        });
        setMenuItems(sortedData);
      })
      .catch(err => console.log("Error fetching menu:", err));
  }, []);

  // 3. Dynamic Categories (Now they will naturally appear in the correct order)
  const categories = ["All", ...new Set(menuItems.map((item) => item.category))];

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const subtitleText =
    mode === "dine-in"
      ? "Dine-in mode: the menu is read-only, please order using the staff inside the restaurant."
      : "Delivery mode: you can add items to your cart and review your delivery order.";

  const isDelivery = mode === "delivery";

  return (
    <div className="page menuPage">
      <header className="menu-header">
        <h1 className="page-title">Our Menu</h1>
        <p className="menu-subtitle">{subtitleText}</p>

        <div className="menu-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={
                "menu-filter-btn" +
                (activeCategory === cat ? " menu-filter-btn-active" : "")
              }
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <section className="menu-grid">
        {filteredItems.map((item, index) => {
          // Badge Logic
          const badgeClasses = ["menu-card-badge"];
          if (item.badge) {
            const lower = item.badge.toLowerCase();
            if (lower.includes("vegan")) badgeClasses.push("badge-vegan");
            if (lower.includes("kids")) badgeClasses.push("badge-kids");
            if (lower.includes("new")) badgeClasses.push("badge-new");
            if (lower.includes("deal") || lower.includes("combo"))
              badgeClasses.push("badge-deal");
            if (lower.includes("chef") || lower.includes("popular"))
              badgeClasses.push("badge-special");
            if (lower.includes("spicy")) badgeClasses.push("badge-spicy");
          }

          return (
            <article
              key={item.id}
              className="menu-card"
              data-index={index + 1}
            >
              <div className="menu-card-image-wrap">
                <img
                  src={`http://localhost:8081/images/${item.image}`}
                  alt={item.name}
                  className="menu-card-image"
                  onError={(e) => {e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'}}
                />

                {item.badge && (
                  <span className={badgeClasses.join(" ")}>
                    {item.badge}
                  </span>
                )}

                {isDelivery && (
                  <button
                    type="button"
                    className="menu-card-add-circle"
                    onClick={() => addToCart(item)}
                    aria-label={`Add ${item.name} to cart`}
                  >
                    +
                  </button>
                )}
              </div>

              <div className="menu-card-body">
                <h2 className="menu-card-title">{item.name}</h2>
                <p className="menu-card-desc">{item.description}</p>

                <div className="menu-card-footer">
                  <span className="menu-card-price">
                    ${Number(item.price).toFixed(2)}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default Menu;