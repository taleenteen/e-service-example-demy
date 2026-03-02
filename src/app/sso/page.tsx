"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

function SSOLoadingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(true);

  useEffect(() => {
    const code = searchParams.get("code");

    if (!code) {
      setError("No verification code provided in the URL.");
      setIsVerifying(false);
      return;
    }

    const verifyCode = async () => {
      try {
        const response = await fetch("/api/auth/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ code }),
        });

        const data = await response.json();

        if (data.success) {
          // Redirect to dashboard on success
          router.push("/dashboard");
        } else {
          setError(data.error || "Failed to verify identity.");
          setIsVerifying(false);
        }
      } catch (err) {
        setError("An unexpected error occurred during verification.");
        setIsVerifying(false);
      }
    };

    // Add a small delay for smoother UI transitions
    const timeoutId = setTimeout(() => {
      verifyCode();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchParams, router]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl max-w-md w-full animate-in fade-in zoom-in duration-300">
        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-2xl font-semibold mb-2 text-zinc-900 dark:text-zinc-50">
          Authentication Failed
        </h2>
        <p className="text-zinc-500 text-center mb-8">{error}</p>
        <Link
          href="/"
          className="flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-medium hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors w-full justify-center"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to App
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl max-w-md w-full">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
        <Loader2 className="w-16 h-16 text-blue-500 animate-spin relative z-10" />
      </div>
      <h2 className="text-2xl font-semibold mb-2 text-zinc-900 dark:text-zinc-50 tracking-tight">
        Verifying Identity
      </h2>
      <p className="text-zinc-500 animate-pulse">
        Establishing secure session...
      </p>
    </div>
  );
}

export default function SSOPage() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-blue-500/10 dark:bg-blue-500/5 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-purple-500/10 dark:bg-purple-500/5 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen" />

      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="w-12 h-12 text-zinc-400 animate-spin" />
          </div>
        }
      >
        <SSOLoadingContent />
      </Suspense>
    </main>
  );
}
