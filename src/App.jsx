import { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import FoodGrid from "./components/FoodGrid";
import Cart from "./components/Cart";
import About from "./components/About";
import Footer from "./components/Footer";
import menu from "./data/menuData";
import "./index.css";

const categories = ["All", "Pizza", "Biryani", "Burger", "Snacks", "South Indian", "Drinks"];

function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filteredMenu = menu.filter((item) => {
    const matchCategory = activeCategory === "All" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === item.id);
      if (exists) return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c)).filter((c) => c.qty > 0)
    );
  };

  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <div>
      <Navbar cartCount={cartCount} onCartClick={() => setShowCart(true)} />

      {/* HERO */}
      <div className="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-tag">✦ Est. 2018 · Varanasi, India</span>
          <h1>A Feast for<br />Every <em>Sense</em></h1>
          <p>Experience the rich aromas and bold flavors of authentic Indian cuisine, crafted with generations of tradition and passion.</p>
          <SearchBar search={search} setSearch={setSearch} />
        </div>
      </div>

      <CategoryFilter categories={categories} active={activeCategory} setActive={setActiveCategory} />
      <FoodGrid items={filteredMenu} onAdd={addToCart} />
      <About />
      <Footer />

      {showCart && (
        <Cart cart={cart} onUpdateQty={updateQty} onClose={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default App;
