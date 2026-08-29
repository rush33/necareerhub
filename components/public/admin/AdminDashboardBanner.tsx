"use client";

import { Button } from "@heroui/button";
import { ShieldCheckIcon } from "@heroicons/react/24/outline";

import { useAuth } from "@/components/auth/AuthProvider";

export default function AdminDashboardBanner() {
  const { user } = useAuth();

  if (user?.role !== "admin") return null;

  return (
    <div className="w-full px-4 mb-8 animate-fade-in">
      <div
        className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-fuchsia-200
          dark:border-fuchsia-900/40
          bg-gradient-to-r
          from-fuchsia-100/80
          via-pink-50
          to-fuchsia-100/80
          dark:from-fuchsia-950/40
          dark:via-fuchsia-950/20
          dark:to-pink-950/40
          p-6
          sm:p-8
          shadow-sm
        "
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left Section */}
          <div className="flex items-center gap-5">
            <div
              className="
                flex
                h-16
                w-16
                shrink-0
                items-center
                justify-center
                rounded-2xl
                border
                border-fuchsia-200
                dark:border-fuchsia-800/50
                bg-fuchsia-100
                dark:bg-fuchsia-900/30
              "
            >
              <ShieldCheckIcon className="h-8 w-8 text-fuchsia-600 dark:text-fuchsia-400" />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Administrator Session Active
              </h3>
            </div>
          </div>

          {/* CTA */}
          <Button
            as="a"
            className="h-14 px-8 rounded-2xl font-semibold shadow-lg shadow-[#9d31bd]/20 dark:shadow-[#e79cff]/20 transition-all duration-200"
            color="primary"
            href="/admin"
            size="lg"
          >
            Go to Admin Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
