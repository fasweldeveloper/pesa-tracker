
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { FaArrowLeft, FaSave } from "react-icons/fa";
import { useStore } from "../data/store";

export default function AddTransaction() {
  const { addTransaction, categories } = useStore();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().slice(0, 10),
    note: ""
  });

  const [error, setError] = useState("");

  const update = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = e => {
    e.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) {
      setError("Enter a description and an amount greater than zero.");
      return;
    }

    addTransaction(form);
    navigate("/transactions");
  };

  return (
    <div className="page-content form-page">

      <div className="welcome-row">
        <div>
          <span className="eyebrow">RECORD YOUR MONEY</span>
          <h2>New Transaction</h2>
          <p>Add income or an expense to your account.</p>
        </div>

        <Link to="/transactions" className="back-link">
          <FaArrowLeft /> Back to Transactions
        </Link>
      </div>

      <form className="panel form-panel" onSubmit={submit}>

        <div className="form-section-title">
          <h3>Transaction Details</h3>
          <p>Fields marked with * are required.</p>
        </div>

        <div className="type-switch">

          <button
            type="button"
            className={form.type === "income" ? "selected income-select" : ""}
            onClick={() => setForm({ ...form, type: "income" })}
          >
            Income
          </button>

          <button
            type="button"
            className={form.type === "expense" ? "selected expense-select" : ""}
            onClick={() => setForm({ ...form, type: "expense" })}
          >
            Expense
          </button>

        </div>

        <div className="form-grid">

          <label className="field full-field">
            Description *

            <input
              name="title"
              value={form.title}
              onChange={update}
              placeholder="e.g. Monthly Salary"
              required
            />
          </label>

          <label className="field">
            Amount (KES) *

            <input
              name="amount"
              type="number"
              min="1"
              value={form.amount}
              onChange={update}
              placeholder="Enter amount"
              required
            />
          </label>

          <label className="field">
            Category

            <select
              name="category"
              value={form.category}
              onChange={update}
            >
              {categories.map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="field">
            Date

            <input
              name="date"
              type="date"
              value={form.date}
              onChange={update}
              required
            />
          </label>

          <label className="field full-field">
            Notes (Optional)

            <textarea
              name="note"
              value={form.note}
              onChange={update}
              placeholder="Add extra details..."
              rows="4"
            />
          </label>

        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">

          <Link to="/transactions" className="secondary-button">
            Cancel
          </Link>

          <button className="primary-button" type="submit">
            <FaSave /> Save Transaction
          </button>

        </div>

      </form>

    </div>
  );
}
