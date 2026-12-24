import type { MenuItem } from "../types";
import FoodCard from "./FoodCard";

function FoodGrid({ items, onAdd }: { items: MenuItem[]; onAdd: (item: MenuItem) => void }) {
  return (
    <>
      <div className="section-title-bar">
        <div>
          <span className="section-label">What We Serve</span>
          <div className="section-main-title">Our <em>Signature</em> Dishes</div>
        </div>
        <div className="item-count">{items.length} items</div>
      </div>
      <div className="food-grid">
        {items.length === 0 ? (
          <p className="no-results">No items found. Try a different search!</p>
        ) : (
          items.map((item) => (
            <FoodCard key={item.id} item={item} onAdd={onAdd} />
          ))
        )}
      </div>
    </>
  );
}
export default FoodGrid;
