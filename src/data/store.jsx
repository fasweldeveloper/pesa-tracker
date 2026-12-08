
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const StoreContext = createContext(null);

const starterTransactions = [
  {
    id: 1,
    title: "Monthly Salary",
    category: "Salary",
    type: "income",
    amount: 85000,
    date: "2026-12-01",
    note: "December salary"
  },
  {
    id: 2,
    title: "House Rent",
    category: "Housing",
    type: "expense",
    amount: 18000,
    date: "2026-12-02",
    note: "Monthly rent"
  },
  {
    id: 3,
    title: "Supermarket",
    category: "Shopping",
    type: "expense",
    amount: 6500,
    date: "2026-12-03",
    note: "Groceries"
  },
  {
    id: 4,
    title: "Freelance Website",
    category: "Freelance",
    type: "income",
    amount: 15000,
    date: "2026-12-04",
    note: "Website project"
  },
  {
    id: 5,
    title: "Transport",
    category: "Transport",
    type: "expense",
    amount: 2400,
    date: "2026-12-05",
    note: "Travel expenses"
  }
];

const starterBudgets = [
  { id: 1, category: "Food", limit: 12000, spent: 6500 },
  { id: 2, category: "Housing", limit: 20000, spent: 18000 },
  { id: 3, category: "Transport", limit: 6000, spent: 2400 },
  { id: 4, category: "Entertainment", limit: 5000, spent: 1800 }
];

const starterGoals = [
  {
    id: 1,
    name: "New Laptop",
    target: 120000,
    saved: 45000,
    deadline: "2027-05-30"
  },
  {
    id: 2,
    name: "Emergency Fund",
    target: 60000,
    saved: 25000,
    deadline: "2027-03-31"
  }
];

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [transactions, setTransactions] = useState(
    () => read("pesa-transactions", starterTransactions)
  );

  const [budgets, setBudgets] = useState(
    () => read("pesa-budgets", starterBudgets)
  );

  const [goals, setGoals] = useState(
    () => read("pesa-goals", starterGoals)
  );

  const [categories, setCategories] = useState(
    () => read("pesa-categories", [
      "Salary",
      "Freelance",
      "Food",
      "Housing",
      "Transport",
      "Bills",
      "Shopping",
      "Entertainment",
      "Health",
      "Other"
    ])
  );

  const [currency, setCurrency] = useState(
    () => read("pesa-currency", "KES")
  );

  useEffect(() => {
    localStorage.setItem(
      "pesa-transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("pesa-budgets", JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem("pesa-goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem(
      "pesa-categories",
      JSON.stringify(categories)
    );
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("pesa-currency", JSON.stringify(currency));
  }, [currency]);

  const totals = useMemo(() => {
    const income = transactions
      .filter(t => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const expense = transactions
      .filter(t => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    return {
      income,
      expense,
      balance: income - expense
    };
  }, [transactions]);

  const addTransaction = item => {
    setTransactions(prev => [
      { ...item, id: Date.now(), amount: Number(item.amount) },
      ...prev
    ]);
  };

  const deleteTransaction = id => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addBudget = item => {
    setBudgets(prev => [
      ...prev,
      {
        ...item,
        id: Date.now(),
        limit: Number(item.limit),
        spent: 0
      }
    ]);
  };

  const addGoal = item => {
    setGoals(prev => [
      ...prev,
      {
        ...item,
        id: Date.now(),
        target: Number(item.target),
        saved: Number(item.saved || 0)
      }
    ]);
  };

  const addToGoal = (id, amount) => {
    setGoals(prev =>
      prev.map(goal =>
        goal.id === id
          ? { ...goal, saved: Number(goal.saved) + Number(amount) }
          : goal
      )
    );
  };

  const addCategory = name => {
    const value = name.trim();

    if (value && !categories.includes(value)) {
      setCategories(prev => [...prev, value]);
    }
  };

  const value = {
    transactions,
    budgets,
    goals,
    categories,
    currency,
    setCurrency,
    totals,
    addTransaction,
    deleteTransaction,
    addBudget,
    addGoal,
    addToGoal,
    addCategory,
    setTransactions
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);

export const money = (amount, currency = "KES") =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(Number(amount || 0));
