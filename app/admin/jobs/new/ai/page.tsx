"use client";

import { useState } from "react";
import { LuSparkles, LuCpu } from "react-icons/lu";

import JobUploader from "@/components/admin/JobUploader/JobUploader";

export default function CreateJobAiPlaceholderPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  const simulatedLogs = [
    { type: "info", text: "Initializing Llama-3.1-NE-Career-Parser..." },
    {
      type: "success",
      text: "Loaded regional Master Datasets (Sectors, Specializations, States)",
    },
    {
      type: "info",
      text: "Training pattern matchers on official APSC, MPSC, and SSC bulletin layouts",
    },
    {
      type: "warning",
      text: "Optimizing eligibility-criteria dependency-graph analyzer...",
    },
    {
      type: "active",
      text: "Calibrating age limit parser & salary band categorizers...",
    },
  ];

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-10 px-4 relative overflow-hidden">
      {/* Dynamic Background Effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] -z-10 animate-pulse pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      {/* Main Content Card */}
      <div className="max-w-6xl w-full mx-auto space-y-8">
        {/* Glow Icon & Heading */}
        <div className="text-center space-y-4">
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 w-20 h-20 bg-gradient-to-r from-amber-500 to-fuchsia-600 rounded-full blur-xl opacity-60 animate-pulse" />
            <div className="relative p-5 rounded-full bg-slate-100 dark:bg-slate-900 border-2 border-amber-500/20 dark:border-amber-500/40 text-amber-600 dark:text-amber-400 shadow-2xl">
              <LuSparkles className="animate-spin-slow" size={36} />
            </div>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 dark:border-amber-500/30 backdrop-blur-md">
              <LuCpu className="animate-pulse" size={12} />
              <span>NE-CAREER AI AGENT v1.0</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-amber-600 to-purple-600 dark:from-white dark:via-amber-200 dark:to-purple-400">
              AI Job Assistant
            </h1>
          </div>
        </div>

        <JobUploader />
      </div>
    </div>
  );
}
