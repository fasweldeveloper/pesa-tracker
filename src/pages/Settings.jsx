
import {
  FaUser,
  FaGlobe,
  FaShieldAlt,
  FaDatabase
} from "react-icons/fa";

import { useStore } from "../data/store";

export default function Settings() {
  const {
    currency,
    setCurrency,
    transactions,
    setTransactions
  } = useStore();

  const reset = () => {
    if (
      window.confirm(
        "Reset all transaction records? This cannot be undone."
      )
    ) {
      setTransactions([]);
    }
  };

  return (
    <div className="page-content">

      <div className="welcome-row">
        <div>
          <span className="eyebrow">PREFERENCES</span>
          <h2>Settings</h2>
          <p>Customise your personal finance workspace.</p>
        </div>
      </div>

      <section className="panel settings-panel">

        <div className="settings-heading">
          <div className="settings-icon">
            <FaUser />
          </div>

          <div>
            <h3>Profile Preferences</h3>
            <p>Basic details for your workspace.</p>
          </div>
        </div>

        <div className="settings-row">
          <div>
            <strong>Account Name</strong>
            <small>Name displayed in your dashboard.</small>
          </div>

          <span className="settings-value">
            My Account
          </span>
        </div>

        <div className="settings-heading">
          <div className="settings-icon">
            <FaGlobe />
          </div>

          <div>
            <h3>Regional Settings</h3>
            <p>Choose how amounts are displayed.</p>
          </div>
        </div>

        <div className="settings-row">
          <div>
            <strong>Currency</strong>
            <small>Used throughout the application.</small>
          </div>

          <select
            value={currency}
            onChange={e => setCurrency(e.target.value)}
          >
            <option value="KES">Kenyan Shilling (KES)</option>
            <option value="USD">US Dollar (USD)</option>
            <option value="EUR">Euro (EUR)</option>
            <option value="GBP">British Pound (GBP)</option>
          </select>
        </div>

        <div className="settings-heading">
          <div className="settings-icon">
            <FaShieldAlt />
          </div>

          <div>
            <h3>Privacy & Data</h3>
            <p>
              Your demo data is stored in this browser.
            </p>
          </div>
        </div>

        <div className="settings-row">
          <div>
            <strong>Saved Transactions</strong>
            <small>
              {transactions.length} records stored on this device.
            </small>
          </div>

          <span className="status-good">
            Local Storage
          </span>
        </div>

        <div className="settings-heading">
          <div className="settings-icon">
            <FaDatabase />
          </div>

          <div>
            <h3>Data Management</h3>
            <p>Clear transaction history from this browser.</p>
          </div>
        </div>

        <div className="settings-row">
          <div>
            <strong>Reset Transactions</strong>
            <small>
              This removes all saved transaction records.
            </small>
          </div>

          <button className="danger-button" onClick={reset}>
            Clear Transactions
          </button>
        </div>

      </section>

      <p className="settings-note">
        Pesa Tracker is a frontend learning project. It does not
        connect to a bank or provide secure financial account services.
      </p>

    </div>
  );
}
