import { useCallback, useEffect, useState } from "react";
import { RouterContext } from "./routerStore";

function getLocationSnapshot() {
  if (typeof window === "undefined") {
    return { pathname: "/", search: "", hash: "" };
  }
  const raw = window.location.pathname || "/";
  const pathname = raw.length > 1 && raw.endsWith("/") ? raw.slice(0, -1) : raw;
  return {
    pathname,
    search: window.location.search || "",
    hash: window.location.hash || "",
  };
}

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState(getLocationSnapshot);

  useEffect(() => {
    const handlePopState = () => {
      setLoc(getLocationSnapshot());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const [beforeHash, rawHash] = to.split("#");
    const [rawPath, rawSearch] = beforeHash.split("?");

    const targetPath = rawPath || "/";
    const normalizedPath =
      targetPath.length > 1 && targetPath.endsWith("/")
        ? targetPath.slice(0, -1)
        : targetPath;

    const searchPart = rawSearch ? `?${rawSearch}` : "";
    const hashPart = rawHash ? `#${rawHash}` : "";
    const fullTarget = `${normalizedPath}${searchPart}${hashPart}`;
    const currentFull =
      window.location.pathname + window.location.search + window.location.hash;

    if (currentFull !== fullTarget) {
      if (options.replace) {
        window.history.replaceState({}, "", fullTarget);
      } else {
        window.history.pushState({}, "", fullTarget);
      }
      setLoc({
        pathname: normalizedPath,
        search: searchPart,
        hash: hashPart,
      });
    }

    if (rawHash && !options.preserveScroll) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(rawHash);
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
    <RouterContext.Provider
      value={{
        pathname: loc.pathname,
        search: loc.search,
        hash: loc.hash,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}
