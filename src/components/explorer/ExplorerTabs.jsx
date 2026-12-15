import { useRef } from "react";

export default function ExplorerTabs({ tabs, activeTab, onChangeTab, accentColor }) {
  const tabRefs = useRef([]);

  const handleKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const targetTab = tabs[nextIndex];
      onChangeTab(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="sticky top-[72px] z-30 border-y border-[var(--border-subtle)] bg-[var(--nav-bg)] backdrop-blur-xl">
      <div className="container-studio">
        <div
          role="tablist"
          aria-label="Project explorer sections"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-1"
          style={{ scrollbarWidth: "none" }}
        >
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`explorer-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`explorer-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onChangeTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`relative shrink-0 whitespace-nowrap rounded-[10px] px-2.5 sm:px-3.5 py-2.5 text-[13px] sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 sm:inset-x-3 bottom-0 h-[2px] rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
