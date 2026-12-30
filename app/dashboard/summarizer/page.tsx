
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Copy,
  FileText,
  LoaderCircle,
  RotateCcw,
  Check,
} from "lucide-react";

export default function SummarizerPage() {
  const [text, setText] = useState("");
  const [length, setLength] = useState("Medium");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function generateSummary() {
    if (!text.trim()) {
      setError("Please enter some text first.");
      return;
    }

    setLoading(true);
    setError("");
    setSummary("");

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text, length }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to summarize text.");
      }

      setSummary(data.summary);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Unable to copy. Please copy the text manually.");
    }
  }

  function resetForm() {
    setText("");
    setSummary("");
    setError("");
    setCopied(false);
  }

  return (
    <main className="min-h-screen bg-[#F7F6F0] px-5 py-7 text-[#24241F] md:px-10">
      <div className="mx-auto max-w-[1050px]">
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-[11px] font-bold text-[#77766C] hover:text-[#315BE8]"
        >
          <ArrowLeft size={15} />
          Back to workspace
        </Link>

        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[9px] font-black tracking-[0.2em] text-[#925BC4]">
              <Sparkles size={13} />
              AI WRITING TOOL
            </div>

            <h1 className="text-[35px] font-black tracking-[-1.8px] sm:text-[42px]">
              Text summarizer<span className="text-[#925BC4]">.</span>
            </h1>

            <p className="mt-2 text-[12px] text-[#89877D]">
              Turn lengthy content into clear, useful insights.
            </p>
          </div>

          <button
            onClick={resetForm}
            className="flex items-center gap-2 rounded-full border border-[#E5E2D9] bg-white px-4 py-2.5 text-[11px] font-bold hover:border-[#925BC4]"
          >
            <RotateCcw size={13} />
            Start fresh
          </button>
        </header>

        <section className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          {/* INPUT */}
          <div className="rounded-2xl border border-[#E5E2D9] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-black">Your content</h2>
              <FileText size={17} className="text-[#925BC4]" />
            </div>

            <p className="mt-1 text-[10px] text-[#929087]">
              Paste an article, notes, document content or any long text.
            </p>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your text here..."
              maxLength={20000}
              className="mt-5 min-h-[260px] w-full resize-y rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] p-4 text-[12px] leading-6 outline-none placeholder:text-[#B0AEA4] focus:border-[#925BC4]"
            />

            <div className="mt-2 flex justify-between text-[10px] text-[#929087]">
              <span>{text.trim() ? text.trim().split(/\s+/).length : 0} words</span>
              <span>{text.length}/20,000 characters</span>
            </div>

            <div className="mt-5">
              <label className="text-[11px] font-bold">
                Summary length
              </label>

              <div className="mt-2 grid grid-cols-3 gap-2">
                {["Short", "Medium", "Detailed"].map((option) => (
                  <button
                    key={option}
                    onClick={() => setLength(option)}
                    className={`rounded-lg border px-2 py-3 text-[10px] font-bold transition ${
                      length === option
                        ? "border-[#925BC4] bg-[#F0E8FA] text-[#7946AA]"
                        : "border-[#E5E2D9] text-[#77766C] hover:bg-[#F7F6F0]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-[#FCE9E1] px-3 py-2 text-[11px] text-[#C44E30]">
                {error}
              </p>
            )}

            <button
              onClick={generateSummary}
              disabled={loading || !text.trim()}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#925BC4] px-5 py-3.5 text-[11px] font-bold text-white transition hover:bg-[#7946AA] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <LoaderCircle size={15} className="animate-spin" />
                  Summarizing...
                </>
              ) : (
                <>
                  <Sparkles size={15} />
                  Generate summary
                </>
              )}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="flex min-h-[430px] flex-col rounded-2xl border border-[#E5E2D9] bg-[#EEECE3] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-black tracking-[0.18em] text-[#925BC4]">
                  YOUR RESULT
                </p>
                <h2 className="mt-1 text-[16px] font-black">
                  The short version.
                </h2>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0E8FA] text-[#925BC4]">
                <Sparkles size={17} />
              </div>
            </div>

            {summary ? (
              <>
                <div className="mt-5 flex-1 whitespace-pre-wrap rounded-xl border border-[#E5E2D9] bg-white p-4 text-[12px] leading-7 text-[#4F4E47]">
                  {summary}
                </div>

                <button
                  onClick={copySummary}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#24251F] px-5 py-3 text-[11px] font-bold text-white hover:bg-[#315BE8]"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied!" : "Copy summary"}
                </button>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#F0E8FA] text-[#925BC4]">
                  <FileText size={28} />
                </div>
                <p className="mt-5 text-[13px] font-bold">
                  Your summary will appear here
                </p>
                <p className="mt-2 max-w-[230px] text-[10px] leading-5 text-[#929087]">
                  Add your content and let AI find the important points for you.
                </p>
              </div>
            )}
          </div>
        </section>

        <footer className="mt-8 border-t border-[#E5E2D9] pt-4 text-center text-[10px] text-[#A09E94]">
          Solveora AI · Less reading, more understanding.
        </footer>
      </div>
    </main>
  );
}
