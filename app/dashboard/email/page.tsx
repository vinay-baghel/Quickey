
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Mail,
  Sparkles,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

export default function EmailPage() {
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [tone, setTone] = useState("Professional");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generateEmail = async () => {
    setError("");
    setEmail("");
    setCopied(false);

    if (!purpose.trim()) {
      setError("Please enter the purpose of your email.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recipient,
          purpose,
          keyPoints,
          tone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setEmail(data.email);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate email."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setError("Unable to copy email. Please copy it manually.");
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
          AI Email Generator
        </div>
      </header>

      <div className="mx-auto max-w-[1050px] px-5 py-10 md:px-10">
        <div className="mb-9">
          <p className="mb-2 text-xs font-black tracking-[0.2em] text-[#E45B35]">
            AI WRITING / 01
          </p>

          <h1 className="text-4xl font-black tracking-[-0.06em] md:text-5xl">
            Words that work.
          </h1>

          <p className="mt-3 text-sm text-[#77766F]">
            Turn your ideas into clear and professional emails with AI.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1fr_0.9fr]">
          <section className="rounded-[1.7rem] border border-[#E5E2D9] bg-white p-6 md:p-8">
            <div className="mb-7">
              <h2 className="text-lg font-black">Email details</h2>
              <p className="mt-1 text-xs text-[#77766F]">
                Tell AI what you want to communicate.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-bold">
                  Recipient name
                </label>
                <input
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">
                  Email purpose *
                </label>
                <textarea
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Request a meeting with the project manager..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">
                  Important points
                </label>
                <textarea
                  value={keyPoints}
                  onChange={(e) => setKeyPoints(e.target.value)}
                  placeholder="Add details you want included in the email..."
                  rows={4}
                  className="w-full resize-none rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">
                  Email tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                >
                  <option value="Professional">Professional</option>
                  <option value="Friendly">Friendly</option>
                  <option value="Formal">Formal</option>
                  <option value="Persuasive">Persuasive</option>
                </select>
              </div>

              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-600">
                  {error}
                </p>
              )}

              <button
                onClick={generateEmail}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E45B35] px-5 py-4 text-sm font-black text-white transition hover:bg-[#C94B29] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Writing your email...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Generate email
                  </>
                )}
              </button>
            </div>
          </section>

          <section className="h-fit rounded-[1.7rem] border border-[#E5E2D9] bg-white p-6 md:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black">Your email</h2>
                <p className="mt-1 text-xs text-[#77766F]">
                  AI-generated email draft
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFE1D4] text-[#E45B35]">
                <Mail size={22} />
              </div>
            </div>

            {email ? (
              <div className="mt-7">
                <div className="rounded-2xl bg-[#F8F7F2] p-5">
                  <p className="whitespace-pre-wrap text-sm leading-7 text-[#45443F]">
                    {email}
                  </p>
                </div>

                <button
                  onClick={copyEmail}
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
                      Copy email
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
                  Your email will appear here
                </h3>
                <p className="mt-2 max-w-[220px] text-xs leading-5 text-[#99978E]">
                  Describe your email and let AI write the first draft.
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
      </div>
    </main>
  );
}
