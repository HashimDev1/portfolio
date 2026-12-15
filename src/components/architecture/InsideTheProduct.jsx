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
    caption: "Simple customer flow",
  },
  systemArchitecture: {
    label: "System Architecture",
    caption: "Technical components & protocols",
  },
  deviceParticipation: {
    label: "NetShare Node (Android)",
    caption: "Device consent & execution sandbox",
  },
};

export default function InsideTheProduct({
  architecture,
  projectName,
  accentColor = "var(--accent)",
}) {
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

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") setIsFullscreen(false);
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

  const usedEdgeKinds = Array.from(
    new Set((currentView.edges || []).map((edge) => edge.kind || "core"))
  );

  const usedStatuses = Array.from(
    new Set((currentView.nodes || []).map((node) => node.status || "implemented"))
  );

  const renderInteractiveShell = (fullscreenMode) => (
    <div
      onKeyDown={handleContainerKeyDown}
      tabIndex={-1}
      className={`rounded-[20px] border border-[var(--border-subtle)] bg-[var(--arch-shell-bg)] p-4 sm:p-6 space-y-5 outline-none ${
        fullscreenMode ? "max-w-[1280px] mx-auto w-full" : ""
      }`}
    >
      {/* Mode Switcher & Walkthrough Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Architecture view mode"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1"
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
                style={active ? { borderColor: accentColor } : undefined}
                className={`rounded-[9px] border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs"
                    : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {meta.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => goToStep(safeStepIndex - 1)}
            disabled={steps.length <= 1}
            aria-label="Previous walkthrough step"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            disabled={steps.length <= 1}
            aria-label={isPlaying ? "Pause walkthrough" : "Play walkthrough"}
            style={
              isPlaying
                ? { borderColor: accentColor, color: accentColor }
                : undefined
            }
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isPlaying
                ? "bg-[var(--bg-elevated)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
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
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] disabled:opacity-40 transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset diagram walkthrough"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            aria-label={fullscreenMode ? "Exit fullscreen view" : "Expand architecture view"}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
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

      {/* View Title & Flow Legend */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
            {currentView.title}
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {currentView.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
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

      {/* Desktop: Interactive Diagram (Left) + Component Explanation Side Panel (Right)
          Mobile: Interactive Flow (Top) + Step/Inspector Explanation (Bottom) */}
      <div className="grid gap-5 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 space-y-4">
          <ArchitectureCanvas
            view={currentView}
            activeStep={activeStep}
            selectedNodeId={inspectedNode?.id}
            onSelectNode={handleSelectNode}
            accentColor={accentColor}
            isFullscreen={fullscreenMode}
          />

          {/* Compact Walkthrough Bar */}
          <div className="rounded-[16px] border border-[var(--arch-border)] bg-[var(--arch-surface)] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                Step {safeStepIndex + 1} of {steps.length}
              </span>
              {activeStep?.subtitle && (
                <span className="text-xs text-[var(--text-muted)] truncate">
                  {activeStep.subtitle}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Walkthrough steps">
              {steps.map((step, idx) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => goToStep(idx)}
                  aria-label={`Jump to step ${idx + 1}: ${step.title}`}
                  style={
                    idx === safeStepIndex
                      ? { backgroundColor: accentColor }
                      : idx < safeStepIndex
                      ? { backgroundColor: accentColor, opacity: 0.45 }
                      : undefined
                  }
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    idx > safeStepIndex ? "bg-[var(--border-subtle)] hover:bg-[var(--border-strong)]" : ""
                  }`}
                />
              ))}
            </div>

            <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
              {activeStep?.title}
            </h4>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeStep?.description}
            </p>

            {activeStep?.payloadExample && (
              <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--arch-code-bg)] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  <Info className="w-3 h-3" style={{ color: accentColor }} />
                  <span>Illustrative Flow Sample (Local Simulation)</span>
                </div>
                <p className="text-xs font-mono text-[var(--arch-code-text)] break-words leading-relaxed">
                  {activeStep.payloadExample}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Focused Component Explanation Beside Visualization (Desktop) / Below (Mobile) */}
        <div className="lg:col-span-4">
          <NodeInspector
            node={inspectedNode}
            edges={currentView.edges}
            nodesById={nodesById}
            onSelectNode={handleSelectNode}
            accentColor={accentColor}
          />
        </div>
      </div>

      {/* Verification Status Legend */}
      {usedStatuses.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-[var(--text-secondary)]">
              Capability status:
            </span>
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
    <section aria-labelledby="inside-product-heading" className="space-y-5">
      <div>
        <h2
          id="inside-product-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
        >
          Interactive Architecture
        </h2>
        <p className="mt-2 max-w-2xl text-base text-[var(--text-secondary)]">
          Switch between the customer journey and verified technical implementation, then click any component to inspect its role.
        </p>
      </div>

      {renderInteractiveShell(false)}

      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} fullscreen architecture explorer`}
          className="fixed inset-0 z-50 overflow-y-auto bg-[var(--nav-bg)] backdrop-blur-md p-4 sm:p-6 lg:p-10"
        >
          <div className="max-w-[1280px] mx-auto mb-4 flex items-center justify-between gap-4">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                Fullscreen Architecture View
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {projectName}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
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
