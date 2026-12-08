
import {
  FaChartBar,
  FaArrowDown,
  FaArrowUp,
  FaLightbulb
} from "react-icons/fa";

import { useStore, money } from "../data/store";

export default function Reports() {
  const { transactions, totals, currency } = useStore();

  const expenses = transactions.filter(
    t => t.type === "expense"
  );

  const grouped = expenses.reduce((a, t) => {
    a[t.category] = (a[t.category] || 0) + Number(t.amount);
    return a;
  }, {});

  const rows = Object.entries(grouped).sort(
    (a, b) => b[1] - a[1]
  );

  const max = Math.max(
    1,
    ...rows.map(r => r[1])
  );

  const savingsRate = totals.income > 0
    ? Math.max(
        0,
        Math.round(
          (totals.income - totals.expense) /
          totals.income * 100
        )
      )
    : 0;

  return (
    <div className="page-content">

      <div className="welcome-row">
        <div>
          <span className="eyebrow">YOUR FINANCIAL HEALTH</span>
          <h2>Reports & Insights</h2>
          <p>Useful summaries based on your recorded transactions.</p>
        </div>

        <div className="report-date">
          All recorded activity
        </div>
      </div>

      <div className="stats-grid report-stats">

        <div className="stat-card">
          <div className="stat-top">
            <span>Total Income</span>
            <div className="stat-icon green">
              <FaArrowDown />
            </div>
          </div>

          <h2>{money(totals.income, currency)}</h2>
          <div className="stat-foot">All-time income records</div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Total Expenses</span>
            <div className="stat-icon orange">
              <FaArrowUp />
            </div>
          </div>

          <h2>{money(totals.expense, currency)}</h2>
          <div className="stat-foot">All-time expense records</div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Net Savings Rate</span>
            <div className="stat-icon purple">
              <FaChartBar />
            </div>
          </div>

          <h2>{savingsRate}%</h2>
          <div className="stat-foot">
            Income remaining after expenses
          </div>
        </div>

      </div>

      <div className="dashboard-grid reports-grid">

        <section className="panel">

          <div className="panel-heading">
            <div>
              <h3>Expenses by Category</h3>
              <p>Where your money is going</p>
            </div>
          </div>

          {rows.length ? (
            <div className="report-bars">

              {rows.map(([name, value]) => (
                <div className="report-bar-row" key={name}>

                  <div>
                    <strong>{name}</strong>
                    <span>{money(value, currency)}</span>
                  </div>

                  <div className="progress-track">
                    <div
                      style={{
                        width: `${value / max * 100}%`
                      }}
                    />
                  </div>

                </div>
              ))}

            </div>
          ) : (
            <div className="empty-state">
              Add expense transactions to see your report.
            </div>
          )}

        </section>

        <section className="panel insight-panel">

          <div className="insight-icon">
            <FaLightbulb />
          </div>

          <h3>Your Money Insight</h3>

          <p>
            {totals.balance >= 0
              ? "Your recorded income is higher than your expenses. Keep building that positive balance."
              : "Your recorded expenses are higher than your income. Review your spending and adjust your budget."}
          </p>

          <div className="insight-number">
            {money(totals.balance, currency)}
            <small>Net Balance</small>
          </div>

        </section>

      </div>

    </div>
  );
}
