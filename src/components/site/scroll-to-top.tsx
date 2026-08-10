import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Mirrors the router's scroll restoration: new page => top of the page. */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
