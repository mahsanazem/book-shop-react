import { NavLink } from "react-router-dom";

function Navbar({ count }) {
  return (
    <header className="site-header">
      <nav className="container navigation" aria-label="Main navigation">
        <NavLink className="brand" to="/" end>
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M12 5.5C9 3.5 6 3.5 3 4v14c3-.5 6-.5 9 1.5 3-2 6-2 9-1.5V4c-3-.5-6-.5-9 1.5Zm0 0v14" />
          </svg>
          Book Shop
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Browse</NavLink>
          <NavLink to="/account">Catalog</NavLink>
          <NavLink className="bag-link" to="/checkout">Bag <span>{count}</span></NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
