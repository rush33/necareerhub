const TRUST_SIGNALS = [
  "Trusted by 1000+ aspirants",
  "Free & no spam",
  "Daily verified updates",
];

export default function TrustSignals() {
  return (
    <ul className="mb-3 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-green-600 dark:text-green-400">
      {TRUST_SIGNALS.map((signal) => (
        <li key={signal} className="font-medium flex items-center gap-1">
          <span>✔</span>
          <span>{signal}</span>
        </li>
      ))}
    </ul>
  );
}
