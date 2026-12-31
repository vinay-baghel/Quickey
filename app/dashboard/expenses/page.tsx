
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowDownRight,
  Plus,
  Trash2,
  Pencil,
  Wallet,
  X,
  Receipt,
} from "lucide-react";

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  payment: string;
};

const categories = ["Food", "Travel", "Software", "Marketing", "Other"];

const emptyForm = {
  title: "",
  amount: "",
  category: "Food",
  date: "",
  payment: "UPI",
};

export default function ExpenseTrackerPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [currentMonth, setCurrentMonth] = useState("");
  const [todayDate, setTodayDate] = useState("");

  async function fetchExpenses() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/expenses");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load expenses.");
      }

      setExpenses(
        data.expenses.map((expense: any) => ({
          id: expense._id,
          title: expense.title,
          amount: expense.amount,
          category: expense.category,
          date: expense.date,
          payment: expense.payment,
        }))
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    setTodayDate(today);
   setCurrentMonth(new Date().toISOString().slice(0, 7));

    setForm((previous) => ({
      ...previous,
      date: previous.date || today,
    }));

    fetchExpenses();
  }, []);

  const monthlyExpenses = useMemo(
    () =>
      expenses.filter((expense) =>
        expense.date.startsWith(currentMonth)
      ),
    [expenses, currentMonth]
  );

  const monthlyTotal = monthlyExpenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const allTotal = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const categoryTotals = categories
    .map((category) => ({
      name: category,
      total: monthlyExpenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + expense.amount, 0),
    }))
    .filter((item) => item.total > 0)
    .sort((a, b) => b.total - a.total);

  function updateField(name: string, value: string) {
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function saveExpense(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const amount = Number(form.amount);

    if (!form.title.trim() || !Number.isFinite(amount) || amount <= 0) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      const response = await fetch("/api/expenses", {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...(editingId ? { id: editingId } : {}),
          ...form,
          amount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save expense.");
      }

      if (editingId) {
        setExpenses((previous) =>
          previous.map((expense) =>
            expense.id === editingId
              ? {
                  id: data.expense._id,
                  title: data.expense.title,
                  amount: data.expense.amount,
                  category: data.expense.category,
                  date: data.expense.date,
                  payment: data.expense.payment,
                }
              : expense
          )
        );
      } else {
        const newExpense: Expense = {
          id: data.expense._id,
          title: data.expense.title,
          amount: data.expense.amount,
          category: data.expense.category,
          date: data.expense.date,
          payment: data.expense.payment,
        };

        setExpenses((previous) => [newExpense, ...previous]);
      }

      setForm({ ...emptyForm, date: todayDate });
      setEditingId(null);
      setShowForm(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  function editExpense(expense: Expense) {
    setForm({
      title: expense.title,
      amount: String(expense.amount),
      category: expense.category,
      date: expense.date,
      payment: expense.payment,
    });

    setEditingId(expense.id);
    setShowForm(true);
  }

  async function deleteExpense(id: string) {
    if (!window.confirm("Delete this expense?")) return;

    try {
      setError("");

      const response = await fetch("/api/expenses", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete expense.");
      }

      setExpenses((previous) =>
        previous.filter((expense) => expense.id !== id)
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <main className="min-h-screen bg-[#F7F6F0] px-5 py-7 text-[#24241F] md:px-10">
      <div className="mx-auto max-w-[1050px]">
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-[11px] font-bold text-[#77766C] transition hover:text-[#315BE8]"
        >
          <ArrowLeft size={15} />
          Back to workspace
        </Link>

        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[9px] font-black tracking-[0.2em] text-[#D95A38]">
              <span className="h-2 w-2 rounded-full bg-[#D95A38]" />
              BUSINESS TOOL
            </div>

            <h1 className="text-[34px] font-black tracking-[-1.8px] sm:text-[42px]">
              Expense tracker<span className="text-[#D95A38]">.</span>
            </h1>

            <p className="mt-2 text-[12px] text-[#89877D]">
              Keep track of where your money goes.
            </p>
          </div>

          <button
            onClick={() => {
              setForm({ ...emptyForm, date: todayDate });
              setEditingId(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-full bg-[#24251F] px-5 py-3 text-[11px] font-bold text-white transition hover:bg-[#315BE8]"
          >
            <Plus size={15} />
            Add expense
          </button>
        </header>

        {error && (
          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-700">
            <span>{error}</span>
            <button onClick={() => setError("")} aria-label="Dismiss error">
              <X size={16} />
            </button>
          </div>
        )}

        <section className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#315BE8] p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-white/70">
                THIS MONTH
              </span>
              <Wallet size={18} className="text-white/70" />
            </div>
            <p className="mt-5 text-[27px] font-black tracking-tight">
              {formatMoney(monthlyTotal)}
            </p>
            <p className="mt-1 text-[10px] text-white/65">
              Total monthly spending
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E2D9] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#929087]">
                ALL TIME SPENDING
              </span>
              <ArrowDownRight size={18} className="text-[#D95A38]" />
            </div>
            <p className="mt-5 text-[27px] font-black tracking-tight">
              {formatMoney(allTotal)}
            </p>
            <p className="mt-1 text-[10px] text-[#929087]">
              Across all recorded expenses
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E2D9] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#929087]">
                TRANSACTIONS
              </span>
              <Receipt size={18} className="text-[#39845B]" />
            </div>
            <p className="mt-5 text-[27px] font-black tracking-tight">
              {monthlyExpenses.length}
            </p>
            <p className="mt-1 text-[10px] text-[#929087]">
              Expenses this month
            </p>
          </div>
        </section>

        {showForm && (
          <section className="mt-6 rounded-2xl border border-[#E5E2D9] bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[16px] font-black">
                {editingId ? "Edit expense" : "Add new expense"}
              </h2>

              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                className="rounded-full p-2 text-[#89877D] hover:bg-[#F3F1EA]"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={saveExpense} className="grid gap-4 sm:grid-cols-2">
              <label className="text-[11px] font-bold">
                Expense name
                <input
                  required
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="e.g. Office lunch"
                  className="mt-2 w-full rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] px-3 py-3 text-[12px] font-normal outline-none focus:border-[#315BE8]"
                />
              </label>

              <label className="text-[11px] font-bold">
                Amount (₹)
                <input
                  required
                  min="1"
                  type="number"
                  value={form.amount}
                  onChange={(e) => updateField("amount", e.target.value)}
                  placeholder="e.g. 500"
                  className="mt-2 w-full rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] px-3 py-3 text-[12px] font-normal outline-none focus:border-[#315BE8]"
                />
              </label>

              <label className="text-[11px] font-bold">
                Category
                <select
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] px-3 py-3 text-[12px] font-normal outline-none focus:border-[#315BE8]"
                >
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>

              <label className="text-[11px] font-bold">
                Date
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => updateField("date", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] px-3 py-3 text-[12px] font-normal outline-none focus:border-[#315BE8]"
                />
              </label>

              <label className="text-[11px] font-bold sm:col-span-2">
                Payment method
                <select
                  value={form.payment}
                  onChange={(e) => updateField("payment", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] px-3 py-3 text-[12px] font-normal outline-none focus:border-[#315BE8]"
                >
                  <option>UPI</option>
                  <option>Cash</option>
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Bank Transfer</option>
                </select>
              </label>

              <div className="flex gap-2 sm:col-span-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#315BE8] px-5 py-3 text-[11px] font-bold text-white hover:bg-[#2449C6] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save changes"
                      : "Save expense"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                  }}
                  className="rounded-full border border-[#E5E2D9] px-5 py-3 text-[11px] font-bold hover:bg-[#F7F6F0]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="mt-8 rounded-2xl border border-[#E5E2D9] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] font-black tracking-[0.17em] text-[#D95A38]">
                SPENDING OVERVIEW
              </p>
              <h2 className="mt-1 text-[17px] font-black">
                Category breakdown
              </h2>
            </div>
            <span className="text-[10px] text-[#929087]">This month</span>
          </div>

          {loading ? (
            <p className="py-8 text-center text-[11px] text-[#929087]">
              Loading expenses...
            </p>
          ) : categoryTotals.length === 0 ? (
            <p className="py-8 text-center text-[11px] text-[#929087]">
              Your category breakdown will appear here.
            </p>
          ) : (
            <div className="mt-5 space-y-4">
              {categoryTotals.map((item, index) => {
                const percentage =
                  monthlyTotal > 0 ? (item.total / monthlyTotal) * 100 : 0;

                const colors = [
                  "#315BE8",
                  "#D95A38",
                  "#39845B",
                  "#9B70C6",
                  "#D3A832",
                ];

                return (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between text-[11px]">
                      <span className="font-bold">{item.name}</span>
                      <span className="font-semibold text-[#77766C]">
                        {formatMoney(item.total)}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#F0EFE9]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: colors[index % colors.length],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[9px] font-black tracking-[0.17em] text-[#315BE8]">
                YOUR RECORDS
              </p>
              <h2 className="mt-1 text-[19px] font-black">
                Recent expenses
              </h2>
            </div>

            <span className="text-[10px] text-[#929087]">
              {expenses.length} total
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white">
            {loading ? (
              <div className="px-5 py-14 text-center text-[11px] text-[#929087]">
                Loading your records...
              </div>
            ) : expenses.length === 0 ? (
              <div className="px-5 py-14 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCE9E1] text-[#D95A38]">
                  <Receipt size={22} />
                </div>

                <p className="mt-4 text-[13px] font-bold">
                  No expenses recorded yet
                </p>

                <p className="mt-1 text-[11px] text-[#929087]">
                  Add your first expense to get started.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#EEEDE6]">
                {expenses.map((expense) => (
                  <div
                    key={expense.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F3F1EA] text-[#77766C]">
                        <Receipt size={16} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-bold">
                          {expense.title}
                        </p>

                        <p className="mt-1 text-[10px] text-[#929087]">
                          {expense.category} · {expense.date} · {expense.payment}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[12px] font-black">
                        {formatMoney(expense.amount)}
                      </span>

                      <button
                        onClick={() => editExpense(expense)}
                        aria-label="Edit expense"
                        className="rounded-lg p-2 text-[#77766C] hover:bg-[#E8EEFF] hover:text-[#315BE8]"
                      >
                        <Pencil size={14} />
                      </button>

                      <button
                        onClick={() => deleteExpense(expense.id)}
                        aria-label="Delete expense"
                        className="rounded-lg p-2 text-[#77766C] hover:bg-[#FCE9E1] hover:text-[#D95A38]"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <footer className="mt-8 border-t border-[#E5E2D9] pt-4 text-center text-[10px] text-[#A09E94]">
          Quickey · Spend smarter, one entry at a time.
        </footer>
      </div>
    </main>
  );
}
