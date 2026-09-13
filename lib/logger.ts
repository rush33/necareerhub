type LogLevel = "info" | "warn" | "error";

type LogContext = {
  route?: string;
  context?: string;
  [key: string]: unknown;
};

type LogPayload = {
  timestamp: string;
  level: LogLevel;
  environment: string;
  route?: string;
  context?: string;
  message?: string;
  errorName?: string;
  errorMessage?: string;
  stack?: string;
} & Record<string, unknown>;

function getEnvironment() {
  return process.env.NODE_ENV || "development";
}

function isProduction() {
  return getEnvironment() === "production";
}

function toError(input: unknown): Error | null {
  if (input instanceof Error) return input;

  return null;
}

function toMessage(input: unknown) {
  if (typeof input === "string") return input;
  if (input instanceof Error) return input.message;

  try {
    return JSON.stringify(input);
  } catch {
    return String(input);
  }
}

function normalizePayload(
  level: LogLevel,
  input: unknown,
  context: LogContext = {},
): LogPayload {
  const err = toError(input);

  return {
    timestamp: new Date().toISOString(),
    level,
    environment: getEnvironment(),
    route: context.route,
    context: context.context,
    message: err ? err.message : toMessage(input),
    errorName: err?.name,
    errorMessage: err?.message,
    stack: err?.stack,
    ...context,
  };
}

async function sendToAxiom(payload: LogPayload) {
  // Ignore non-production logs
  if (!isProduction()) return;

  const token = process.env.AXIOM_TOKEN;
  const dataset = process.env.AXIOM_DATASET;

  if (!token || !dataset) return;

  try {
    void fetch(`https://api.axiom.co/v1/datasets/${dataset}/ingest`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([payload]),
    });
  } catch (error) {
    console.error("Axiom ingest failed", error);
  }
}

async function write(
  level: LogLevel,
  input: unknown,
  context: LogContext = {},
) {
  const payload = normalizePayload(level, input, context);

  // Always keep local console logs
  /* eslint-disable no-console */
  if (level === "info") console.log(payload);
  if (level === "warn") console.warn(payload);
  if (level === "error") console.error(payload);

  await sendToAxiom(payload);
}

export async function logInfo(message: string, context: LogContext = {}) {
  await write("info", message, context);
}

export async function logWarn(message: string, context: LogContext = {}) {
  await write("warn", message, context);
}

export async function logError(error: unknown, context: LogContext = {}) {
  await write("error", error, context);
}
