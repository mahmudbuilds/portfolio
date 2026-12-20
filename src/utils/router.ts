import { useCallback, useEffect, useState } from "react";

export type AppRoute = "/" | "/1" | "/2" | "/3" | "/4" | "/5" | "/concepts";

export const VALID_ROUTES: readonly AppRoute[] = [
  "/",
  "/1",
  "/2",
  "/3",
  "/4",
  "/5",
  "/concepts",
];

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  if (VALID_ROUTES.includes(cleaned as AppRoute)) {
    return cleaned as AppRoute;
  }
  return "/";
}

export function useAppRoute(initialPath?: string) {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window !== "undefined") {
      return normalizeRoute(window.location.pathname);
    }
    return normalizeRoute(initialPath ?? "/");
  });

  useEffect(() => {
    const handlePop = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  const navigate = useCallback(
    (next: AppRoute) => {
      if (next === route) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const apply = () => {
        if (typeof window !== "undefined") {
          window.history.pushState({}, "", next);
          setRoute(next);
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      };

      if (
        typeof document !== "undefined" &&
        "startViewTransition" in document &&
        typeof (document as Document & { startViewTransition?: (cb: () => void) => void })
          .startViewTransition === "function" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        (
          document as Document & { startViewTransition: (cb: () => void) => void }
        ).startViewTransition(apply);
      } else {
        apply();
      }
    },
    [route]
  );

  return { route, navigate };
}
