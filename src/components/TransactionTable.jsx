
import {
  FaArrowDown,
  FaArrowUp,
  FaTrash
} from "react-icons/fa";

import { money } from "../data/store";

export default function TransactionTable({
  items,
  currency = "KES",
  onDelete,
  compact = false
}) {
  if (!items.length) {
    return (
      <div className="empty-state">
        No transactions yet. Add your first transaction.
      </div>
    );
  }

  return (
    <div className="table-wrap">

      <table className="data-table">

        <thead>
          <tr>
            <th>DESCRIPTION</th>
            <th>CATEGORY</th>
            <th>DATE</th>
            <th>AMOUNT</th>
            {onDelete && <th></th>}
          </tr>
        </thead>

        <tbody>
          {items.map(item => (
            <tr key={item.id}>

              <td>
                <div className="transaction-name">

                  <span className={`transaction-type ${item.type}`}>
                    {item.type === "income"
                      ? <FaArrowDown />
                      : <FaArrowUp />}
                  </span>

                  <div>
                    <strong>{item.title}</strong>
                    {!compact && (
                      <small>{item.note || item.type}</small>
                    )}
                  </div>

                </div>
              </td>

              <td>
                <span className="category-pill">
                  {item.category}
                </span>
              </td>

              <td className="date-cell">
                {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                  "en-KE",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                  }
                )}
              </td>

              <td className={`amount-cell ${item.type}`}>
                {item.type === "income" ? "+" : "−"}
                {money(item.amount, currency)}
              </td>

              {onDelete && (
                <td>
                  <button
                    className="delete-button"
                    onClick={() => onDelete(item.id)}
                    title="Delete transaction"
                  >
                    <FaTrash />
                  </button>
                </td>
              )}

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
