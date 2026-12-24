import type { CartItem } from "../types";
import { placeOrder } from "../api";
import { useState } from "react";

interface Props { cart: CartItem[]; onUpdateQty: (id: number, delta: number) => void; onClose: () => void; onOrdered: () => void }

function Cart({ cart, onUpdateQty, onClose, onOrdered }: Props) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleOrder = async () => {
    setBusy(true);
    setError("");
    try {
      await placeOrder(cart);
      setOrdered(true);
      setTimeout(() => { onOrdered(); onClose(); }, 2200);
    } catch {
      setError("Order nahi ho paya, dobara try karein.");
    }
    setBusy(false);
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Order</h2>
          <button className="cart-close-btn" onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.<br />Add some delicious food above!</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-name">{item.name}</div>
                <div className="qty-controls">
                  <button onClick={() => onUpdateQty(item.id, -1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
                </div>
                <div className="cart-item-price">₹{item.price * item.qty}</div>
              </div>
            ))}
            <div className="cart-total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            {error && <p role="alert">{error}</p>}
            {ordered ? (
              <div className="order-success">✓ Order placed! Food is on the way.</div>
            ) : (
              <button className="order-btn" onClick={handleOrder} disabled={busy}>
                Place Order · ₹{total}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
export default Cart;
