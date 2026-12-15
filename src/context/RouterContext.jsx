import { useCallback, useEffect, useState } from "react";
import { RouterContext } from "./routerStore";

function getNormalizedPath() {
  const path = window.location.pathname || "/";
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

export function RouterProvider({ children }) {
  const [pathname, setPathname] = useState(getNormalizedPath);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(getNormalizedPath());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const [rawPath, hashPart] = to.split("#");
    const targetPath = rawPath || "/";
    const normalized =
      targetPath.length > 1 && targetPath.endsWith("/")
        ? targetPath.slice(0, -1)
        : targetPath;

    const fullTarget = hashPart ? `${normalized}#${hashPart}` : normalized;

    if (window.location.pathname + window.location.hash !== fullTarget) {
      window.history.pushState({}, "", fullTarget);
      setPathname(normalized);
    }

    if (hashPart) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, options.delay ?? 60);
      });
    } else if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
