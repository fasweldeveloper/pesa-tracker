
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaSearch } from "react-icons/fa";

import TransactionTable from "../components/TransactionTable";
import { useStore, money } from "../data/store";

export default function Transactions() {
  const {
    transactions,
    deleteTransaction,
    currency
  } = useStore();

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  const filtered = useMemo(() => {
    return transactions.filter(t =>
      (type === "all" || t.type === type) &&
      `${t.title} ${t.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [transactions, type, search]);

  const income = filtered
    .filter(t => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);

  const expense = filtered
    .filter(t => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);

  return (
    <div className="page-content">

      <div className="welcome-row">
        <div>
          <span className="eyebrow">MONEY ACTIVITY</span>
          <h2>All Transactions</h2>
          <p>Search, filter and manage your records.</p>
        </div>

        <Link
          className="primary-button"
          to="/add-transaction"
        >
          <FaPlus /> Add Transaction
        </Link>
      </div>

      <div className="mini-summary">

        <div>
          <small>Income Shown</small>
          <strong className="positive">
            {money(income, currency)}
          </strong>
        </div>

        <div>
          <small>Expenses Shown</small>
          <strong className="negative">
            {money(expense, currency)}
          </strong>
        </div>

        <div>
          <small>Records</small>
          <strong>{filtered.length}</strong>
        </div>

      </div>

      <section className="panel">

        <div className="filter-row">

          <div className="search-field">
            <FaSearch />

            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search transactions..."
            />
          </div>

          <select
            value={type}
            onChange={e => setType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expenses</option>
          </select>

        </div>

        <TransactionTable
          items={filtered}
          currency={currency}
          onDelete={deleteTransaction}
        />

      </section>

    </div>
  );
}
