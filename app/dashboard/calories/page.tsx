
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Activity,
  Flame,
  Scale,
  Sparkles,
} from "lucide-react";

export default function CaloriesPage() {
  const [age, setAge] = useState("22");
  const [gender, setGender] = useState("Male");
  const [weight, setWeight] = useState("60");
  const [height, setHeight] = useState("170");
  const [activity, setActivity] = useState("1.375");
  const [goal, setGoal] = useState("Maintain weight");
  const [result, setResult] = useState<{
    maintenance: number;
    target: number;
    bmi: number;
  } | null>(null);
  const [error, setError] = useState("");

  const calculateCalories = () => {
    setError("");

    const a = Number(age);
    const w = Number(weight);
    const h = Number(height);

    if (
      !a || !w || !h ||
      a <= 0 || w <= 0 || h <= 0 ||
      a > 120 || w > 500 || h > 300
    ) {
      setError("Please enter valid age, weight and height.");
      setResult(null);
      return;
    }

    // Mifflin-St Jeor formula
    const bmr =
      gender === "Male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const maintenance = Math.round(bmr * Number(activity));

    let target = maintenance;

    if (goal === "Lose weight") {
      target = maintenance - 400;
    } else if (goal === "Gain weight") {
      target = maintenance + 300;
    }

    const bmi = w / ((h / 100) ** 2);

    setResult({
      maintenance,
      target: Math.max(1200, target),
      bmi: Number(bmi.toFixed(1)),
    });
  };

  return (
    <main className="min-h-screen bg-[#F8F7F2] text-[#20201E]">
      <header className="flex h-[76px] items-center justify-between border-b border-[#E5E2D9] px-5 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-bold text-[#77766F] hover:text-[#315BE8]"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="flex items-center gap-2 font-black">
          <Activity size={19} className="text-[#E45B35]" />
          Calorie Calculator
        </div>
      </header>

      <div className="mx-auto max-w-[1050px] px-5 py-10 md:px-10">
        <div className="mb-9">
          <p className="mb-2 text-xs font-black tracking-[0.2em] text-[#E45B35]">
            HEALTH TOOL / 01
          </p>

          <h1 className="text-4xl font-black tracking-[-0.06em] md:text-5xl">
            Know your numbers.
          </h1>

          <p className="mt-3 text-sm text-[#77766F]">
            Calculate your daily calorie needs and understand your body metrics.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1fr_0.9fr]">
          <section className="rounded-[1.7rem] border border-[#E5E2D9] bg-white p-6 md:p-8">
            <div className="mb-7">
              <h2 className="text-lg font-black">Your information</h2>
              <p className="mt-1 text-xs text-[#77766F]">
                Enter your details to calculate your daily calories.
              </p>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-xs font-bold">
                    Age (years)
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold">
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                  >
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-xs font-bold">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">
                  Activity level
                </label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                >
                  <option value="1.2">Sedentary - Little or no exercise</option>
                  <option value="1.375">Light - Exercise 1-3 days/week</option>
                  <option value="1.55">Moderate - Exercise 3-5 days/week</option>
                  <option value="1.725">Active - Exercise 6-7 days/week</option>
                  <option value="1.9">Very active - Intense daily exercise</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">
                  Your goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E2D9] bg-[#F8F7F2] px-4 py-3 text-sm outline-none focus:border-[#E45B35]"
                >
                  <option>Maintain weight</option>
                  <option>Lose weight</option>
                  <option>Gain weight</option>
                </select>
              </div>

              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-600">
                  {error}
                </p>
              )}

              <button
                onClick={calculateCalories}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E45B35] px-5 py-4 text-sm font-black text-white transition hover:bg-[#C94B29]"
              >
                <Sparkles size={18} />
                Calculate my calories
              </button>
            </div>
          </section>

          <section className="h-fit rounded-[1.7rem] border border-[#E5E2D9] bg-white p-6 md:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black">Your results</h2>
                <p className="mt-1 text-xs text-[#77766F]">
                  Your estimated daily requirements
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFE1D4] text-[#E45B35]">
                <Flame size={22} />
              </div>
            </div>

            {result ? (
              <div className="mt-7 space-y-4">
                <div className="rounded-2xl bg-[#20201E] p-6 text-white">
                  <p className="text-xs font-semibold text-white/60">
                    Daily calorie target
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-4xl font-black">
                      {result.target.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm text-white/60">kcal/day</span>
                  </div>
                  <p className="mt-2 text-xs text-white/60">
                    Based on your selected goal
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F8F7F2] p-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#77766F]">
                    <Flame size={15} />
                    Maintenance calories
                  </div>
                  <p className="mt-2 text-2xl font-black">
                    {result.maintenance.toLocaleString("en-IN")} kcal
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F8F7F2] p-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#77766F]">
                    <Scale size={15} />
                    Body Mass Index (BMI)
                  </div>
                  <p className="mt-2 text-2xl font-black">{result.bmi}</p>
                  <p className="mt-1 text-xs text-[#77766F]">
                    {result.bmi < 18.5
                      ? "Below the standard adult BMI range"
                      : result.bmi < 25
                        ? "Within the standard adult BMI range"
                        : result.bmi < 30
                          ? "Above the standard adult BMI range"
                          : "High BMI range"}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-7 flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#DAD8CF] bg-[#F8F7F2] px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFE1D4] text-[#E45B35]">
                  <Flame size={25} />
                </div>
                <h3 className="mt-5 text-sm font-black">
                  Your results will appear here
                </h3>
                <p className="mt-2 max-w-[220px] text-xs leading-5 text-[#99978E]">
                  Enter your information to discover your estimated daily calorie needs.
                </p>
              </div>
            )}

            <div className="mt-6 border-t border-[#E5E2D9] pt-5 text-[11px] leading-5 text-[#99978E]">
              Estimates only. Individual calorie needs vary. BMI is a screening measure, not a diagnosis.
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
