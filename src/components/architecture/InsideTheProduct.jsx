import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { EDGE_KIND_META, STATUS_META } from "../../data/projectArchitectures";
import ArchitectureCanvas from "./ArchitectureCanvas";
import NodeInspector from "./NodeInspector";

const VIEW_LABELS = {
  howItWorks: {
    label: "How It Works",
    caption: "Customer journey without jargon",
  },
  systemArchitecture: {
    label: "System Architecture",
    caption: "Components, protocols & status",
  },
  deviceParticipation: {
    label: "NetShare Node (Android)",
    caption: "Device consent & execution sandbox",
  },
};

export default function InsideTheProduct({ architecture, projectName }) {
  const prefersReducedMotion = useReducedMotion();
  const availableViews = Object.keys(architecture?.views || {});
  const initialViewKey = availableViews.includes("howItWorks")
    ? "howItWorks"
    : availableViews[0];

  const initialView = architecture?.views?.[initialViewKey];
  const [viewKey, setViewKey] = useState(initialViewKey);
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState(
    initialView?.steps?.[0]?.focusNode || initialView?.nodes?.[0]?.id || null
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentView = architecture?.views?.[viewKey] || initialView;
  const steps = useMemo(() => currentView?.steps || [], [currentView]);
  const safeStepIndex = stepIndex < steps.length ? stepIndex : 0;
  const activeStep = steps[safeStepIndex] || null;
  const nodesById = Object.fromEntries(
    (currentView?.nodes || []).map((n) => [n.id, n])
  );
  const inspectedNode =
    nodesById[selectedNodeId] ||
    nodesById[activeStep?.focusNode] ||
    currentView?.nodes?.[0] ||
    null;

  // Auto-advance walkthrough when user clicks Play
  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return undefined;

    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        const next = (prev + 1) % steps.length;
        const focus = steps[next]?.focusNode;
        if (focus) setSelectedNodeId(focus);
        return next;
      });
    }, prefersReducedMotion ? 5200 : 3800);

    return () => window.clearInterval(timer);
  }, [isPlaying, steps, prefersReducedMotion]);

  // Close fullscreen modal cleanly via Escape
  useEffect(() => {
    if (!isFullscreen) return undefined;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isFullscreen]);

  if (!architecture || !currentView) return null;

  const switchView = (nextKey) => {
    const nextView = architecture.views[nextKey];
    if (!nextView) return;
    setIsPlaying(false);
    setViewKey(nextKey);
    setStepIndex(0);
    setSelectedNodeId(
      nextView.steps?.[0]?.focusNode || nextView.nodes?.[0]?.id || null
    );
  };

  const goToStep = (nextIndex) => {
    if (!steps.length) return;
    const bounded = (nextIndex + steps.length) % steps.length;
    setIsPlaying(false);
    setStepIndex(bounded);
    const focus = steps[bounded]?.focusNode;
    if (focus) setSelectedNodeId(focus);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
    setSelectedNodeId(
      steps[0]?.focusNode || currentView.nodes?.[0]?.id || null
    );
  };

  const handleContainerKeyDown = (e) => {
    if (e.target.closest("input, textarea, select")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToStep(safeStepIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToStep(safeStepIndex - 1);
    }
  };

  const handleSelectNode = (nodeId) => {
    setIsPlaying(false);
    setSelectedNodeId(nodeId);
    const matchingStepIndex = steps.findIndex(
      (s) => s.focusNode === nodeId || s.activeNodes?.includes(nodeId)
    );
    if (matchingStepIndex >= 0) {
      setStepIndex(matchingStepIndex);
    }
  };

  // Distinct edge kinds present in this view for clean legend
  const usedEdgeKinds = Array.from(
    new Set((currentView.edges || []).map((edge) => edge.kind || "core"))
  );

  // Distinct non-implemented statuses present in this view
  const usedStatuses = Array.from(
    new Set((currentView.nodes || []).map((node) => node.status || "implemented"))
  );

  const renderInteractiveShell = (fullscreenMode) => (
    <div
      onKeyDown={handleContainerKeyDown}
      tabIndex={-1}
      className={`rounded-[20px] border border-[#242424] bg-[#0A0A0C] p-4 sm:p-6 lg:p-7 space-y-5 outline-none ${
        fullscreenMode ? "max-w-[1280px] mx-auto w-full" : ""
      }`}
    >
      {/* Top Toolbar: View Switcher + Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* View Tabs */}
        <div
          role="tablist"
          aria-label="Architecture visualization perspective"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-[14px] border border-[#242424] bg-[#050505] p-1"
        >
          {availableViews.map((key) => {
            const meta = VIEW_LABELS[key] || { label: key };
            const active = viewKey === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchView(key)}
                className={`rounded-[10px] px-3.5 py-2 text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? "bg-[#11151E] text-[#F5F5F5] border border-[#38BDF8]/40 shadow-sm"
                    : "text-[#A1A1AA] hover:text-[#F5F5F5] border border-transparent"
                }`}
              >
                {meta.label}
              </button>
            );
          })}
        </div>

        {/* Walkthrough & View Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => goToStep(safeStepIndex - 1)}
            disabled={steps.length <= 1}
            aria-label="Previous walkthrough step"
            className="inline-flex items-center gap-1 rounded-full border border-[#262B38] bg-[#11151E] px-3 py-1.5 text-xs font-medium text-[#D4D4D8] hover:border-[#38BDF8]/60 hover:text-white disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            disabled={steps.length <= 1}
            aria-label={isPlaying ? "Pause walkthrough" : "Play walkthrough"}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isPlaying
                ? "border-[#38BDF8] bg-[#38BDF8]/15 text-[#7DD3FC]"
                : "border-[#262B38] bg-[#11151E] text-[#F5F5F5] hover:border-[#38BDF8]/60"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Walkthrough</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => goToStep(safeStepIndex + 1)}
            disabled={steps.length <= 1}
            aria-label="Next walkthrough step"
            className="inline-flex items-center gap-1 rounded-full border border-[#262B38] bg-[#11151E] px-3 py-1.5 text-xs font-medium text-[#D4D4D8] hover:border-[#38BDF8]/60 hover:text-white disabled:opacity-40 transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset diagram walkthrough"
            className="inline-flex items-center gap-1 rounded-full border border-[#262B38] bg-[#11151E] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:border-white/25 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            aria-label={fullscreenMode ? "Exit fullscreen view" : "Expand architecture view"}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#262B38] bg-[#11151E] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:border-[#38BDF8]/60 hover:text-white transition-colors"
          >
            {fullscreenMode ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Exit</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* View Title & Legend */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/[0.06] pb-4">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F5]">
            {currentView.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
            {currentView.subtitle}
          </p>
        </div>

        {/* Compact Color Legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#A1A1AA]">
          {usedEdgeKinds.map((kind) => {
            const meta = EDGE_KIND_META[kind];
            if (!meta) return null;
            return (
              <span key={kind} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: meta.color }}
                />
                <span>{meta.label}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Interactive Diagram Canvas */}
      <ArchitectureCanvas
        view={currentView}
        activeStep={activeStep}
        selectedNodeId={inspectedNode?.id}
        onSelectNode={handleSelectNode}
        isFullscreen={fullscreenMode}
      />

      {/* Stepper Narrative + Single Component Inspector */}
      <div className="grid gap-5 lg:grid-cols-12 items-stretch">
        {/* Step-by-Step Walkthrough Card */}
        <div className="lg:col-span-5 rounded-[18px] border border-[#242834] bg-[#11151E] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                Step {safeStepIndex + 1} of {steps.length}
              </span>
              {activeStep?.subtitle && (
                <span className="text-[11px] text-[#71717A] truncate">
                  {activeStep.subtitle}
                </span>
              )}
            </div>

            {/* Progress Dots */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Walkthrough steps">
              {steps.map((step, idx) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => goToStep(idx)}
                  aria-label={`Jump to step ${idx + 1}: ${step.title}`}
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    idx === safeStepIndex
                      ? "bg-[#38BDF8]"
                      : idx < safeStepIndex
                      ? "bg-[#38BDF8]/40"
                      : "bg-[#262B38] hover:bg-[#3F475C]"
                  }`}
                />
              ))}
            </div>

            <h4 className="text-base sm:text-lg font-semibold text-[#F5F5F5]">
              {activeStep?.title}
            </h4>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              {activeStep?.description}
            </p>
          </div>

          {activeStep?.payloadExample && (
            <div className="rounded-[12px] border border-[#232734] bg-[#08090B] px-3.5 py-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#71717A] mb-1">
                <Info className="w-3 h-3 text-[#38BDF8]" />
                <span>Illustrative Flow Sample (Local Simulation)</span>
              </div>
              <p className="text-xs font-mono text-[#D4D4D8] break-words leading-relaxed">
                {activeStep.payloadExample}
              </p>
            </div>
          )}
        </div>

        {/* Focused Component Inspector */}
        <div className="lg:col-span-7">
          <NodeInspector
            node={inspectedNode}
            edges={currentView.edges}
            nodesById={nodesById}
            onSelectNode={handleSelectNode}
          />
        </div>
      </div>

      {/* Status Verification Legend Footer */}
      {usedStatuses.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[11px] text-[#71717A]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-[#A1A1AA]">Capability status:</span>
            {usedStatuses.map((status) => {
              const s = STATUS_META[status];
              if (!s) return null;
              return (
                <span key={status} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: s.dotColor }}
                  />
                  <span>{s.label}</span>
                </span>
              );
            })}
          </div>
          <span>Click any component or use ← / → arrow keys to trace {projectName}.</span>
        </div>
      )}
    </div>
  );

  return (
    <section
      aria-labelledby="inside-product-heading"
      className="space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            {architecture.summary.eyebrow}
          </p>
          <h2
            id="inside-product-heading"
            className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F5]"
          >
            Inside the Product
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
            Explore both the non-technical customer flow and the verified technical components behind {projectName}.
          </p>
        </div>
      </div>

      {/* Inline Interactive Shell */}
      {renderInteractiveShell(false)}

      {/* Fullscreen Architecture Modal */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} fullscreen architecture explorer`}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#050505]/95 backdrop-blur-md p-4 sm:p-6 lg:p-10"
        >
          <div className="max-w-[1280px] mx-auto mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#38BDF8]">
                Fullscreen Architecture View
              </p>
              <h3 className="text-lg sm:text-xl font-semibold text-[#F5F5F5]">
                {projectName}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex items-center gap-2 rounded-full border border-[#262B38] bg-[#11151E] px-4 py-2 text-xs sm:text-sm font-medium text-[#F5F5F5] hover:border-[#38BDF8]/60 transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Close (Esc)</span>
            </button>
          </div>
          {renderInteractiveShell(true)}
        </div>
      )}
    </section>
  );
}
