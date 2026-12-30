
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Mail,
  Sparkles,
  CheckCircle2,
  LoaderCircle,
  Trash2,
  Clock,
  RefreshCw,
} from "lucide-react";

type Reminder = {
  _id: string;
  customerName: string;
  amount: number;
  dueDate: string;
  tone: string;
  message: string;
  createdAt: string;
};

export default function ReminderPage() {
  const [customerName, setCustomerName] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tone, setTone] = useState("Friendly");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [deletingId, setDeletingId] = useState("");

  const fetchReminders = useCallback(async () => {
    try {
      setHistoryLoading(true);

      const response = await fetch("/api/reminder", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load reminders.");
      }

      setReminders(data.reminders || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load reminder history."
      );
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReminders();
  }, [fetchReminders]);

  const generateReminder = async () => {
    setError("");
    setMessage("");
    setCopied(false);

    if (!customerName.trim() || !amount || !dueDate) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError("Please enter a valid pending amount.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/reminder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName,
          amount,
          dueDate,
          tone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessage(data.message);
      await fetchReminders();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate reminder."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setError("Unable to copy message. Please copy it manually.");
    }
  };

  const deleteReminder = async (id: string) => {
    if (!window.confirm("Delete this reminder permanently?")) return;

    setDeletingId(id);
    setError("");

    try {
      const response = await fetch("/api/reminder", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to delete reminder.");
      }

      setReminders((prev) => prev.filter((item) => item._id !== id));

      if (reminders.find((item) => item._id === id)?.message === message) {
        setMessage("");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete reminder."
      );
    } finally {
      setDeletingId("");
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F7F2] text-[#20201E]">
      <header className="flex h-[76px] items-center justify-between border-b border-[#E5E2D9] px-5 md:px-10">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-sm font-bold text-[#77766F] hover:text-[#315BE8]"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="flex items-center gap-2 font-black">
          <Mail size={19} className="text-[#E45B35]" />
          Payment Reminder
        </div>
      </header>

      <div className="mx-auto max-w-[1050px] px-5 py-10 md:px-10">
        <div className="mb-9">
          <p className="mb-2 text-xs font-black tracking-[0.2em] text-[#E45B35]">
            BUSINESS TOOL / 02
          </p>

          <h1 className="text-4xl font-black tracking-[-0.06em] md:text-5xl">
            Get paid, politely.
          </h1>

          <p className="mt-3 text-sm text-[#77766F]">
            Let AI find the right words for your payment follow-ups.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1fr_0.9fr]">
          <section className="rounded-[1.7rem] border border-[#E5E2D9] bg-white p-6 md:p-8">
            <div className="mb-7">
              <h2 className="text-lg font-black">Payment information</h2>
              <p className="mt-1 text-xs text-[#77766F]">
                Tell us about the pending payment.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-bold">
                  Customer name *
                </label>
                <input
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">
                  Pending amount (₹) *
                </label>
                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">
                  Payment due date *
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">
                  Message tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                >
                  <option value="Friendly">Friendly</option>
                  <option value="Professional">Professional</option>
                  <option value="Formal">Formal</option>
                  <option value="Firm but polite">Firm but polite</option>
                </select>
              </div>

              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-600">
                  {error}
                </p>
              )}

              <button
                onClick={generateReminder}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E45B35] px-5 py-4 text-sm font-black text-white transition hover:bg-[#C94B29] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Generating message...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Generate payment reminder
                  </>
                )}
              </button>
            </div>
          </section>

          <section className="h-fit rounded-[1.7rem] border border-[#E5E2D9] bg-white p-6 md:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black">Your reminder</h2>
                <p className="mt-1 text-xs text-[#77766F]">
                  AI-generated payment message
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFE1D4] text-[#E45B35]">
                <Mail size={22} />
              </div>
            </div>

            {message ? (
              <div className="mt-7">
                <div className="rounded-2xl bg-[#F8F7F2] p-5">
                  <p className="whitespace-pre-wrap text-sm leading-7 text-[#45443F]">
                    {message}
                  </p>
                </div>

                <button
                  onClick={copyMessage}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#20201E] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#315BE8]"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 size={17} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={17} />
                      Copy message
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-7 flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#DAD8CF] bg-[#F8F7F2] px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFE1D4] text-[#E45B35]">
                  <Sparkles size={25} />
                </div>
                <h3 className="mt-5 text-sm font-black">
                  Your message will appear here
                </h3>
                <p className="mt-2 max-w-[220px] text-xs leading-5 text-[#99978E]">
                  Fill in the payment details and generate your first reminder.
                </p>
              </div>
            )}

            <div className="mt-6 flex items-center gap-2 border-t border-[#E5E2D9] pt-5 text-[11px] text-[#99978E]">
              <Sparkles size={13} />
              Powered by Gemini AI
              <ArrowUpRight size={13} className="ml-auto" />
            </div>
          </section>
        </div>

        <section className="mt-9 rounded-[1.7rem] border border-[#E5E2D9] bg-white p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-black">
                <Clock size={19} className="text-[#E45B35]" />
                Reminder History
              </h2>
              <p className="mt-1 text-xs text-[#77766F]">
                Your previously generated payment reminders.
              </p>
            </div>

            <button
              onClick={fetchReminders}
              disabled={historyLoading}
              className="flex items-center gap-2 rounded-full border border-[#E5E2D9] px-4 py-2 text-xs font-bold hover:border-[#E45B35]"
            >
              <RefreshCw
                size={14}
                className={historyLoading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {historyLoading ? (
            <div className="flex justify-center py-12">
              <LoaderCircle size={24} className="animate-spin text-[#E45B35]" />
            </div>
          ) : reminders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#DAD8CF] bg-[#F8F7F2] px-5 py-12 text-center">
              <Mail size={28} className="mx-auto text-[#B7B4AA]" />
              <p className="mt-3 text-sm font-bold">No reminders yet</p>
              <p className="mt-1 text-xs text-[#99978E]">
                Your generated reminders will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {reminders.map((item) => (
                <div
                  key={item._id}
                  className="rounded-2xl border border-[#E5E2D9] bg-[#F8F7F2] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-sm font-black">
                        {item.customerName}
                      </h3>
                      <p className="mt-1 text-xs text-[#77766F]">
                        Due: {item.dueDate} · Tone: {item.tone}
                      </p>
                      <p className="mt-2 text-sm font-black text-[#E45B35]">
                        ₹{item.amount.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <button
                      onClick={() => deleteReminder(item._id)}
                      disabled={deletingId === item._id}
                      className="flex items-center gap-1 rounded-lg p-2 text-xs font-bold text-red-500 hover:bg-red-50 disabled:opacity-50"
                    >
                      {deletingId === item._id ? (
                        <LoaderCircle size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                      Delete
                    </button>
                  </div>

                  <div className="mt-3 rounded-xl bg-white p-3">
                    <p className="whitespace-pre-wrap text-xs leading-6 text-[#45443F]">
                      {item.message}
                    </p>

                    <button
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(item.message);
                          setCopied(true);
                          setMessage(item.message);
                        } catch {
                          setError("Unable to copy message.");
                        }
                      }}
                      className="mt-3 flex items-center gap-2 text-xs font-bold text-[#315BE8]"
                    >
                      <Copy size={14} />
                      Copy reminder
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
