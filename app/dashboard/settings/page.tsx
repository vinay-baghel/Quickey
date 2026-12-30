
import { UserProfile } from "@clerk/nextjs";
import Link from "next/link";
import { ArrowLeft, Settings2, ShieldCheck, UserRound } from "lucide-react";

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-[#F8F7F2] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#77776F] transition hover:text-[#25261F]"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#E76B45]">
            <Settings2 size={17} />
            ACCOUNT PREFERENCES
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#25261F] sm:text-4xl">
            Settings
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#77776F]">
            Manage your profile, account security and personal information
            from one place.
          </p>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-[#E9E7DE] bg-white p-4">
            <div className="rounded-lg bg-[#FFF0E9] p-2 text-[#E76B45]">
              <UserRound size={19} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#25261F]">
                Personal profile
              </h2>
              <p className="mt-1 text-xs leading-5 text-[#77776F]">
                Update your name, email and profile details.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#E9E7DE] bg-white p-4">
            <div className="rounded-lg bg-[#EAF0FF] p-2 text-[#315BE8]">
              <ShieldCheck size={19} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#25261F]">
                Security & privacy
              </h2>
              <p className="mt-1 text-xs leading-5 text-[#77776F]">
                Manage passwords and account security.
              </p>
            </div>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-[#E9E7DE] bg-white p-3 sm:p-6">
          <UserProfile routing="hash" />
        </section>
      </div>
    </main>
  );
}
