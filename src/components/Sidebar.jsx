
import { NavLink } from "react-router-dom";

import {
  FaWallet,
  FaChartPie,
  FaExchangeAlt,
  FaPlusCircle,
  FaBullseye,
  FaPiggyBank,
  FaChartBar,
  FaTags,
  FaCog,
  FaTimes
} from "react-icons/fa";

const links = [
  { to: "/", label: "Dashboard", icon: FaChartPie, end: true },
  { to: "/transactions", label: "Transactions", icon: FaExchangeAlt },
  { to: "/add-transaction", label: "Add Transaction", icon: FaPlusCircle },
  { to: "/budgets", label: "Budgets", icon: FaBullseye },
  { to: "/savings", label: "Savings Goals", icon: FaPiggyBank },
  { to: "/reports", label: "Reports", icon: FaChartBar },
  { to: "/categories", label: "Categories", icon: FaTags },
  { to: "/settings", label: "Settings", icon: FaCog }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`sidebar-overlay ${open ? "show" : ""}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <FaWallet />
          </div>

          <div>
            <strong>Pesa<span>Tracker</span></strong>
            <small>PERSONAL FINANCE</small>
          </div>

          <button className="mobile-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <p className="nav-caption">WORKSPACE</p>

        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="help-card">
            <div className="help-icon">✦</div>
            <strong>Smart money habits</strong>
            <p>
              Small steps today build a better tomorrow.
            </p>
            <NavLink to="/reports">View insights</NavLink>
          </div>

          <div className="profile-mini">
            <div className="avatar">FC</div>
            <div>
              <strong>My Account</strong>
              <small>Personal workspace</small>
            </div>
          </div>

        </div>
      </aside>
    </>
  );
}
