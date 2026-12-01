"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Any element (or ancestor) with data-track="event-name" reports a click.
// Extra data-track-* attributes become event properties, e.g.
// data-track-project="QR Menu" -> { project: "QR Menu" }.
export const ClickTracker = () => {
  useEffect(() => {
    const onClick = (event) => {
      const el = event.target instanceof Element ? event.target.closest("[data-track]") : null;
      if (!el) return;

      const properties = { page: window.location.pathname };
      for (const [key, value] of Object.entries(el.dataset)) {
        if (key === "track" || !key.startsWith("track")) continue;
        const name = key.slice(5);
        properties[name.charAt(0).toLowerCase() + name.slice(1)] = value;
      }
      track(el.dataset.track, properties);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
};
