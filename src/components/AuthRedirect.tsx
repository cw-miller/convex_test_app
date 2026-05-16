"use client";

import { useConvexAuth } from "convex/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { HOME_PATH, SIGN_IN_PATH } from "@/lib/auth-routes";

type AuthRedirectProps = {
  mode: "requireAuth" | "requireGuest";
  children: React.ReactNode;
};

export function AuthRedirect({ mode, children }: AuthRedirectProps) {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (mode === "requireAuth" && !isAuthenticated) {
      router.replace(SIGN_IN_PATH);
      return;
    }

    if (mode === "requireGuest" && isAuthenticated) {
      router.replace(HOME_PATH);
    }
  }, [isAuthenticated, isLoading, mode, router]);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-stone-200 border-t-stone-900" />
      </main>
    );
  }

  if (mode === "requireAuth" && !isAuthenticated) {
    return null;
  }

  if (mode === "requireGuest" && isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
