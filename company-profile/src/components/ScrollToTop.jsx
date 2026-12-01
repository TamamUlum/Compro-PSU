import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const scrollByKey = new Map();
const scrollByPath = new Map();

export default function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const currentRef = useRef({ key: location.key, pathname: location.pathname });

  // Aktifkan kontrol scroll manual agar SPA bisa memulihkan posisi scroll dengan akurat
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // Catat posisi scroll halaman aktif setiap kali pengguna menggulir
  useEffect(() => {
    currentRef.current = { key: location.key, pathname: location.pathname };

    const handleScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      scrollByKey.set(currentRef.current.key, y);
      scrollByPath.set(currentRef.current.pathname, y);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      handleScroll();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.key, location.pathname]);

  // Pulihkan posisi scroll saat POP (Back/Forward) atau tombol kembali dengan state.restoreScroll
  useEffect(() => {
    const shouldRestore =
      navigationType === "POP" || location.state?.restoreScroll === true;

    if (!shouldRestore) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return undefined;
    }

    const savedY =
      (navigationType === "POP" ? scrollByKey.get(location.key) : undefined) ??
      scrollByPath.get(location.pathname);

    if (typeof savedY !== "number" || savedY <= 0) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return undefined;
    }

    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 45; // ~750ms-1000ms cukup melewati PageLoader 350ms

    const tryRestore = () => {
      if (cancelled) return;
      const maxScrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      if (maxScrollable >= savedY - 4 || attempts >= maxAttempts) {
        window.scrollTo({ top: savedY, left: 0, behavior: "instant" });
        return;
      }

      attempts += 1;
      window.requestAnimationFrame(tryRestore);
    };

    const timer = window.setTimeout(() => {
      window.requestAnimationFrame(tryRestore);
    }, 30);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [location.key, location.pathname, location.state, navigationType]);

  return null;
}
