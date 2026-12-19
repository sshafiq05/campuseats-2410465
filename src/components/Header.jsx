import { NavLink, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

function Header() {
  const { count } = useCart();
  const { user, profile, role, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>

      <nav className="nav">
        <NavLink to="/" end className="link">
          Vendors
        </NavLink>

        <NavLink to="/cart" className="link">
          Cart <span className="badge">{count}</span>
        </NavLink>

        <NavLink to="/orders" className="link">
          Orders
        </NavLink>

        {role === "vendor" && (
          <NavLink to="/dashboard" className="link">
            Dashboard
          </NavLink>
        )}

        {role === "admin" && (
          <NavLink to="/admin" className="link">
            Admin
          </NavLink>
        )}

        {role === "student" && (
          <NavLink to="/become-vendor" className="link">
            Sell food
          </NavLink>
        )}

        {user ? (
          <>
            <span className="user-name">
              Hi, {profile?.name || user.displayName || user.email}
              {role && ` (${role})`}
            </span>

            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login" className="link">
            Log in
          </NavLink>
        )}
      </nav>
    </header>
  );
}

export default Header;
