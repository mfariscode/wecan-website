"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Active only when the page is shown inside the CMS visual editor (?cms=1 inside an iframe).
 * Clicking an element marked with data-cms="collection:id" tells the CMS to open its edit panel.
 */
export default function EditBridge() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.parent === window) return;
    try {
      if (new URLSearchParams(location.search).get("cms") === "1") sessionStorage.setItem("cms-edit", "1");
      if (sessionStorage.getItem("cms-edit") !== "1") return;
    } catch {
      return;
    }

    window.parent.postMessage({ type: "cms-path", path: pathname }, "*");

    // Restore scroll after an editor-triggered reload.
    const y = Number(sessionStorage.getItem("cms-scroll") ?? 0);
    if (y) { sessionStorage.removeItem("cms-scroll"); setTimeout(() => window.scrollTo(0, y), 50); }
    const onMessage = (e: MessageEvent) => {
      if (e.source !== window.parent || e.data?.type !== "cms-reload") return;
      sessionStorage.setItem("cms-scroll", String(window.scrollY));
      location.reload();
    };
    window.addEventListener("message", onMessage);

    const style = document.createElement("style");
    style.textContent = `
      [data-cms]{cursor:pointer!important}
      [data-cms]:hover{outline:3px solid #2f5bff!important;outline-offset:3px;border-radius:6px}
      [data-cms].cms-sel{outline:3px solid #ff7a1a!important;outline-offset:3px;border-radius:6px}
    `;
    document.head.append(style);

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const el = target.closest<HTMLElement>("[data-cms]");
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (el) {
        e.preventDefault();
        e.stopPropagation();
        const [collection, id] = el.dataset.cms!.split(":");
        document.querySelectorAll(".cms-sel").forEach((n) => n.classList.remove("cms-sel"));
        el.classList.add("cms-sel");
        window.parent.postMessage({ type: "cms-edit", collection, id }, "*");
      } else if (link && link.origin !== location.origin) {
        e.preventDefault(); // keep the editor framed
      }
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("message", onMessage);
      style.remove();
    };
  }, [pathname]);

  return null;
}
