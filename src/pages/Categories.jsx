
import { useState } from "react";
import { FaTags, FaPlus } from "react-icons/fa";

import { useStore } from "../data/store";

export default function Categories() {
  const {
    categories,
    addCategory,
    transactions
  } = useStore();

  const [name, setName] = useState("");
  const [kind, setKind] = useState("Expense");

  const counts = categories.map(c => ({
    name: c,
    count: transactions.filter(
      t => t.category === c
    ).length
  }));

  const submit = e => {
    e.preventDefault();

    if (name.trim()) {
      addCategory(name);
      setName("");
    }
  };

  return (
    <div className="page-content">

      <div className="welcome-row">
        <div>
          <span className="eyebrow">ORGANISE YOUR FINANCES</span>
          <h2>Categories</h2>
          <p>
            Organise your income and expenses.
          </p>
        </div>
      </div>

      <form className="panel inline-form category-form" onSubmit={submit}>

        <label className="field">
          New Category Name

          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Education"
            required
          />
        </label>

        <label className="field">
          Category Type

          <select
            value={kind}
            onChange={e => setKind(e.target.value)}
          >
            <option>Expense</option>
            <option>Income</option>
            <option>Both</option>
          </select>
        </label>

        <button className="primary-button">
          <FaPlus /> Add Category
        </button>

      </form>

      <div className="category-grid">

        {counts.map((c, i) => (
          <article className="panel category-card" key={c.name}>

            <div className={`category-icon category-color-${i % 5}`}>
              <FaTags />
            </div>

            <div>
              <h3>{c.name}</h3>
              <p>
                {c.count} transaction{c.count === 1 ? "" : "s"}
              </p>
            </div>

            <span className="category-type-label">
              {kind}
            </span>

          </article>
        ))}

      </div>

    </div>
  );
}
