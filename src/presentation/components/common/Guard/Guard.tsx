"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../../state/auth/authStore";
import { LoadingState } from "../LoadingState/LoadingState";
import { ErrorState } from "../ErrorState/ErrorState";

interface GuardProps {
  children: React.ReactNode;
}

export function Guard({ children }: GuardProps) {
  const router = useRouter();
  const { user, status, init } = useAuthStore();

  useEffect(() => {
    init();
  }, [init]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading" || status === "idle") {
    return <LoadingState />;
  }

  if (status === "error") {
    return <ErrorState message="Authentication error" />;
  }

  if (status === "unauthenticated" || !user) {
    return null;
  }

  return <>{children}</>;
}

