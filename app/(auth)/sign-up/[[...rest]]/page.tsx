"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (isLoaded && user) {
      router.replace("/dashboard");
    } else if (isLoaded) {
      setIsReady(true);
    }
  }, [isLoaded, user, router]);

  if (!isReady) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-500"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Panel - Marketing */}
      <div className="relative hidden w-1/2 bg-[#0f172a] lg:flex lg:flex-col lg:justify-between p-12">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500">
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-white">InsightBoard</span>
          </div>
        </div>
        <div className="relative">
          <h2 className="text-3xl font-bold text-white leading-tight">
            Start tracking<br />in minutes.
          </h2>
          <div className="mt-8 space-y-4">
            {[
              "Free tier — no credit card required",
              "Set up in under 5 minutes",
              "Cancel anytime, no lock-in",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20">
                  <svg className="h-4 w-4 text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-slate-300">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-sm text-slate-500">
          &copy; 2026 InsightBoard. Built by Keerti Singh
        </p>
      </div>

      {/* Right Panel - Clerk Form */}
      <div className="flex w-full items-center justify-center px-6 lg:w-1/2 bg-white">
        <div className="w-full max-w-sm">
          <SignUp
            routing="path"
            path="/sign-up"
            signInUrl="/sign-in"
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "shadow-none border-0 bg-transparent",
                headerTitle: "text-2xl font-bold text-slate-900 mb-2",
                headerSubtitle: "text-sm text-slate-500 mb-8",
                socialButtonsBlockButton: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 h-10",
                formButtonPrimary: "bg-indigo-500 hover:bg-indigo-600 text-white h-10",
                footerActionLink: "text-indigo-500 hover:text-indigo-600",
                dividerLine: "bg-slate-200",
                dividerText: "text-slate-400 text-xs",
                formFieldInput: "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500 h-10",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
