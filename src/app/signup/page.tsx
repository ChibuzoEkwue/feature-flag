import { SignUpDisabled } from "@/components/signupdisabled";
import { SignUpForm } from "@/components/signupform";
import { ThemeToggle } from "@/components/theme-toggle";
import { enableOnboarding } from "@/flags";
import { Suspense } from "react";

const SignUpContent = async () => {
  const canSignUp = await enableOnboarding();
  return canSignUp ? <SignUpForm /> : <SignUpDisabled />;
};

const SignUpPage = () => {
  return (
    <main className="bg-background relative flex min-h-screen items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Suspense fallback={<p>Loading…</p>}>
        <SignUpContent />
      </Suspense>
    </main>
  );
};

export default SignUpPage;
