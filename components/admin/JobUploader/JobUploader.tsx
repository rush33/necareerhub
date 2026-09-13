"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Switch } from "@heroui/switch";
import { Card, CardBody, CardHeader } from "@heroui/card";
import {
  LuSparkles,
  LuUpload,
  LuLink,
  LuPlus,
  LuTrash,
  LuTerminal,
  LuCloudUpload,
  LuExternalLink,
  LuX,
} from "react-icons/lu";

const validateAndNormalizeUrl = (url: string): string | null => {
  let trimmed = url.trim();
  if (!trimmed) return null;

  if (/^www\./i.test(trimmed)) {
    trimmed = "https://" + trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return trimmed;
    }
  } catch (_) {
    // fallback
  }
  return null;
};

export default function JobUploader() {
  // State for Inputs
  const [sourceType, setSourceType] = useState<"pdf" | "url">("pdf");
  const [file, setFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState("");
  const [publish, setPublish] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Separated Link States (with sensible defaults)
  const [advLinks, setAdvLinks] = useState([{ label: "Notice", url: "" }]);
  const [applyLinks, setApplyLinks] = useState([
    { label: "Apply Online", url: "" },
  ]);

  // State for Processing & Logs
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState<string>("");
  const logsEndRef = useRef<HTMLPreElement>(null);
  const [dryRunComplete, setDryRunComplete] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const [duplicateDetected, setDuplicateDetected] = useState(false);

  // Auto-scroll logs
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollTop = logsEndRef.current.scrollHeight;
    }
  }, [logs]);

  // Link Handlers
  const handleLinkChange = (
    index: number,
    field: "label" | "url",
    value: string,
    type: "adv" | "apply",
  ) => {
    if (type === "adv") {
      const newLinks = [...advLinks];

      newLinks[index][field] = value;
      setAdvLinks(newLinks);
    } else {
      const newLinks = [...applyLinks];

      newLinks[index][field] = value;
      setApplyLinks(newLinks);
    }
  };

  const addLink = (type: "adv" | "apply") => {
    if (type === "adv") setAdvLinks([...advLinks, { label: "", url: "" }]);
    else setApplyLinks([...applyLinks, { label: "", url: "" }]);
  };

  const removeLink = (index: number, type: "adv" | "apply") => {
    if (type === "adv") setAdvLinks(advLinks.filter((_, i) => i !== index));
    else setApplyLinks(applyLinks.filter((_, i) => i !== index));
  };

  const handleCancel = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  const handleRunPipeline = async (publishOverride?: boolean) => {
    let normalizedSourceUrl = "";
    if (sourceType === "pdf" && !file) return alert("Please select a PDF.");
    if (sourceType === "url") {
      if (!sourceUrl) return alert("Please enter a URL.");
      const validated = validateAndNormalizeUrl(sourceUrl);
      if (!validated) {
        return alert("Please enter a valid Scrape Notice URL (e.g., starting with https:// or www.).");
      }
      normalizedSourceUrl = validated;
    }

    // Combine and format both link arrays for the Python Backend
    const formattedAdv: string[] = [];
    for (const l of advLinks) {
      const urlVal = l.url.trim();
      if (urlVal !== "") {
        const validated = validateAndNormalizeUrl(urlVal);
        if (!validated) {
          return alert(`Invalid URL in Official Notice Links: "${urlVal}". Please enter a valid URL (e.g. starts with https:// or www.).`);
        }
        formattedAdv.push(`Advertisement - ${l.label.trim() || "Notice"}::${validated}`);
      }
    }

    const formattedApply: string[] = [];
    for (const l of applyLinks) {
      const urlVal = l.url.trim();
      if (urlVal !== "") {
        const validated = validateAndNormalizeUrl(urlVal);
        if (!validated) {
          return alert(`Invalid URL in Apply / Portal Links: "${urlVal}". Please enter a valid URL (e.g. starts with https:// or www.).`);
        }
        formattedApply.push(`Apply - ${l.label.trim() || "Link"}::${validated}`);
      }
    }

    setDryRunComplete(false);
    setDuplicateDetected(false);
    setIsProcessing(true);
    setLogs("🚀 Initializing AI Pipeline...\n");

    const activePublish =
      publishOverride !== undefined ? publishOverride : publish;

    const combinedLinks = [...formattedAdv, ...formattedApply];

    const formData = new FormData();

    formData.append("publish", activePublish.toString());
    formData.append("links", JSON.stringify(combinedLinks));

    if (sourceType === "pdf" && file) {
      formData.append("file", file);
    } else if (sourceType === "url") {
      formData.append("source_url", normalizedSourceUrl);
    }

    const controller = new AbortController();

    abortControllerRef.current = controller;

    try {
      const response = await fetch("http://localhost:8000/api/process-job", {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      if (!response.body) throw new Error("No readable stream from server");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        const chunk = decoder.decode(value);

        const lowercaseChunk = chunk.toLowerCase();
        if (
          lowercaseChunk.includes("duplicate key") ||
          lowercaseChunk.includes("unique constraint") ||
          lowercaseChunk.includes("already exists") ||
          lowercaseChunk.includes("23505")
        ) {
          setDuplicateDetected(true);
        }

        if (chunk.includes("[PROCESS_COMPLETE]")) {
          setLogs(
            (prev) => prev + "\n\n🎉 Pipeline finished execution successfully.",
          );
          if (!activePublish) {
            setDryRunComplete(true);
          }
          break;
        }
        setLogs((prev) => prev + chunk);
      }
    } catch (err: any) {
      if (err.name === "AbortError") {
        setLogs(
          (prev) => prev + "\n\n🛑 Ingestion process terminated by user.",
        );
      } else {
        setLogs(
          (prev) =>
            prev +
            "\n❌ Failed to connect to Python server. Please ensure local FastAPI backend is active.",
        );
      }
    } finally {
      setIsProcessing(false);
      abortControllerRef.current = null;
    }
  };

  return (
    <Card className="border border-divider/60 bg-content1/20 dark:bg-content1/5 backdrop-blur-lg shadow-xl overflow-hidden max-w-5xl mx-auto">
      <CardHeader className="flex justify-between items-center p-6 border-b border-divider/50 bg-content2/20">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <LuSparkles className="text-purple-500" size={20} />
          AI Job Notification Ingestion
        </h2>

        <div className="flex items-center gap-4">
          <Switch
            classNames={{
              wrapper: publish ? "bg-purple-500" : "bg-default-300",
            }}
            color="secondary"
            isDisabled={isProcessing}
            isSelected={publish}
            onValueChange={setPublish}
          >
            <span
              className={`text-xs font-bold tracking-wider ${publish ? "text-purple-600 dark:text-purple-400" : "text-default-500"}`}
            >
              {publish ? "LIVE PUBLISH" : "DRY RUN"}
            </span>
          </Switch>
        </div>
      </CardHeader>

      <CardBody className="p-6 space-y-6">
        {duplicateDetected && (
          <div className="rounded-xl p-4 border border-warning-200 bg-warning-50 text-warning-800 dark:bg-warning-500/10 dark:border-warning-500/20 dark:text-warning-300 animate-fade-in">
            <div className="flex gap-3">
              <span className="text-xl">⚠️</span>
              <div>
                <p className="font-bold text-sm">Duplicate Job Posting Detected</p>
                <p className="text-xs mt-1 text-default-600 dark:text-default-400">
                  The AI Ingestion pipeline attempted to publish a job posting that already exists in the database. 
                  (Matches by same Title, Department, State, and Deadline).
                </p>
              </div>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT COLUMN - INPUTS */}
          <div className="space-y-6">
            {/* Source Selection Buttons */}
            <div className="space-y-3">
              <span className="text-sm font-semibold text-foreground">
                Document Source Type
              </span>

              <div className="flex bg-content2/50 dark:bg-black/20 p-1 rounded-xl border border-divider/40">
                <button
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
                    sourceType === "pdf"
                      ? "bg-purple-500 text-white shadow-md shadow-purple-500/10"
                      : "text-default-600 hover:text-foreground hover:bg-content2/30"
                  }`}
                  disabled={isProcessing}
                  type="button"
                  onClick={() => setSourceType("pdf")}
                >
                  <LuUpload size={14} />
                  Upload PDF Document
                </button>
                <button
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
                    sourceType === "url"
                      ? "bg-purple-500 text-white shadow-md shadow-purple-500/10"
                      : "text-default-600 hover:text-foreground hover:bg-content2/30"
                  }`}
                  disabled={isProcessing}
                  type="button"
                  onClick={() => setSourceType("url")}
                >
                  <LuLink size={14} />
                  Scrape Notice URL
                </button>
              </div>
            </div>

            {/* Input fields based on selection */}
            <div>
              {sourceType === "pdf" ? (
                <div
                  className={`border-2 border-dashed rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-3 transition-all duration-300 cursor-pointer ${
                    file
                      ? "border-purple-500/60 bg-purple-500/5 shadow-inner"
                      : "border-divider/80 bg-content2/30 dark:bg-black/10 hover:border-purple-500/40 hover:bg-content1/50"
                  }`}
                  role="button"
                  tabIndex={0}
                  onClick={() => !isProcessing && fileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      !isProcessing && fileInputRef.current?.click();
                    }
                  }}
                >
                  <input
                    ref={fileInputRef}
                    accept="application/pdf"
                    className="hidden"
                    type="file"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                  <div
                    className={`p-4 rounded-full ${file ? "bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400" : "bg-default-100 text-default-400"} transition-colors`}
                  >
                    <LuCloudUpload size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {file ? file.name : "Select or drag PDF notification"}
                    </p>
                    <p className="text-xs text-default-400 mt-1">
                      {file
                        ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                        : "PDF documents up to 10MB"}
                    </p>
                  </div>
                  {file && !isProcessing && (
                    <Button
                      color="danger"
                      size="sm"
                      variant="light"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                      }}
                    >
                      Remove file
                    </Button>
                  )}
                </div>
              ) : (
                <Input
                  isRequired
                  color="secondary"
                  isDisabled={isProcessing}
                  label="Official Notice URL"
                  placeholder="https://example.gov.in/recruitment-notice"
                  startContent={
                    <LuLink className="text-default-400" size={16} />
                  }
                  type="url"
                  value={sourceUrl}
                  variant="bordered"
                  onValueChange={setSourceUrl}
                />
              )}
            </div>

            {/* Advertisement Links Builder */}
            <Card className="border border-divider/40 bg-content2/10 shadow-none">
              <CardHeader className="flex justify-between items-center px-4 py-3 border-b border-divider/40">
                <span className="text-xs font-bold uppercase tracking-wider text-default-500 flex items-center gap-1.5">
                  <LuExternalLink size={12} />
                  Official notice links
                </span>
                <Button
                  color="secondary"
                  isDisabled={isProcessing}
                  size="sm"
                  startContent={<LuPlus size={12} />}
                  variant="flat"
                  onPress={() => addLink("adv")}
                >
                  Add Link
                </Button>
              </CardHeader>
              <CardBody className="p-4 space-y-3">
                {advLinks.map((link, index) => (
                  <div key={`adv-${index}`} className="flex gap-2 items-center">
                    <Input
                      className="w-1/3"
                      isDisabled={isProcessing}
                      placeholder="Label (Notice)"
                      size="sm"
                      value={link.label}
                      variant="bordered"
                      onValueChange={(val) =>
                        handleLinkChange(index, "label", val, "adv")
                      }
                    />
                    <Input
                      className="flex-1"
                      isDisabled={isProcessing}
                      placeholder="URL (https://...)"
                      size="sm"
                      value={link.url}
                      variant="bordered"
                      onValueChange={(val) =>
                        handleLinkChange(index, "url", val, "adv")
                      }
                    />
                    {advLinks.length > 1 && !isProcessing && (
                      <Button
                        isIconOnly
                        color="danger"
                        size="sm"
                        variant="light"
                        onPress={() => removeLink(index, "adv")}
                      >
                        <LuTrash size={14} />
                      </Button>
                    )}
                  </div>
                ))}
              </CardBody>
            </Card>

            {/* Apply Links Builder */}
            <Card className="border border-divider/40 bg-content2/10 shadow-none">
              <CardHeader className="flex justify-between items-center px-4 py-3 border-b border-divider/40">
                <span className="text-xs font-bold uppercase tracking-wider text-default-500 flex items-center gap-1.5">
                  <LuExternalLink size={12} />
                  Apply / Portal Links
                </span>
                <Button
                  color="secondary"
                  isDisabled={isProcessing}
                  size="sm"
                  startContent={<LuPlus size={12} />}
                  variant="flat"
                  onPress={() => addLink("apply")}
                >
                  Add Link
                </Button>
              </CardHeader>
              <CardBody className="p-4 space-y-3">
                {applyLinks.map((link, index) => (
                  <div
                    key={`apply-${index}`}
                    className="flex gap-2 items-center"
                  >
                    <Input
                      className="w-1/3"
                      isDisabled={isProcessing}
                      placeholder="Label (Apply)"
                      size="sm"
                      value={link.label}
                      variant="bordered"
                      onValueChange={(val) =>
                        handleLinkChange(index, "label", val, "apply")
                      }
                    />
                    <Input
                      className="flex-1"
                      isDisabled={isProcessing}
                      placeholder="URL (https://...)"
                      size="sm"
                      value={link.url}
                      variant="bordered"
                      onValueChange={(val) =>
                        handleLinkChange(index, "url", val, "apply")
                      }
                    />
                    {applyLinks.length > 1 && !isProcessing && (
                      <Button
                        isIconOnly
                        color="danger"
                        size="sm"
                        variant="light"
                        onPress={() => removeLink(index, "apply")}
                      >
                        <LuTrash size={14} />
                      </Button>
                    )}
                  </div>
                ))}
              </CardBody>
            </Card>

            {/* Ingestion & Cancel Controls */}
            {isProcessing ? (
              <div className="flex gap-3 w-full">
                <Button
                  className="flex-grow font-bold text-white bg-purple-600 cursor-not-allowed"
                  isLoading={true}
                  size="lg"
                >
                  Analyzing Notice...
                </Button>
                <Button
                  className="w-[35%] font-bold text-white bg-danger hover:bg-danger/90 shadow-danger/10"
                  size="lg"
                  startContent={<LuX size={16} />}
                  onPress={handleCancel}
                >
                  Stop
                </Button>
              </div>
            ) : dryRunComplete && !publish ? (
              <div className="space-y-3">
                <div className="flex gap-3 w-full animate-fade-in">
                  <Button
                    className="flex-grow font-bold text-white bg-purple-600 hover:bg-purple-700 shadow-purple-500/10"
                    size="lg"
                    startContent={
                      <LuSparkles className="animate-pulse" size={16} />
                    }
                    onPress={() => handleRunPipeline(true)}
                  >
                    Publish Extracted Job
                  </Button>
                  <Button
                    className="w-[35%] font-bold text-default-600 border border-divider hover:bg-content2"
                    size="lg"
                    variant="bordered"
                    onPress={() => handleRunPipeline(false)}
                  >
                    Re-run
                  </Button>
                </div>
                <p className="text-[11px] text-center text-emerald-600 dark:text-emerald-400 font-semibold leading-relaxed">
                  ✓ Dry Run complete. Review the terminal logs and click
                  &quot;Publish Extracted Job&quot; to write to the live
                  database!
                </p>
              </div>
            ) : (
              <Button
                className={`w-full font-bold shadow-md text-white transition-all duration-200 ${
                  publish
                    ? "bg-danger hover:bg-danger/90 shadow-danger/10"
                    : "bg-purple-600 hover:bg-purple-700 shadow-purple-500/10"
                }`}
                size="lg"
                startContent={
                  <LuSparkles className="animate-pulse" size={18} />
                }
                onPress={() => handleRunPipeline()}
              >
                {publish
                  ? "Run & Publish Live Job"
                  : "Analyze Ingestion (Dry Run)"}
              </Button>
            )}
          </div>

          {/* RIGHT COLUMN - LIVE TERMINAL */}
          <div className="flex flex-col h-full rounded-2xl border border-zinc-800 bg-[#0d0e11] overflow-hidden min-h-[480px] shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-[#13151a]">
              <div className="flex items-center gap-2">
                <LuTerminal
                  className="text-purple-400 animate-pulse"
                  size={16}
                />
                <span className="text-xs font-mono font-bold text-zinc-400">
                  ai-pipeline-agent ~ live terminal
                </span>
              </div>

              <div className="flex items-center gap-2">
                {isProcessing && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                )}
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-danger/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-warning/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-success/60" />
                </div>
              </div>
            </div>

            <pre
              ref={logsEndRef}
              className="flex-grow p-6 overflow-y-auto text-[13px] font-mono text-emerald-400 bg-transparent selection:bg-purple-500/30 whitespace-pre-wrap leading-relaxed tracking-wide antialiased shadow-inner scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent"
            >
              {logs ||
                "Waiting for pipeline ingestion task to initiate...\n\n(Ensure Dry Run is selected if you just want to run local pattern extractions without saving to database.)"}
            </pre>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
