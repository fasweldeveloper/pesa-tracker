
import { useState } from "react";
import { FaBullseye, FaPlus } from "react-icons/fa";

import { useStore, money } from "../data/store";

export default function Budgets() {
  const { budgets, addBudget, currency } = useStore();

  const [form, setForm] = useState({
    category: "Food",
    limit: ""
  });

  const [show, setShow] = useState(false);

  const submit = e => {
    e.preventDefault();

    if (Number(form.limit) > 0) {
      addBudget(form);

      setForm({
        category: "Food",
        limit: ""
      });

      setShow(false);
    }
  };

  const totalLimit = budgets.reduce(
    (s, b) => s + Number(b.limit), 0
  );

  const totalSpent = budgets.reduce(
    (s, b) => s + Number(b.spent), 0
  );

  return (
    <div className="page-content">

      <div className="welcome-row">
        <div>
          <span className="eyebrow">SPENDING PLAN</span>
          <h2>Your Budgets</h2>
          <p>Set limits and monitor your spending categories.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShow(!show)}
        >
          <FaPlus /> Create Budget
        </button>
      </div>

      <div className="mini-summary">

        <div>
          <small>Total Budget</small>
          <strong>{money(totalLimit, currency)}</strong>
        </div>

        <div>
          <small>Total Spent</small>
          <strong className="negative">
            {money(totalSpent, currency)}
          </strong>
        </div>

        <div>
          <small>Remaining</small>
          <strong className="positive">
            {money(totalLimit - totalSpent, currency)}
          </strong>
        </div>

      </div>

      {show && (
        <form className="panel inline-form" onSubmit={submit}>

          <label className="field">
            Category

            <input
              value={form.category}
              onChange={e => setForm({
                ...form,
                category: e.target.value
              })}
              required
            />
          </label>

          <label className="field">
            Budget Limit (KES)

            <input
              type="number"
              min="1"
              value={form.limit}
              onChange={e => setForm({
                ...form,
                limit: e.target.value
              })}
              required
            />
          </label>

          <button className="primary-button">
            Save Budget
          </button>

        </form>
      )}

      <div className="budget-cards">

        {budgets.map(b => {
          const percent = Math.round(
            b.spent / b.limit * 100
          );

          return (
            <article className="panel budget-card" key={b.id}>

              <div className="budget-card-top">

                <div className="budget-symbol">
                  <FaBullseye />
                </div>

                <span className={
                  percent >= 100 ? "status-danger" : "status-good"
                }>
                  {percent >= 100
                    ? "Over Limit"
                    : percent >= 80
                    ? "Almost There"
                    : "On Track"}
                </span>

              </div>

              <h3>{b.category}</h3>

              <div className="budget-amount">
                <strong>{money(b.spent, currency)}</strong>
                <span>of {money(b.limit, currency)}</span>
              </div>

              <div className="progress-track large">
                <div
                  className={percent > 100 ? "over-budget" : ""}
                  style={{
                    width: `${Math.min(100, percent)}%`
                  }}
                />
              </div>

              <div className="budget-card-foot">
                <span>{percent}% used</span>

                <strong>
                  {money(Math.max(0, b.limit - b.spent), currency)} left
                </strong>
              </div>

            </article>
          );
        })}

      </div>

    </div>
  );
}
