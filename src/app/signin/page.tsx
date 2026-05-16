"use client";

import { useAuthActions } from "@convex-dev/auth/react";
import { useState } from "react";
import { AuthRedirect } from "@/components/AuthRedirect";
import { HOME_PATH } from "@/lib/auth-routes";

export default function SignInPage() {
  return (
    <AuthRedirect mode="requireGuest">
      <SignInForm />
    </AuthRedirect>
  );
}

function SignInForm() {
  const { signIn } = useAuthActions();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12 lg:py-24">
      <div className="animate-fade-in w-full max-w-[440px] space-y-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-stone-900 text-white shadow-xl shadow-stone-200">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h1 className="font-display mt-8 text-4xl font-black tracking-tight text-stone-900">
            Welcome Back
          </h1>
          <p className="mt-3 text-lg text-stone-500">
            Sign in to continue your creative journey.
          </p>
        </div>

        <div className="glass rounded-[32px] p-10 shadow-2xl">
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setLoading(true);
              setError(null);
              void signIn("google", { redirectTo: HOME_PATH }).catch((err: Error) => {
                setError(err.message);
                setLoading(false);
              });
            }}
            className="group flex h-14 w-full items-center justify-center gap-4 rounded-2xl bg-white border border-stone-200 px-6 text-base font-bold text-stone-700 shadow-sm transition-all hover:bg-stone-50 hover:border-stone-300 disabled:opacity-60 active:scale-[0.98]"
          >
            <GoogleIcon />
            {loading ? "Connecting..." : "Continue with Google"}
          </button>

          {error && (
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-red-700">
              <svg className="h-4 w-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-xs font-medium">{error}</p>
            </div>
          )}

          <p className="mt-8 text-center text-xs font-medium text-stone-400 uppercase tracking-widest">
            Securely powered by Convex Auth
          </p>
        </div>

        <div className="text-center">
          <p className="text-sm text-stone-500">
            By signing in, you agree to our <span className="underline cursor-pointer hover:text-stone-900 transition-colors">Terms</span> and <span className="underline cursor-pointer hover:text-stone-900 transition-colors">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className="group-hover:scale-110 transition-transform">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

