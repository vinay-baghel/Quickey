import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#171719] p-4">
      <Suspense
        fallback={
          <div className="text-sm text-white">Loading sign up...</div>
        }
      >
        <SignUp forceRedirectUrl="/dashboard" />
      </Suspense>
    </div>
  );
}