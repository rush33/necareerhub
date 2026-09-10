"use client";

import type { ProvidersProps } from "@/types/ui";

import { HeroUIProvider } from "@heroui/system";
import { ToastProvider } from "@heroui/toast";
import { useRouter } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";

import { AuthProvider } from "@/components/auth/AuthProvider";
import { EligibleJobsProvider } from "@/components/eligible-jobs/EligibleJobsProvider";

declare module "@react-types/shared" {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>["push"]>[1]
    >;
  }
}

export function Providers({ children, themeProps }: ProvidersProps) {
  const router = useRouter();

  return (
    <HeroUIProvider navigate={router.push}>
      <ToastProvider placement="bottom-right" toastOffset={65} />
      <NextThemesProvider {...themeProps}>
        <AuthProvider>
          <EligibleJobsProvider>{children}</EligibleJobsProvider>
        </AuthProvider>
      </NextThemesProvider>
    </HeroUIProvider>
  );
}
