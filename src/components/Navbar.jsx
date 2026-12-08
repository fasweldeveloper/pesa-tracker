
import { FaBars, FaBell, FaSearch } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const titles = {
  "/": ["Dashboard", "Welcome back! Here's your financial overview."],
  "/transactions": ["Transactions", "Review and manage your money activity."],
  "/add-transaction": ["Add Transaction", "Record your income or expenses."],
  "/budgets": ["Budgets", "Plan your spending and stay on track."],
  "/savings": ["Savings Goals", "Make progress towards what matters."],
  "/reports": ["Reports", "Understand where your money goes."],
  "/categories": ["Categories", "Organise your finances."],
  "/settings": ["Settings", "Manage your preferences."]
};

export default function Navbar({ onMenu }) {
  const location = useLocation();

  const [title, subtitle] =
    titles[location.pathname] || titles["/"];

  return (
    <header className="topbar">

      <button className="menu-button" onClick={onMenu}>
        <FaBars />
      </button>

      <div className="page-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="top-actions">
        <button className="icon-button search-button">
          <FaSearch />
        </button>

        <button className="icon-button notification-button">
          <FaBell />
          <i />
        </button>

        <div className="top-avatar">FC</div>
      </div>

    </header>
  );
}
