import { useEffect } from "react";

/**
 * Menjaga header tabel (thead th) tetap menempel (sticky) saat halaman utama (window)
 * digulir, meskipun wrapper tabel menggunakan overflow-x: auto untuk scrolling horizontal.
 * Tidak menggunakan scroll container vertikal internal sehingga tinggi tabel mengikuti isi data.
 */
export default function useStickyTable(tableSelector = "table") {
  useEffect(() => {
    let rafId = null;

    const getStickyTopOffset = () => {
      const cmsTopbar = document.querySelector(".cms-topbar");
      if (cmsTopbar) {
        const style = window.getComputedStyle(cmsTopbar);
        if (style.position === "sticky" || style.position === "fixed") {
          return Math.max(0, cmsTopbar.getBoundingClientRect().bottom);
        }
      }

      const navbar = document.querySelector(".navbar");
      if (navbar) {
        const style = window.getComputedStyle(navbar);
        if (style.position === "fixed" || style.position === "sticky") {
          const rect = navbar.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            return Math.max(0, rect.bottom);
          }
        }
      }

      return 0;
    };

    const resetHeaderCells = (cells) => {
      cells.forEach((cell) => {
        if (cell.style.transform) cell.style.transform = "";
        if (cell.style.position) cell.style.position = "";
        if (cell.style.zIndex) cell.style.zIndex = "";
        if (cell.style.boxShadow) cell.style.boxShadow = "";
      });
    };

    const updateStickyHeaders = () => {
      rafId = null;
      const stickyTop = getStickyTopOffset();
      const tables = document.querySelectorAll(tableSelector);

      tables.forEach((table) => {
        const thead = table.querySelector("thead");
        if (!thead) return;

        const cells = thead.querySelectorAll("th");
        if (cells.length === 0) return;

        const theadStyle = window.getComputedStyle(thead);
        const theadRect = thead.getBoundingClientRect();
        if (
          theadStyle.display === "none" ||
          theadStyle.position === "absolute" ||
          theadRect.height <= 2
        ) {
          resetHeaderCells(cells);
          return;
        }

        const tableRect = table.getBoundingClientRect();
        const maxOffset = Math.max(0, tableRect.height - theadRect.height);

        if (
          tableRect.top < stickyTop &&
          tableRect.bottom > stickyTop + theadRect.height &&
          maxOffset > 0
        ) {
          const offset = Math.min(stickyTop - tableRect.top, maxOffset);
          const transformValue = `translate3d(0, ${offset}px, 0)`;

          cells.forEach((cell) => {
            cell.style.position = "relative";
            cell.style.zIndex = "3";
            cell.style.transform = transformValue;
            cell.style.boxShadow = "0 2px 6px rgba(15, 23, 42, 0.14)";
          });
        } else {
          resetHeaderCells(cells);
        }
      });
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateStickyHeaders);
    };

    updateStickyHeaders();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const observer = new MutationObserver(scheduleUpdate);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();

      const tables = document.querySelectorAll(tableSelector);
      tables.forEach((table) => {
        const cells = table.querySelectorAll("thead th");
        resetHeaderCells(cells);
      });
    };
  }, [tableSelector]);
}
