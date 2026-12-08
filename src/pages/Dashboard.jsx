
import { Link } from "react-router-dom";

import {
  FaArrowDown,
  FaArrowUp,
  FaWallet,
  FaPiggyBank,
  FaPlus,
  FaArrowRight,
  FaChartLine
} from "react-icons/fa";

import StatCard from "../components/StatCard";
import TransactionTable from "../components/TransactionTable";

import { useStore, money } from "../data/store";

export default function Dashboard() {
  const {
    transactions,
    budgets,
    goals,
    totals,
    currency
  } = useStore();

  const recent = transactions.slice(0, 5);

  const expenseByCategory = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

  const maxExpense = Math.max(
    1,
    ...Object.values(expenseByCategory)
  );

  const colors = [
    "#5b7cfa",
    "#18b78a",
    "#f5a623",
    "#a78bfa",
    "#ef7185"
  ];

  return (
    <div className="page-content">

      <div className="welcome-row">
        <div>
          <span className="eyebrow">
            YOUR MONEY AT A GLANCE
          </span>

          <h2>Financial Overview</h2>

          <p>
            Here's what's happening with your finances.
          </p>
        </div>

        <Link
          className="primary-button"
          to="/add-transaction"
        >
          <FaPlus /> Add Transaction
        </Link>
      </div>

      <section className="stats-grid">

        <StatCard
          title="Total Balance"
          amount={money(totals.balance, currency)}
          icon={FaWallet}
          tone="blue"
          change="Available"
          note="Current balance"
        />

        <StatCard
          title="Total Income"
          amount={money(totals.income, currency)}
          icon={FaArrowDown}
          tone="green"
          change="Money in"
          note="All recorded income"
        />

        <StatCard
          title="Total Expenses"
          amount={money(totals.expense, currency)}
          icon={FaArrowUp}
          tone="orange"
          change="Money out"
          note="All recorded expenses"
        />

        <StatCard
          title="Savings Goals"
          amount={goals.length}
          icon={FaPiggyBank}
          tone="purple"
          change="Active goals"
          note="Your savings targets"
        />

      </section>

      <section className="dashboard-grid">

        <div className="panel recent-panel">

          <div className="panel-heading">
            <div>
              <h3>Recent Transactions</h3>
              <p>Your latest money activity</p>
            </div>

            <Link to="/transactions" className="text-link">
              View All <FaArrowRight />
            </Link>
          </div>

          <TransactionTable
            items={recent}
            currency={currency}
            compact
          />

        </div>

        <div className="panel spending-panel">

          <div className="panel-heading">
            <div>
              <h3>Spending Breakdown</h3>
              <p>Expenses by category</p>
            </div>

            <FaChartLine className="muted-icon" />
          </div>

          {Object.keys(expenseByCategory).length ? (
            <div className="spending-list">

              {Object.entries(expenseByCategory)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([name, value], i) => (
                  <div className="spending-item" key={name}>

                    <div className="spending-label">
                      <span>
                        <i style={{
                          background: colors[i % colors.length]
                        }} />
                        {name}
                      </span>

                      <strong>
                        {money(value, currency)}
                      </strong>
                    </div>

                    <div className="progress-track">
                      <div
                        style={{
                          width: `${value / maxExpense * 100}%`,
                          background: colors[i % colors.length]
                        }}
                      />
                    </div>

                  </div>
                ))}

            </div>
          ) : (
            <div className="empty-state">
              No expense data yet.
            </div>
          )}

        </div>

      </section>

      <section className="panel budget-preview">

        <div className="panel-heading">
          <div>
            <h3>Budget Snapshot</h3>
            <p>Keep your spending within limits</p>
          </div>

          <Link to="/budgets" className="text-link">
            Manage Budgets <FaArrowRight />
          </Link>
        </div>

        <div className="budget-grid">

          {budgets.slice(0, 3).map(b => (
            <div className="budget-mini" key={b.id}>

              <div className="budget-mini-head">
                <strong>{b.category}</strong>
                <span>
                  {Math.round(b.spent / b.limit * 100)}%
                </span>
              </div>

              <div className="progress-track">
                <div
                  className={b.spent > b.limit ? "over-budget" : ""}
                  style={{
                    width: `${Math.min(
                      100,
                      b.spent / b.limit * 100
                    )}%`
                  }}
                />
              </div>

              <small>
                {money(b.spent, currency)} of {money(b.limit, currency)}
              </small>

            </div>
          ))}

        </div>
      </section>

    </div>
  );
}
