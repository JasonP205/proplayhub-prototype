import type { ToastType } from "./context";

let pushRef: ((type: ToastType, message: string) => void) | null = null;

export function bindToastPush(fn: typeof pushRef) {
  pushRef = fn;
}

function fire(type: ToastType, message: string) {
  pushRef?.(type, message);
}

export const pltoast = {
  success: (msg: string) => fire("success", msg),
  error: (msg: string) => fire("error", msg),
  warning: (msg: string) => fire("warning", msg),
  info: (msg: string) => fire("info", msg),
};
