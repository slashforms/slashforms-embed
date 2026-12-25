/**
 * @slashforms/react: thin, StrictMode-safe React bindings over
 * @slashforms/embed. `<SlashFormsEmbed>` renders an inline form;
 * `useSlashForms()` opens popups/drawers imperatively.
 */
"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import {
  type EmbedEvent,
  type ModalOptions,
  loadSlashForms,
} from "@slashforms/embed";

export interface SlashFormsEmbedProps {
  /** The form's slug. */
  form: string;
  /** Classic forms auto-grow; pass "card" for the fixed one-question widget. */
  mode?: "inline" | "card";
  origin?: string;
  transparent?: boolean;
  minHeight?: number;
  title?: string;
  className?: string;
  style?: CSSProperties;
  /** Embed attributes such as data-lang or data-sf-param-email. */
  [attribute: `data-${string}`]: unknown;
}

export function SlashFormsEmbed({
  form,
  mode = "inline",
  origin,
  transparent,
  minHeight,
  title,
  className,
  style,
  ...attributes
}: SlashFormsEmbedProps) {
  const ref = useRef<HTMLDivElement>(null);
  // The loader reads these once, so a change needs a fresh element.
  const key = JSON.stringify([form, mode, origin, transparent, minHeight, title]);

  useEffect(() => {
    // Read now: React clears the ref before an unmount cleanup runs.
    const el = ref.current;
    let active = true;
    loadSlashForms(origin)
      .then((api) => {
        if (active) api("scan");
      })
      .catch(() => undefined);
    // StrictMode double-mounts: destroy on cleanup so the re-mount re-hydrates
    // exactly one iframe.
    return () => {
      active = false;
      if (el) window.SlashForms?.("destroy", el);
    };
  }, [key, origin]);

  return (
    <div
      key={key}
      {...attributes}
      ref={ref}
      // The loader styles .sf-embed; a className update must not drop it.
      className={className ? `sf-embed ${className}` : "sf-embed"}
      style={style}
      data-slashforms-form={form}
      data-mode={mode === "card" ? "card" : undefined}
      data-origin={origin}
      data-transparent={transparent ? "" : undefined}
      data-min-height={minHeight}
      data-title={title}
    />
  );
}

export function useSlashForms(origin?: string) {
  useEffect(() => {
    loadSlashForms(origin).catch(() => undefined);
  }, [origin]);

  return {
    openPopup: (options: ModalOptions) => window.SlashForms?.("popup", options),
    openDrawer: (options: ModalOptions) =>
      window.SlashForms?.("drawer", { ...options, variant: "drawer" }),
    close: () => window.SlashForms?.("closePopup"),
    on: (event: EmbedEvent, cb: (payload: unknown, info: unknown) => void) =>
      window.SlashForms?.("on", event, cb),
  };
}

export type { EmbedEvent, ModalOptions };
