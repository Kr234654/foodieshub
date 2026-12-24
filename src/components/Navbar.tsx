interface Props { cartCount: number; onCartClick: () => void }

function Navbar({ cartCount, onCartClick }: Props) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Foodies <span>Hub</span></div>
      <button className="cart-btn" onClick={onCartClick}>
        Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </button>
    </nav>
  );
}
export default Navbar;
