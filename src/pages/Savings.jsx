
import { useState } from "react";

import {
  FaPiggyBank,
  FaPlus,
  FaArrowUp
} from "react-icons/fa";

import { useStore, money } from "../data/store";

export default function Savings() {
  const { goals, addGoal, addToGoal, currency } = useStore();

  const [show, setShow] = useState(false);

  const [form, setForm] = useState({
    name: "",
    target: "",
    saved: "0",
    deadline: ""
  });

  const [contributions, setContributions] = useState({});

  const submit = e => {
    e.preventDefault();

    if (Number(form.target) > 0) {
      addGoal(form);

      setForm({
        name: "",
        target: "",
        saved: "0",
        deadline: ""
      });

      setShow(false);
    }
  };

  const contribute = id => {
    const amount = Number(contributions[id]);

    if (amount > 0) {
      addToGoal(id, amount);

      setContributions({
        ...contributions,
        [id]: ""
      });
    }
  };

  const totalSaved = goals.reduce(
    (s, g) => s + Number(g.saved), 0
  );

  const totalTarget = goals.reduce(
    (s, g) => s + Number(g.target), 0
  );

  return (
    <div className="page-content">

      <div className="welcome-row">
        <div>
          <span className="eyebrow">SAVE WITH PURPOSE</span>
          <h2>Savings Goals</h2>
          <p>Give your money a purpose and track every milestone.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShow(!show)}
        >
          <FaPlus /> New Savings Goal
        </button>
      </div>

      <div className="mini-summary">

        <div>
          <small>Total Saved</small>
          <strong className="positive">
            {money(totalSaved, currency)}
          </strong>
        </div>

        <div>
          <small>Target Amount</small>
          <strong>{money(totalTarget, currency)}</strong>
        </div>

        <div>
          <small>Goals</small>
          <strong>{goals.length}</strong>
        </div>

      </div>

      {show && (
        <form className="panel inline-form savings-form" onSubmit={submit}>

          <label className="field">
            Goal Name
            <input
              value={form.name}
              onChange={e => setForm({
                ...form,
                name: e.target.value
              })}
              required
            />
          </label>

          <label className="field">
            Target (KES)
            <input
              type="number"
              min="1"
              value={form.target}
              onChange={e => setForm({
                ...form,
                target: e.target.value
              })}
              required
            />
          </label>

          <label className="field">
            Already Saved
            <input
              type="number"
              min="0"
              value={form.saved}
              onChange={e => setForm({
                ...form,
                saved: e.target.value
              })}
            />
          </label>

          <label className="field">
            Target Date
            <input
              type="date"
              value={form.deadline}
              onChange={e => setForm({
                ...form,
                deadline: e.target.value
              })}
            />
          </label>

          <button className="primary-button">
            Create Goal
          </button>

        </form>
      )}

      <div className="goals-grid">

        {goals.map(g => {
          const percent = Math.min(
            100,
            Math.round(g.saved / g.target * 100)
          );

          return (
            <article className="panel goal-card" key={g.id}>

              <div className="goal-icon">
                <FaPiggyBank />
              </div>

              <h3>{g.name}</h3>

              <p className="goal-deadline">
                {g.deadline
                  ? `Target date: ${new Date(
                      `${g.deadline}T00:00:00`
                    ).toLocaleDateString("en-KE")}`
                  : "No target date set"}
              </p>

              <div className="goal-progress-label">
                <strong>{money(g.saved, currency)}</strong>
                <span>{percent}%</span>
              </div>

              <div className="progress-track large">
                <div style={{ width: `${percent}%` }} />
              </div>

              <div className="goal-target">
                of {money(g.target, currency)} target
              </div>

              <div className="contribute-row">

                <input
                  type="number"
                  min="1"
                  placeholder="Amount to add"
                  value={contributions[g.id] || ""}
                  onChange={e => setContributions({
                    ...contributions,
                    [g.id]: e.target.value
                  })}
                />

                <button onClick={() => contribute(g.id)}>
                  <FaArrowUp /> Add
                </button>

              </div>

            </article>
          );
        })}

      </div>

    </div>
  );
}
