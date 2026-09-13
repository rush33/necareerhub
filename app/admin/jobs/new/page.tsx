"use client";

import Link from "next/link";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { LuFileText, LuSparkles, LuArrowRight } from "react-icons/lu";

export default function CreateJobRouteSelectorPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center py-10 px-4">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-fuchsia-600/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-purple-400">
          Create New Job Posting
        </h1>
        <p className="text-default-500 text-sm md:text-base">
          Choose your preferred method to draft and publish a new job. Select
          between high-fidelity manual structuring or our next-generation
          AI-assisted ingestion.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full mx-auto">
        {/* Option 1: Manual Job Posting */}
        <Link
          className="group block focus:outline-none"
          href="/admin/jobs/new/manual"
        >
          <Card className="h-full border border-divider/60 bg-content1/20 dark:bg-content1/5 backdrop-blur-lg hover:border-purple-500/40 hover:bg-content1/30 dark:hover:bg-content1/10 shadow-lg hover:shadow-purple-500/5 transition-all duration-300 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <CardHeader className="p-8 pb-4 flex flex-col items-start gap-4">
              <div className="p-3.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300">
                <LuFileText size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-purple-400 transition-colors">
                  Manual Job Builder
                </h2>
                <p className="text-xs text-purple-400/80 font-medium mt-1 uppercase tracking-wider">
                  Recommended for Custom Specs
                </p>
              </div>
            </CardHeader>

            <CardBody className="p-8 pt-0 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-purple-400 group-hover:text-purple-300 transition-colors">
                <span>Start building</span>
                <LuArrowRight
                  className="transform group-hover:translate-x-1.5 transition-transform"
                  size={16}
                />
              </div>
            </CardBody>
          </Card>
        </Link>

        {/* Option 2: AI-Assisted Posting (Coming Soon) */}
        <Link
          className="group block focus:outline-none"
          href="/admin/jobs/new/ai"
        >
          <Card className="h-full border border-divider/40 bg-content1/10 dark:bg-content1/2 backdrop-blur-lg hover:border-amber-500/30 hover:bg-content1/20 dark:hover:bg-content1/5 shadow-lg hover:shadow-amber-500/5 transition-all duration-300 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <CardHeader className="p-8 pb-4 flex flex-col items-start gap-4">
              <div className="p-3.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-110 group-hover:bg-amber-500/20 transition-all duration-300">
                <LuSparkles className="animate-spin-slow" size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-amber-400 transition-colors">
                  AI Agent Assistant
                </h2>
                <p className="text-xs text-amber-400/80 font-medium mt-1 uppercase tracking-wider">
                  Least manual entry
                </p>
              </div>
            </CardHeader>

            <CardBody className="p-8 pt-0 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-400 group-hover:text-amber-300 transition-colors">
                <span>Explore preview</span>
                <LuArrowRight
                  className="transform group-hover:translate-x-1.5 transition-transform"
                  size={16}
                />
              </div>
            </CardBody>
          </Card>
        </Link>
      </div>
    </div>
  );
}
