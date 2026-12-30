
"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Command,
  FileText,
  HeartPulse,
  LayoutDashboard,
  Mail,
  Search,
  Settings,
  Sparkles,
  WandSparkles,
  MoveUpRight,
  Wallet,
  FileSearch,
  GraduationCap,
  Network,
  X,
  CornerDownLeft,
} from "lucide-react";

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard, filter: "ALL" },
  { name: "All tools", href: "#all-tools", icon: Command, filter: "ALL" },
  { name: "Business", href: "#business", icon: BriefcaseBusiness, filter: "BUSINESS" },
  { name: "Health", href: "#health", icon: HeartPulse, filter: "HEALTH" },
  { name: "AI Writing", href: "#ai-writing", icon: WandSparkles, filter: "AI WRITING" },
  { name: "Students", href: "#students", icon: GraduationCap, filter: "STUDENTS" },
];

const tools = [
  {
    number: "01",
    name: "Invoice Generator",
    description: "Professional invoices, without the paperwork.",
    category: "BUSINESS",
    href: "/dashboard/invoice",
    icon: FileText,
    accent: "#315BE8",
    bg: "#E8EEFF",
    id: "business",
    label: "Popular",
  },
  {
    number: "02",
    name: "Payment Reminder",
    description: "A polite nudge for payments that are due.",
    category: "BUSINESS",
    href: "/dashboard/reminder",
    icon: Mail,
    accent: "#D95A38",
    bg: "#FCE9E1",
    id: "business",
    label: "AI powered",
  },
  {
    number: "03",
    name: "Calorie Calculator",
    description: "Understand your daily energy requirements.",
    category: "HEALTH",
    href: "/dashboard/calories",
    icon: HeartPulse,
    accent: "#39845B",
    bg: "#E4F1E6",
    id: "health",
    label: "Wellness",
  },
  {
    number: "04",
    name: "Email Generator",
    description: "Turn rough thoughts into clear emails.",
    category: "AI WRITING",
    href: "/dashboard/email",
    icon: WandSparkles,
    accent: "#8B5BC4",
    bg: "#F0E8FA",
    id: "ai-writing",
    label: "AI powered",
  },
  {
    number: "05",
    name: "Expense Tracker",
    description: "Track spending and understand your expenses.",
    category: "BUSINESS",
    href: "/dashboard/expenses",
    icon: Wallet,
    accent: "#39845B",
    bg: "#E4F1E6",
    id: "business",
    label: "Productivity",
  },
  {
    number: "06",
    name: "AI Text Summarizer",
    description: "Turn lengthy content into clear, useful insights.",
    category: "AI WRITING",
    href: "/dashboard/summarizer",
    icon: FileSearch,
    accent: "#925BC4",
    bg: "#F0E8FA",
    id: "ai-writing",
    label: "AI powered",
  },
  {
    number: "07",
    name: "Mind Map Generator",
    description: "Turn complex topics into clear visual mind maps with AI.",
    category: "STUDENTS",
    href: "/dashboard/mindmap",
    icon: Network,
    accent: "#315BE8",
    bg: "#E8EEFF",
    id: "students",
    label: "AI powered",
  },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [showResults, setShowResults] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchResults = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    if (!query) return [];

    return tools
      .map((tool) => {
        const name = tool.name.toLowerCase();
        const category = tool.category.toLowerCase();
        const description = tool.description.toLowerCase();
        const label = tool.label.toLowerCase();

        let score = 0;

        if (name === query) score = 100;
        else if (name.startsWith(query)) score = 80;
        else if (name.includes(query)) score = 60;
        else if (category.includes(query)) score = 40;
        else if (description.includes(query)) score = 20;
        else if (label.includes(query)) score = 10;

        return { ...tool, score };
      })
      .filter((tool) => tool.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [searchQuery]);

  const filteredTools = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return tools.filter((tool) => {
      const matchesCategory =
        activeFilter === "ALL" || tool.category === activeFilter;

      const matchesSearch =
        !query ||
        `${tool.name} ${tool.description} ${tool.category} ${tool.label}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeFilter]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowResults(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const clearSearch = () => {
    setSearchQuery("");
    setShowResults(false);
    setSelectedIndex(0);
    inputRef.current?.focus();
  };

  const handleNavigation = (filter: string) => {
    setActiveFilter(filter);
    setSearchQuery("");
    setShowResults(false);

    if (filter !== "ALL") {
      document.getElementById("all-tools")?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Escape") {
      setShowResults(false);
      inputRef.current?.blur();
      return;
    }

    if (event.key === "ArrowDown" && searchResults.length > 0) {
      event.preventDefault();
      setShowResults(true);
      setSelectedIndex((previous) =>
        previous >= searchResults.length - 1 ? 0 : previous + 1
      );
    }

    if (event.key === "ArrowUp" && searchResults.length > 0) {
      event.preventDefault();
      setSelectedIndex((previous) =>
        previous <= 0 ? searchResults.length - 1 : previous - 1
      );
    }

    if (event.key === "Enter" && searchResults.length > 0) {
      event.preventDefault();
      window.location.href = searchResults[selectedIndex].href;
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F6F0] text-[#24241F]">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-[225px] shrink-0 flex-col bg-[#23251F] px-5 py-6 text-white md:flex">
          <Link href="/" className="mb-14 flex items-center gap-2.5 px-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4D66D] text-[#24241F]">
              <Command size={19} strokeWidth={2.7} />
            </div>
            <span className="text-[21px] font-black tracking-[-1.4px]">
              Quickey<span className="text-[#F4D66D]">.</span>
            </span>
          </Link>

          <div className="mb-3 px-3 text-[9px] font-bold tracking-[0.2em] text-white/35">
            YOUR SPACE
          </div>

          <nav className="space-y-1">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              const active =
                activeFilter === item.filter &&
                (item.name === "Overview"
                  ? activeFilter === "ALL"
                  : item.name === "All tools"
                    ? false
                    : true);

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavigation(item.filter)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-semibold transition ${
                    active
                      ? "bg-[#F4D66D] text-[#24241F]"
                      : "text-white/60 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={16} />
                  {item.name}
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#24241F]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto">
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
              <div className="flex items-center gap-2 text-[#F4D66D]">
                <Sparkles size={15} />
                <span className="text-[10px] font-bold tracking-wider">
                  A LITTLE REMINDER
                </span>
              </div>
              <p className="mt-3 text-[13px] font-semibold leading-5">
                Progress over perfection.
              </p>
              <p className="mt-1 text-[10px] leading-4 text-white/45">
                Small steps still move you forward.
              </p>
            </div>

            <Link
              href="/dashboard/settings"
              className="mt-5 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] font-semibold text-white/55 transition hover:bg-white/10 hover:text-white"
            >
              <Settings size={16} />
              Settings
              <MoveUpRight size={12} className="ml-auto" />
            </Link>
          </div>
        </aside>

        {/* MAIN */}
        <section className="min-w-0 flex-1">

          {/* TOPBAR */}
          <header className="relative z-30 flex min-h-[65px] items-center justify-between gap-3 border-b border-[#E5E2D9] bg-[#F7F6F0] px-5 md:px-9">
            <div className="flex items-center gap-2 text-[11px] text-[#89877D]">
              <span>Workspace</span>
              <span>/</span>
              <span className="font-bold text-[#24241F]">
                {activeFilter === "ALL"
                  ? "Overview"
                  : activeFilter === "AI WRITING"
                    ? "AI Writing"
                    : activeFilter.charAt(0) +
                      activeFilter.slice(1).toLowerCase()}
              </span>
            </div>

            <div className="flex items-center gap-3">

              {/* FUNCTIONAL SEARCH */}
              <div ref={searchRef} className="relative">
                <div
                  className={`flex w-[190px] items-center gap-2 rounded-full border bg-white px-3.5 py-2.5 transition-all sm:w-[230px] ${
                    showResults
                      ? "border-[#315BE8] ring-2 ring-[#315BE8]/10"
                      : "border-[#DFDDD3] hover:border-[#C9C6BA]"
                  }`}
                >
                  <Search
                    size={14}
                    className="shrink-0 text-[#89877D]"
                  />

                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(event) => {
                      setSearchQuery(event.target.value);
                      setShowResults(true);
                      setSelectedIndex(0);
                    }}
                    onFocus={() => setShowResults(true)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="Search any tool..."
                    autoComplete="off"
                    className="w-full bg-transparent text-[11px] font-semibold outline-none placeholder:text-[#89877D]"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear search"
                      className="shrink-0 text-[#89877D] hover:text-[#24241F]"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* SEARCH RESULTS DROPDOWN */}
                {showResults && searchQuery.trim() && (
                  <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[310px] overflow-hidden rounded-2xl border border-[#E5E2D9] bg-[#FDFCF8] shadow-[0_15px_45px_rgba(30,30,20,0.15)]">

                    <div className="flex items-center justify-between border-b border-[#EAE7DE] px-4 py-3">
                      <span className="text-[9px] font-black tracking-[0.15em] text-[#89877D]">
                        SEARCH RESULTS
                      </span>
                      <span className="text-[9px] font-bold text-[#315BE8]">
                        {searchResults.length} FOUND
                      </span>
                    </div>

                    {searchResults.length > 0 ? (
                      <div className="max-h-[320px] overflow-y-auto p-2">
                        {searchResults.map((tool, index) => {
                          const Icon = tool.icon;

                          return (
                            <Link
                              key={tool.name}
                              href={tool.href}
                              onClick={() => setShowResults(false)}
                              className={`flex items-center gap-3 rounded-xl p-3 transition ${
                                selectedIndex === index
                                  ? "bg-[#F0EEE6]"
                                  : "hover:bg-[#F0EEE6]"
                              }`}
                            >
                              <div
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                                style={{
                                  backgroundColor: tool.bg,
                                  color: tool.accent,
                                }}
                              >
                                <Icon size={17} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[11px] font-bold text-[#24241F]">
                                  {tool.name}
                                </p>
                                <p className="mt-1 text-[9px] text-[#89877D]">
                                  {tool.category}
                                </p>
                              </div>

                              <ArrowUpRight
                                size={14}
                                className="shrink-0 text-[#89877D]"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="px-4 py-9 text-center">
                        <Search
                          size={22}
                          className="mx-auto text-[#A09E94]"
                        />
                        <p className="mt-3 text-xs font-bold text-[#24241F]">
                          No tools found
                        </p>
                        <p className="mt-1 text-[10px] text-[#89877D]">
                          Try searching another keyword.
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-[#EAE7DE] px-4 py-2.5">
                      <span className="flex items-center gap-1 text-[9px] text-[#89877D]">
                        <CornerDownLeft size={11} />
                        Enter to open first result
                      </span>
                      <span className="text-[9px] text-[#89877D]">
                        ESC to close
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-l border-[#E5E2D9] pl-3">
                <UserButton />
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1160px] px-5 py-8 md:px-9 md:py-10">

            {/* INTRO */}
            <section className="relative overflow-hidden rounded-[22px] bg-[#EAE8DE]">
              <div className="relative z-10 grid min-h-[270px] items-center gap-6 px-6 py-8 sm:px-9 md:grid-cols-[1.2fr_0.8fr] md:px-11">
                <div>
                  <div className="mb-5 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#E45B35]" />
                    <span className="text-[9px] font-black tracking-[0.2em] text-[#77766C]">
                      YOUR EVERYDAY WORKSPACE
                    </span>
                  </div>

                  <h1 className="max-w-[470px] text-[38px] font-black leading-[0.98] tracking-[-2.5px] sm:text-[48px]">
                    Make room for
                    <br />
                    <span className="text-[#315BE8]">better things.</span>
                  </h1>

                  <p className="mt-4 max-w-[350px] text-[12px] leading-6 text-[#77766C]">
                    Less time on repetitive tasks. More time for the things
                    that actually matter.
                  </p>

                  <button
                    type="button"
                    onClick={() => handleNavigation("ALL")}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#24251F] px-5 py-3 text-[11px] font-bold text-white transition hover:bg-[#315BE8]"
                  >
                    Explore your toolbox
                    <ArrowUpRight size={15} />
                  </button>
                </div>

                {/* ABSTRACT ART */}
                <div className="relative hidden h-[220px] items-center justify-center md:flex">
                  <div className="absolute right-10 top-2 h-[175px] w-[175px] rotate-12 rounded-[42px] bg-[#315BE8]" />
                  <div className="absolute right-[105px] top-[45px] h-[110px] w-[110px] -rotate-12 rounded-full border-[15px] border-[#F4D66D]" />
                  <div className="absolute right-[18px] top-[105px] flex h-[75px] w-[75px] rotate-[-12deg] items-center justify-center rounded-2xl border-[3px] border-[#24251F] bg-[#E45B35] text-white shadow-[5px_5px_0_#24251F]">
                    <Sparkles size={30} />
                  </div>
                  <div className="absolute right-[160px] top-[15px] rounded-full border border-[#24251F]/20 bg-[#F7F6F0] px-3 py-2 text-[9px] font-black tracking-wider">
                    THINK LESS.
                  </div>
                  <div className="absolute bottom-1 right-[75px] rotate-[-5deg] rounded-full bg-[#F4D66D] px-4 py-2 text-[9px] font-black tracking-wider text-[#24241F]">
                    DO MORE.
                  </div>
                </div>
              </div>
            </section>

            {/* QUICK INFO */}
            <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="border-l-2 border-[#315BE8] py-1 pl-4">
                <p className="text-[10px] font-semibold text-[#929087]">
                  AVAILABLE TOOLS
                </p>
                <p className="mt-1 text-[23px] font-black tracking-tight">
                  07
                </p>
              </div>
              <div className="border-l-2 border-[#E45B35] py-1 pl-4">
                <p className="text-[10px] font-semibold text-[#929087]">
                  AI ASSISTED
                </p>
                <p className="mt-1 text-[23px] font-black tracking-tight">
                  04
                </p>
              </div>
              <div className="col-span-2 border-l-2 border-[#6A9B82] py-1 pl-4 sm:col-span-1">
                <p className="text-[10px] font-semibold text-[#929087]">
                  YOUR MODE
                </p>
                <p className="mt-1 text-[23px] font-black tracking-tight">
                  Get things done<span className="text-[#E45B35]">.</span>
                </p>
              </div>
            </section>

            {/* TOOLBOX */}
            <section id="all-tools" className="mt-12 scroll-mt-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="mb-2 text-[9px] font-black tracking-[0.2em] text-[#315BE8]">
                    THE TOOLBOX
                  </p>
                  <h2 className="text-[28px] font-black tracking-[-1.5px] sm:text-[34px]">
                    What are we working on?
                  </h2>
                  <p className="mt-1 text-[11px] text-[#89877D]">
                    Pick a tool. Get straight to it.
                  </p>
                </div>
                <span className="pb-1 text-[10px] font-bold text-[#89877D]">
                  {filteredTools.length.toString().padStart(2, "0")} TOOLS{" "}
                  <span className="text-[#E45B35]">/</span> 01 SPACE
                </span>
              </div>

              {/* FILTER CHIPS */}
              <div className="mb-5 flex flex-wrap gap-2">
                {["ALL", "BUSINESS", "HEALTH", "AI WRITING", "STUDENTS"].map(
                  (filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`rounded-full border px-3 py-2 text-[9px] font-bold tracking-wide transition ${
                        activeFilter === filter
                          ? "border-[#24251F] bg-[#24251F] text-white"
                          : "border-[#DFDDD3] bg-transparent text-[#77766C] hover:border-[#315BE8] hover:text-[#315BE8]"
                      }`}
                    >
                      {filter === "ALL" ? "All tools" : filter}
                    </button>
                  )
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {filteredTools.map((tool) => {
                  const Icon = tool.icon;

                  return (
                    <Link
                      key={tool.name}
                      href={tool.href}
                      className="group relative flex min-h-[155px] flex-col justify-between overflow-hidden rounded-[17px] border border-[#E5E2D9] bg-[#FDFCF8] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#C9C6BA] hover:shadow-[0_8px_25px_rgba(40,40,30,0.06)]"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: tool.bg,
                              color: tool.accent,
                            }}
                          >
                            <Icon size={19} />
                          </div>
                          <div>
                            <p className="text-[9px] font-black tracking-[0.13em] text-[#99978E]">
                              {tool.category}
                            </p>
                            <span className="mt-0.5 block text-[9px] font-semibold text-[#B0AEA4]">
                              {tool.label}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-[#B5B2A8]">
                          {tool.number}
                        </span>
                      </div>

                      <div className="mt-5 flex items-end justify-between gap-3">
                        <div>
                          <h3 className="text-[16px] font-extrabold tracking-[-0.4px]">
                            {tool.name}
                          </h3>
                          <p className="mt-1 text-[10px] leading-5 text-[#89877D]">
                            {tool.description}
                          </p>
                        </div>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E2D9] transition group-hover:border-transparent group-hover:bg-[#315BE8] group-hover:text-white">
                          <MoveUpRight
                            size={15}
                            className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </div>
                    </Link>
                  );
                })}

                {filteredTools.length === 0 && (
                  <div className="col-span-full rounded-xl border border-dashed border-[#DCD7CC] bg-[#FDFCF8] px-5 py-12 text-center">
                    <Search size={24} className="mx-auto text-[#A09E94]" />
                    <h3 className="mt-3 text-sm font-bold">
                      No tools found
                    </h3>
                    <p className="mt-1 text-xs text-[#89877D]">
                      Try another tool name or category.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setActiveFilter("ALL");
                      }}
                      className="mt-4 text-xs font-bold text-[#315BE8]"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* BOTTOM STRIP */}
            <section className="mt-9 flex flex-col justify-between gap-4 border-t border-[#E5E2D9] pt-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4D66D]">
                  <Sparkles size={17} />
                </div>
                <div>
                  <p className="text-[11px] font-bold">
                    Something new is on its way.
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#929087]">
                    We are adding more useful tools to your workspace.
                  </p>
                </div>
              </div>
              <p className="text-[10px] font-semibold text-[#929087]">
                MADE TO MAKE EVERYDAY EASIER.
              </p>
            </section>

            <footer className="mt-8 flex items-center justify-between border-t border-[#E5E2D9] pt-4 text-[9px] text-[#A09E94]">
              <span>© 2026 Quickey AI</span>
              <span>Simple tools. Better days.</span>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
