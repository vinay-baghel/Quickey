import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#171719] p-4">
      <Suspense
        fallback={
          <div className="text-sm text-white">Loading sign in...</div>
        }
      >
        <SignIn forceRedirectUrl="/dashboard" />
      </Suspense>
    </div>
  );
}