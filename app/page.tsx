
"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  FileText,
  Mail,
  Wallet,
  HeartPulse,
  Brain,
  Network,
  ReceiptText,
  Check,
  Zap,
  MousePointer2,
  CircleCheck,
  Command,
  Menu,
  X,
  LockKeyhole,
  UnlockKeyhole,
} from "lucide-react";
import { useState } from "react";
import { UserButton, useUser } from "@clerk/nextjs";

const tools = [
  {
    number: "01",
    title: "Invoice Generator",
    description: "Create clean, professional invoices without the paperwork.",
    category: "BUSINESS",
    icon: ReceiptText,
    color: "#F5C95C",
    bg: "#FFF4D7",
    href: "/dashboard/invoice",
    free: false,
  },
  {
    number: "02",
    title: "Payment Reminder",
    description: "Write thoughtful payment reminders that get results.",
    category: "BUSINESS",
    icon: Wallet,
    color: "#F28B65",
    bg: "#FCE8DF",
    href: "/dashboard/reminder",
    free: false,
  },
  {
    number: "03",
    title: "Calorie Calculator",
    description: "Understand your daily calorie needs and stay on track.",
    category: "HEALTH",
    icon: HeartPulse,
    color: "#65A88A",
    bg: "#E3F1E8",
    href: "/dashboard/calories",
    free: true,
  },
  {
    number: "04",
    title: "AI Email Generator",
    description: "Turn your thoughts into emails worth sending.",
    category: "AI WRITING",
    icon: Mail,
    color: "#8A78CE",
    bg: "#EEE9FA",
    href: "/dashboard/email",
    free: false,
  },
  {
    number: "05",
    title: "Expense Tracker",
    description: "Keep your spending organised and your money visible.",
    category: "BUSINESS",
    icon: Wallet,
    color: "#E58C54",
    bg: "#FCEBDF",
    href: "/dashboard/expenses",
    free: false,
  },
  {
    number: "06",
    title: "Text Summarizer",
    description: "Make long information easier to understand.",
    category: "AI WRITING",
    icon: FileText,
    color: "#7394D8",
    bg: "#E7EDFA",
    href: "/dashboard/summarizer",
    free: true,
  },
  {
    number: "07",
    title: "Mind Map Generator",
    description: "Turn complicated ideas into structured mind maps.",
    category: "STUDENTS",
    icon: Network,
    color: "#6685DB",
    bg: "#E8EEFF",
    href: "/dashboard/mindmap",
    free: false,
  },
];

const features = [
  {
    number: "01",
    title: "Less busywork.",
    description:
      "Stop spending your energy on repetitive tasks. Let simple tools take care of them.",
    icon: Zap,
  },
  {
    number: "02",
    title: "More clarity.",
    description:
      "Bring scattered thoughts, numbers and information into one organised workspace.",
    icon: Brain,
  },
  {
    number: "03",
    title: "Made to be useful.",
    description:
      "No complicated workflows. Just practical tools that help you get things done.",
    icon: MousePointer2,
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isLoaded, isSignedIn } = useUser();

  const primaryHref = isSignedIn ? "/dashboard" : "/sign-up";

  const getToolHref = (href: string, free: boolean) => {
    if (free || isSignedIn) return href;
    return "/sign-in";
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F2] text-[#25261F] selection:bg-[#F5C95C]">
      {/* NAVBAR */}
      <nav className="relative z-50 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#25261F] text-[#F5D46D]">
            <Command size={19} strokeWidth={2.5} />
          </div>
          <span className="text-[21px] font-black tracking-[-1.2px]">
            Quickey<span className="text-[#E76B45]">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          <a href="#tools" className="text-[13px] font-semibold text-[#77766D] transition hover:text-[#25261F]">
            Explore tools
          </a>
          <a href="#about" className="text-[13px] font-semibold text-[#77766D] transition hover:text-[#25261F]">
            Why Quickey
          </a>
          <a href="#how-it-works" className="text-[13px] font-semibold text-[#77766D] transition hover:text-[#25261F]">
            How it works
          </a>
        </div>

        <div className="hidden items-center gap-4 md:flex">
          {isLoaded && isSignedIn ? (
            <>
              <Link href="/dashboard" className="rounded-full bg-[#25261F] px-5 py-3 text-[12px] font-bold text-white transition hover:bg-[#E76B45]">
                Dashboard
                <ArrowUpRight size={14} className="ml-1 inline" />
              </Link>
              <UserButton />
            </>
          ) : (
            <>
              <Link href="/sign-in" className="text-[13px] font-bold transition hover:text-[#E76B45]">
                Log in
              </Link>
              <Link href="/sign-up" className="group flex items-center gap-2 rounded-full bg-[#25261F] px-5 py-3 text-[12px] font-bold text-white transition hover:bg-[#E76B45]">
                Get started
                <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E2D9] md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="relative z-40 border-b border-[#E8E5DC] bg-[#F8F7F2] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5 text-sm font-semibold">
            <a href="#tools" onClick={() => setMenuOpen(false)}>Explore tools</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>Why Quickey</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>

            {isLoaded && isSignedIn ? (
              <div className="flex items-center justify-between rounded-xl border border-[#E8E5DC] bg-white p-3">
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="text-sm font-bold">
                  Open Dashboard <ArrowUpRight size={15} className="ml-1 inline" />
                </Link>
                <UserButton />
              </div>
            ) : (
              <>
                <Link href="/sign-in" onClick={() => setMenuOpen(false)}>Log in</Link>
                <Link href="/sign-up" onClick={() => setMenuOpen(false)} className="rounded-full bg-[#25261F] px-5 py-3 text-center text-white">
                  Get started <ArrowUpRight className="ml-1 inline" size={15} />
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      {/* HERO */}
      <section className="relative mx-auto max-w-[1440px] px-6 pb-24 pt-16 sm:px-10 sm:pt-24 lg:px-16 lg:pb-32 lg:pt-28">
        <div className="pointer-events-none absolute -right-32 top-8 h-[430px] w-[430px] rounded-full bg-[#F4D66D]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#E9B9A8]/20 blur-[100px]" />

        <div className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#E8E3D5] bg-white/70 px-3.5 py-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F5D46D]">
                <Sparkles size={11} />
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-[1.5px] text-[#65645B]">
                Your everyday productivity space
              </span>
            </div>

            <h1 className="max-w-[700px] text-[clamp(54px,7.7vw,106px)] font-black leading-[0.94] tracking-[-0.085em]">
              Make life
              <br />
              less
              <span className="relative ml-3 inline-block">
                complicated
                <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 320 17" fill="none">
                  <path d="M4 12C82 2 215 2 316 9" stroke="#E76B45" strokeWidth="7" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-[#E76B45]">.</span>
            </h1>

            <p className="mt-9 max-w-[460px] text-[15px] leading-7 text-[#77766D] sm:text-[16px]">
              A little help goes a long way. Discover practical AI tools that simplify your work, organise your thoughts and give you time back.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href={primaryHref} className="group flex items-center gap-3 rounded-full bg-[#25261F] px-7 py-4 text-[13px] font-bold text-white shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#E76B45]">
                {isSignedIn ? "Open Dashboard" : "Explore Quickey"}
                <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <a href="#tools" className="flex items-center gap-2 px-3 py-3 text-[13px] font-bold text-[#55554D] transition hover:text-[#E76B45]">
                See what&apos;s inside <ArrowDown size={15} />
              </a>
            </div>

            <div className="mt-14 flex items-center gap-4 border-t border-[#E8E5DC] pt-7">
              <div className="flex -space-x-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F8F7F2] bg-[#F4D66D] text-[11px] font-black">AI</div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F8F7F2] bg-[#E8C3B4] text-[11px] font-black">✦</div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F8F7F2] bg-[#D5DFF6] text-[11px] font-black">+</div>
              </div>
              <div>
                <p className="text-[12px] font-extrabold">One space. Many possibilities.</p>
                <p className="mt-0.5 text-[11px] text-[#89877D]">Tools for your everyday tasks.</p>
              </div>
            </div>
          </div>

          {/* HERO ARTWORK */}
          <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
            <div className="relative aspect-[1/1.03] overflow-hidden rounded-[34px] bg-[#EAE6D9] p-5 sm:p-7">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-[#F5D46D]" />
              <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#E9A98F]" />
              <div className="absolute left-[13%] top-[13%] h-20 w-20 rotate-12 rounded-[25px] bg-[#E76B45] shadow-xl" />
              <div className="absolute right-[15%] top-[32%] h-16 w-16 rounded-full border-[13px] border-[#6B82C5]" />
              <div className="absolute bottom-[15%] right-[13%] h-24 w-24 rotate-[-12deg] rounded-[28px] bg-[#F4D66D]" />

              <div className="absolute left-[18%] top-[30%] z-10 w-[68%] rounded-[20px] border border-white/70 bg-white/90 p-5 shadow-[0_20px_60px_rgba(48,44,35,0.12)] backdrop-blur-md sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#25261F] text-[#F5D46D]">
                      <Sparkles size={15} />
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold">Your workspace</p>
                      <p className="text-[9px] text-[#98968B]">A better way to get things done</p>
                    </div>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-[#6FAE83]" />
                </div>

                <div className="my-5 h-px bg-[#EEECE5]" />

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-extrabold text-[#55554D]">TODAY&apos;S TASKS</p>
                  <span className="rounded-full bg-[#F0F0E9] px-2 py-1 text-[8px] font-bold text-[#77766D]">03 tools</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { title: "Create an invoice", icon: ReceiptText, bg: "#FFF0CD", color: "#D99A2B" },
                    { title: "Write an email", icon: Mail, bg: "#EEE9FA", color: "#8A78CE" },
                    { title: "Organise your ideas", icon: Brain, bg: "#E3F1E8", color: "#65A88A" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-center gap-3 rounded-xl bg-[#F8F7F3] p-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: item.bg, color: item.color }}>
                        <item.icon size={15} />
                      </div>
                      <span className="text-[10px] font-bold">{item.title}</span>
                      <div className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#E3F1E8] text-[#65A88A]">
                        <Check size={11} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#25261F] px-3 py-3 text-white">
                  <Sparkles size={13} className="text-[#F5D46D]" />
                  <span className="text-[9px] font-semibold">Small tasks. Big difference.</span>
                  <ArrowUpRight size={13} className="ml-auto text-[#F5D46D]" />
                </div>
              </div>

              <div className="absolute bottom-[8%] left-[7%] z-20 flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-lg">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E3F1E8] text-[#65A88A]">
                  <CircleCheck size={13} />
                </div>
                <span className="text-[9px] font-extrabold">Task simplified</span>
              </div>

              <div className="absolute right-[5%] top-[12%] z-20 flex rotate-6 items-center gap-2 rounded-full bg-[#25261F] px-4 py-3 text-white shadow-lg">
                <Sparkles size={13} className="text-[#F5D46D]" />
                <span className="text-[10px] font-bold">Powered by AI</span>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-[#E8E5DC] bg-white px-5 py-4 shadow-xl sm:block">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-[#E76B45]" />
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#77766D]">Your new routine</span>
              </div>
              <p className="mt-2 text-[17px] font-black tracking-tight">Work smarter. ✦</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-[#E8E5DC] bg-[#F2F0E8] py-5">
        <div className="flex min-w-max animate-[marquee_30s_linear_infinite] items-center gap-9">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-9">
              {["SIMPLIFY YOUR WORK", "MAKE ROOM FOR IDEAS", "GET MORE DONE", "LESS BUSYWORK"].map((label) => (
                <span key={label} className="flex items-center gap-9 text-[10px] font-black tracking-[2px] text-[#77766D]">
                  {label}<span className="text-[#E76B45]">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* TOOLS */}
      <section id="tools" className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] font-black uppercase tracking-[2.5px] text-[#E76B45]">THE TOOLBOX</p>
            <h2 className="max-w-[650px] text-[clamp(42px,5.5vw,70px)] font-black leading-[0.98] tracking-[-0.07em]">
              Good tools.<br /><span className="text-[#A7A59B]">Better days.</span>
            </h2>
          </div>
          <div className="max-w-[340px]">
            <p className="text-[13px] leading-6 text-[#77766D]">
              From managing money to organising ideas, find the right tool for whatever is on your plate today.
            </p>

            {/* ACCESS LEGEND */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFE6D6] bg-[#EDF7F0] px-2.5 py-1.5 text-[9px] font-extrabold tracking-wide text-[#347A50]">
                <UnlockKeyhole size={11} /> FREE ACCESS
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5DE] bg-[#F3F2EE] px-2.5 py-1.5 text-[9px] font-extrabold tracking-wide text-[#77766D]">
                <LockKeyhole size={11} /> LOGIN REQUIRED
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.number}
              href={getToolHref(tool.href, tool.free)}
              className="group relative flex min-h-[245px] flex-col overflow-hidden rounded-[22px] border border-[#E8E5DC] bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[#D4CFC0] hover:shadow-[0_18px_45px_rgba(45,42,34,0.08)]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-[15px] transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" style={{ background: tool.bg, color: tool.color }}>
                  <tool.icon size={21} strokeWidth={1.8} />
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="text-[10px] font-bold tracking-widest text-[#B0AEA4]">{tool.number}</span>
                  {tool.free ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#CFE6D6] bg-[#EDF7F0] px-2.5 py-1 text-[9px] font-extrabold tracking-wide text-[#347A50]">
                      <UnlockKeyhole size={10} /> FREE ACCESS
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E7E5DE] bg-[#F3F2EE] px-2.5 py-1 text-[9px] font-extrabold tracking-wide text-[#77766D]">
                      <LockKeyhole size={10} /> LOGIN REQUIRED
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-auto pt-7">
                <p className="mb-2 text-[9px] font-black tracking-[1.7px]" style={{ color: tool.color }}>
                  {tool.category}
                </p>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[19px] font-extrabold tracking-[-0.7px]">{tool.title}</h3>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F3EC] transition group-hover:bg-[#25261F] group-hover:text-white">
                    <ArrowUpRight size={15} />
                  </div>
                </div>
                <p className="mt-2 max-w-[290px] text-[11px] leading-5 text-[#858379]">{tool.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link href={primaryHref} className="group flex items-center gap-3 rounded-full border border-[#DCD9CF] px-6 py-3.5 text-[12px] font-bold transition hover:border-[#25261F] hover:bg-[#25261F] hover:text-white">
            {isSignedIn ? "Open Dashboard" : "Explore all tools"}
            <ArrowUpRight size={15} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </section>

      {/* ABOUT / FEATURES */}
      <section id="about" className="bg-[#25261F] px-6 py-24 text-white sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <p className="mb-5 text-[10px] font-black uppercase tracking-[2.5px] text-[#F5D46D]">WHY Quickey</p>
              <h2 className="text-[clamp(43px,5.5vw,70px)] font-black leading-[0.98] tracking-[-0.07em]">
                Your time<br />deserves<br /><span className="text-[#F5D46D]">better things.</span>
              </h2>
              <p className="mt-7 max-w-[370px] text-[13px] leading-7 text-white/55">
                Productivity shouldn&apos;t feel like another job. Quickey brings everyday utilities and AI-powered assistance together in one simple place.
              </p>
              <Link href={primaryHref} className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#F5D46D] px-6 py-3.5 text-[12px] font-extrabold text-[#25261F] transition hover:bg-white">
                {isSignedIn ? "Open Dashboard" : "Find your flow"}<ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="space-y-0">
              {features.map((feature) => (
                <div key={feature.number} className="group flex gap-6 border-t border-white/15 py-8">
                  <span className="pt-1 text-[11px] font-bold text-[#F5D46D]">{feature.number}</span>
                  <div className="flex-1">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-[24px] font-extrabold tracking-[-1px] sm:text-[29px]">{feature.title}</h3>
                      <feature.icon size={21} className="text-[#F5D46D] transition group-hover:rotate-12" />
                    </div>
                    <p className="max-w-[380px] text-[12px] leading-6 text-white/50">{feature.description}</p>
                  </div>
                </div>
              ))}
              <div className="border-t border-white/15" />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto mb-16 max-w-[600px] text-center">
          <p className="mb-4 text-[10px] font-black uppercase tracking-[2.5px] text-[#E76B45]">SIMPLE BY DESIGN</p>
          <h2 className="text-[clamp(40px,5vw,62px)] font-black leading-[1] tracking-[-0.07em]">
            Three steps.<br /><span className="text-[#A7A59B]">That&apos;s it.</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            { number: "01", title: "Pick a tool", text: "Choose the utility that matches what you need to do.", symbol: "↗", bg: "#F5E7C2" },
            { number: "02", title: "Add your details", text: "Enter the information. Keep it simple and straightforward.", symbol: "✳", bg: "#E7E3F4" },
            { number: "03", title: "Get it done", text: "Generate, organise or calculate. Your work is ready.", symbol: "✓", bg: "#DCECE1" },
          ].map((step) => (
            <div key={step.number} className="rounded-[22px] border border-[#E8E5DC] bg-white p-7">
              <div className="mb-12 flex items-start justify-between">
                <span className="text-[11px] font-black tracking-widest text-[#A7A59B]">{step.number}</span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-[22px] font-black" style={{ background: step.bg }}>{step.symbol}</div>
              </div>
              <h3 className="text-[22px] font-black tracking-[-0.8px]">{step.title}</h3>
              <p className="mt-3 max-w-[260px] text-[12px] leading-6 text-[#858379]">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="relative mx-auto max-w-[1312px] overflow-hidden rounded-[30px] bg-[#F3D46F] px-7 py-16 sm:px-14 lg:px-20 lg:py-20">
          <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-[#E7BD4D]/50" />
          <div className="absolute -bottom-24 right-[25%] h-52 w-52 rounded-full bg-[#F8E5A6]/60" />
          <div className="relative z-10 max-w-[650px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/40 px-3 py-2 text-[9px] font-black uppercase tracking-widest">
              <Sparkles size={12} /> A simpler day starts here
            </div>
            <h2 className="text-[clamp(43px,6vw,76px)] font-black leading-[0.96] tracking-[-0.075em]">
              Ready to make<br />things easier?
            </h2>
            <p className="mt-6 max-w-[400px] text-[13px] leading-6 text-[#5F512C]">
              Get started with Solveora and give your everyday tasks a little less of your time.
            </p>
            <Link href={primaryHref} className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#25261F] px-7 py-4 text-[12px] font-bold text-white transition hover:bg-[#E76B45]">
              {isSignedIn ? "Go to Dashboard" : "Create your account"}
              <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
          <div className="absolute bottom-8 right-10 hidden rotate-[-8deg] rounded-2xl border border-black/10 bg-white/70 p-5 shadow-xl backdrop-blur-sm lg:block">
            <Sparkles size={28} className="text-[#E76B45]" />
            <p className="mt-3 text-[13px] font-black">You&apos;ve got this.</p>
            <p className="mt-1 text-[9px] text-[#77766D]">One thing at a time.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E8E5DC] px-6 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1312px] flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25261F] text-[#F5D46D]">
                <Command size={16} />
              </div>
              <span className="text-[19px] font-black tracking-[-1px]">Quickey<span className="text-[#E76B45]">.</span></span>
            </Link>
            <p className="mt-3 text-[11px] text-[#89877D]">Make room for better things.</p>
          </div>

          <div className="flex flex-wrap gap-6 text-[11px] font-bold text-[#77766D]">
            <a href="#tools" className="transition hover:text-[#E76B45]">Tools</a>
            <a href="#about" className="transition hover:text-[#E76B45]">About</a>
            <a href="#how-it-works" className="transition hover:text-[#E76B45]">How it works</a>
            {isLoaded && isSignedIn ? (
              <Link href="/dashboard" className="transition hover:text-[#E76B45]">Dashboard</Link>
            ) : (
              <Link href="/sign-in" className="transition hover:text-[#E76B45]">Login</Link>
            )}
          </div>

          <p className="text-[10px] text-[#98968B]">© {new Date().getFullYear()} Quickey AI. Made to simplify.</p>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        html { scroll-behavior: smooth; }
      `}</style>
    </main>
  );
}
