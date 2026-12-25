/**
 * @slashforms/embed: a tiny typed wrapper over the SlashForms loader
 * (form.slashforms.ai/embed.js). Loads the script once and exposes typed
 * helpers. For React, prefer @slashforms/react.
 */
export type EmbedMode = "inline" | "popup" | "drawer" | "button";
export type EmbedEvent = "ready" | "pageChange" | "submit" | "error" | "close";

export interface ModalOptions {
  form: string;
  origin?: string;
  variant?: "popup" | "drawer";
  side?: "left" | "right";
  autoClose?: number;
  keepSession?: boolean;
  title?: string;
  open?: "load" | "exit" | "scroll" | "time";
  openValue?: number;
  showOnce?: boolean;
  dataLayer?: boolean;
  /** Passed to the form, e.g. { lang: "es-ES" } or a prefill key. */
  params?: Record<string, string>;
}

export interface ButtonOptions extends ModalOptions {
  text?: string;
  color?: string;
  position?: "bottom-left" | "bottom-right";
}

export interface SlashFormsApi {
  (command: "scan"): void;
  (command: "popup" | "drawer", options: ModalOptions): void;
  (command: "button", options: ButtonOptions): void;
  (command: "closePopup"): void;
  (command: "destroy", element: HTMLElement): void;
  (command: "on" | "off", event: EmbedEvent, callback: (payload: unknown, info: unknown) => void): void;
  (command: string, ...args: unknown[]): void;
  q?: unknown[];
}

declare global {
  interface Window {
    SlashForms?: SlashFormsApi;
  }
}

const DEFAULT_ORIGIN = "https://form.slashforms.ai";

/** Loads embed.js once and resolves with the (queue-stubbed) API. */
export function loadSlashForms(origin: string = DEFAULT_ORIGIN): Promise<SlashFormsApi> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      reject(new Error("@slashforms/embed requires a browser environment"));
      return;
    }
    const w = window as Window;
    // GA-style command queue so calls before the script loads are replayed.
    if (!w.SlashForms) {
      const stub = ((...args: unknown[]) => {
        stub.q = stub.q || [];
        stub.q.push(args);
      }) as SlashFormsApi;
      w.SlashForms = stub;
    }
    const src = `${origin.replace(/\/+$/, "")}/embed.js`;
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve(w.SlashForms);
      return;
    }
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    script.onload = () => resolve(w.SlashForms as SlashFormsApi);
    script.onerror = () => {
      script.remove();
      reject(new Error("Failed to load SlashForms embed.js"));
    };
    document.head.appendChild(script);
  });
}

export const openPopup = (options: ModalOptions) => window.SlashForms?.("popup", options);
export const openDrawer = (options: ModalOptions) =>
  window.SlashForms?.("drawer", { ...options, variant: "drawer" });
export const closePopup = () => window.SlashForms?.("closePopup");
export const floatingButton = (options: ButtonOptions) => window.SlashForms?.("button", options);
export const on = (event: EmbedEvent, cb: (payload: unknown, info: unknown) => void) =>
  window.SlashForms?.("on", event, cb);
export const scan = () => window.SlashForms?.("scan");
