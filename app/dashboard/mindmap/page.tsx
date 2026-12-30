
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Network,
  Loader2,
  ChevronDown,
  ChevronRight,
  Copy,
  Check,
  RotateCcw,
  Lightbulb,
  GitBranch,
} from "lucide-react";

type Branch = {
  title: string;
  description: string;
  subtopics: string[];
};

type MindMap = {
  centralTopic: string;
  branches: Branch[];
};

const branchColors = [
  {
    bg: "#E9EFFF",
    text: "#315BE8",
    border: "#C9D7FF",
    dot: "#315BE8",
  },
  {
    bg: "#FCECE5",
    text: "#D65B35",
    border: "#F5D0C1",
    dot: "#D65B35",
  },
  {
    bg: "#F0EAF8",
    text: "#8055B5",
    border: "#DFD1F0",
    dot: "#8055B5",
  },
  {
    bg: "#E8F3EC",
    text: "#43845B",
    border: "#CBE4D3",
    dot: "#43845B",
  },
  {
    bg: "#FFF4D9",
    text: "#B08024",
    border: "#F3E1B3",
    dot: "#B08024",
  },
  {
    bg: "#E6F2F4",
    text: "#43818B",
    border: "#C9E3E6",
    dot: "#43818B",
  },
];

export default function MindMapPage() {
  const [topic, setTopic] = useState("");
  const [detailLevel, setDetailLevel] = useState("Medium");
  const [mindMap, setMindMap] = useState<MindMap | null>(null);
  const [expanded, setExpanded] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generateMindMap = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic first.");
      return;
    }

    setLoading(true);
    setError("");
    setMindMap(null);
    setExpanded([]);

    try {
      const response = await fetch("/api/mindmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          detailLevel,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate mind map.");
      }

      const result = data.mindMap;

      if (
        !result ||
        typeof result.centralTopic !== "string" ||
        !Array.isArray(result.branches)
      ) {
        throw new Error("Invalid mind map received from server.");
      }

      setMindMap(result);
      setExpanded(result.branches.map((_: Branch, index: number) => index));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleBranch = (index: number) => {
    setExpanded((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  const handleCopy = async () => {
    if (!mindMap) return;

    const text = [
      `MIND MAP: ${mindMap.centralTopic}`,
      "",
      ...mindMap.branches.flatMap((branch) => [
        `• ${branch.title}`,
        `  ${branch.description}`,
        ...branch.subtopics.map((item) => `  - ${item}`),
        "",
      ]),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy mind map.");
    }
  };

  const reset = () => {
    setTopic("");
    setMindMap(null);
    setExpanded([]);
    setError("");
    setCopied(false);
  };

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-4 py-6 text-[#292A26] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#77776F] transition hover:text-[#292A26]"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E9EFFF] px-3 py-1.5 text-xs font-semibold text-[#315BE8]">
              <Sparkles size={13} />
              AI LEARNING TOOL
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Mind Map Generator
              <span className="text-[#315BE8]">.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#77776F]">
              Turn complex topics into structured visual ideas.
              Explore concepts, understand connections and learn faster.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#77776F]">
            <Network size={17} className="text-[#315BE8]" />
            AI-powered idea mapping
          </div>
        </div>

        <section className="mb-6 rounded-2xl border border-[#E8E4DC] bg-white p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-bold">What do you want to explore?</h2>
            <p className="mt-1 text-xs text-[#77776F]">
              Enter a subject, concept, chapter or any learning topic.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_190px_auto] md:items-end">
            <div>
              <label className="mb-2 block text-xs font-semibold text-[#55564F]">
                Enter your topic
              </label>

              <input
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setError("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !loading) {
                    generateMindMap();
                  }
                }}
                placeholder="e.g. Machine Learning, Digital Marketing..."
                maxLength={500}
                className="h-11 w-full rounded-xl border border-[#E8E4DC] bg-[#FCFBF8] px-4 text-sm outline-none transition placeholder:text-[#AAA99F] focus:border-[#315BE8] focus:ring-2 focus:ring-[#315BE8]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[#55564F]">
                Detail level
              </label>

              <select
                value={detailLevel}
                onChange={(e) => setDetailLevel(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E8E4DC] bg-[#FCFBF8] px-3 text-sm outline-none focus:border-[#315BE8]"
              >
                <option value="Simple">Simple</option>
                <option value="Medium">Medium</option>
                <option value="Detailed">Detailed</option>
              </select>
            </div>

            <button
              onClick={generateMindMap}
              disabled={loading || !topic.trim()}
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#315BE8] px-5 text-sm font-semibold text-white transition hover:bg-[#264BCB] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Generate map
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
              {error}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {["Artificial Intelligence", "Web Development", "Data Science", "Digital Marketing"].map(
              (suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    setTopic(suggestion);
                    setError("");
                  }}
                  className="rounded-full border border-[#E8E4DC] px-3 py-1.5 text-[11px] font-medium text-[#77776F] transition hover:border-[#315BE8] hover:bg-[#E9EFFF] hover:text-[#315BE8]"
                >
                  {suggestion}
                </button>
              )
            )}
          </div>
        </section>

        {!mindMap && !loading && (
          <section className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#DCD7CC] bg-[#F3F1EA] px-6 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9EFFF] text-[#315BE8]">
              <Network size={28} />
            </div>

            <h2 className="text-lg font-bold">
              Your ideas start here
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#77776F]">
              Enter any topic and let AI organize it into a central
              concept, main branches and connected subtopics.
            </p>
          </section>
        )}

        {loading && (
          <section className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-[#E8E4DC] bg-white px-6 text-center">
            <Loader2 size={34} className="animate-spin text-[#315BE8]" />
            <h2 className="mt-5 text-lg font-bold">
              Building your mind map...
            </h2>
            <p className="mt-2 text-sm text-[#77776F]">
              Organizing concepts and connecting related ideas.
            </p>
          </section>
        )}

        {mindMap && (
          <section className="rounded-2xl border border-[#E8E4DC] bg-white p-5 sm:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <GitBranch size={17} className="text-[#315BE8]" />
                  <h2 className="text-base font-bold">Your mind map</h2>
                </div>

                <p className="mt-1 text-xs text-[#77776F]">
                  {mindMap.branches.length} main branches ·{" "}
                  {mindMap.branches.reduce(
                    (total, branch) => total + branch.subtopics.length,
                    0
                  )}{" "}
                  connected concepts
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8E4DC] px-3 py-2 text-xs font-semibold text-[#55564F] hover:bg-[#F8F7F2]"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>

                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8E4DC] px-3 py-2 text-xs font-semibold text-[#55564F] hover:bg-[#F8F7F2]"
                >
                  <RotateCcw size={14} />
                  Reset
                </button>
              </div>
            </div>

            <div className="mb-6 flex flex-col items-center">
              <div className="relative z-10 max-w-full rounded-2xl border-2 border-[#315BE8] bg-[#E9EFFF] px-8 py-5 text-center shadow-sm">
                <span className="mb-1 block text-[10px] font-bold tracking-[0.16em] text-[#315BE8]">
                  CENTRAL TOPIC
                </span>
                <h3 className="break-words text-lg font-bold text-[#2447B7]">
                  {mindMap.centralTopic}
                </h3>
              </div>

              <div className="h-7 w-px bg-[#D6D5CE]" />

              <div className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {mindMap.branches.map((branch, index) => {
                  const color = branchColors[index % branchColors.length];
                  const isExpanded = expanded.includes(index);

                  return (
                    <div
                      key={`${branch.title}-${index}`}
                      className="overflow-hidden rounded-xl border transition hover:shadow-sm"
                      style={{ borderColor: color.border }}
                    >
                      <button
                        onClick={() => toggleBranch(index)}
                        className="flex w-full items-center justify-between gap-3 p-4 text-left"
                        style={{ backgroundColor: color.bg }}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold"
                            style={{ color: color.text }}
                          >
                            {index + 1}
                          </span>

                          <span className="min-w-0">
                            <span
                              className="block break-words text-sm font-bold"
                              style={{ color: color.text }}
                            >
                              {branch.title}
                            </span>
                            <span className="mt-1 block text-[10px] text-[#77776F]">
                              {branch.subtopics.length} subtopics
                            </span>
                          </span>
                        </div>

                        {isExpanded ? (
                          <ChevronDown
                            size={17}
                            style={{ color: color.text }}
                          />
                        ) : (
                          <ChevronRight
                            size={17}
                            style={{ color: color.text }}
                          />
                        )}
                      </button>

                      <div className="px-4 py-3">
                        <p className="mb-3 text-xs leading-5 text-[#77776F]">
                          {branch.description}
                        </p>

                        {isExpanded && (
                          <div className="space-y-2 border-t border-[#E8E4DC] pt-3">
                            {branch.subtopics.map((subtopic, subIndex) => (
                              <div
                                key={`${subtopic}-${subIndex}`}
                                className="flex items-start gap-2 text-xs leading-5 text-[#55564F]"
                              >
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: color.dot }}
                                />
                                {subtopic}
                              </div>
                            ))}
                          </div>
                        )}

                        {!isExpanded && (
                          <button
                            onClick={() => toggleBranch(index)}
                            className="text-[11px] font-semibold"
                            style={{ color: color.text }}
                          >
                            Explore subtopics →
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl bg-[#F3F1EA] p-4">
              <div className="flex items-start gap-3">
                <Lightbulb
                  size={17}
                  className="mt-0.5 shrink-0 text-[#D97736]"
                />
                <div>
                  <p className="text-xs font-bold text-[#44453E]">
                    Learning tip
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#77776F]">
                    Explore each branch one by one. Start with the main
                    concepts, then understand how individual subtopics
                    connect to the central idea.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
