import type { MenuItem } from "../types";
import { useState } from "react";

function FoodCard({ item, onAdd }: { item: MenuItem; onAdd: (item: MenuItem) => void }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="food-card">
      <div className="food-img-box">
        {imgError ? (
          <div className="food-emoji-fallback">{item.veg ? "🥗" : "🍗"}</div>
        ) : (
          <img
            src={item.image}
            alt={item.name}
            className="food-img"
            onError={() => setImgError(true)}
          />
        )}
        <span className={`veg-badge ${item.veg ? "veg" : "nonveg"}`}>
          {item.veg ? "Veg" : "Non-Veg"}
        </span>
      </div>
      <div className="food-info">
        <div className="food-name">{item.name}</div>
        <p className="food-desc">{item.desc}</p>
        <div className="food-footer">
          <div>
            <div className="food-price">₹{item.price}</div>
            <div className="food-rating">★ {item.rating}</div>
          </div>
          <button className="add-btn" onClick={() => onAdd(item)}>+ Add</button>
        </div>
      </div>
    </div>
  );
}
export default FoodCard;
