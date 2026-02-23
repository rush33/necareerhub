import { ErrorBannerProps } from "@/types/addjob";

export default function ErrorBanner({ state }: ErrorBannerProps) {
  if (!state.message) return null;

  return (
    <div
      className={`rounded-lg p-4 mb-6 border ${
        state.success
          ? "bg-success-50 border-success-200 text-success-800"
          : "bg-danger-50 border-danger-200 text-danger-800"
      }`}
    >
      <p className="font-semibold">
        {state.success ? "✅ Success" : "❌ Error"}
      </p>
      <p className="text-sm mt-1">{state.message}</p>
    </div>
  );
}
