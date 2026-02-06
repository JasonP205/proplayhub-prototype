import { useEffect } from "react";
import { useToastContext } from "./context";
import { bindToastPush } from "./pltoast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconName } from "@fortawesome/fontawesome-svg-core";

const base =
  "min-w-[250px] rounded-full px-4 py-3 text-sm font-medium shadow-lg transition-all transform";

const styles = {
  success: "bg-white text-black",
  error: "bg-rose-500 text-white",
  warning: "bg-amber-500 text-white",
  info: "bg-sky-500 text-white",
};

const icons = {
  success: "check-circle",
  error: "times-circle",
  warning: "exclamation-triangle",
  info: "info-circle",
};

export default function PLToaster() {
  const { toasts, push } = useToastContext();

  useEffect(() => {
    bindToastPush(push);
  }, [push]);
  return (
    <div className="fixed top-10 left-1/2 transform -translate-x-1/2 z-10000">
      {toasts.map((t, index) => (
        <div
          key={t.id}
          className={`${base} ${styles[t.type]} z-${index} transition-all duration-500 ease-out ${
            t.isExiting
              ? "animate-out slide-out-to-top-100 duration-500 ease-in-out"
              : "animate-in slide-in-from-top duration-500 ease-out"
          }`}
          style={{
            transform: `translateY(0px)`,
            ...(t.isExiting
              ? {
                  animation: "slideOutUp 500ms ease-in-out forwards",
                }
              : undefined),
          }}
        >
          <div className="flex items-center gap-2 justify-center">
            <FontAwesomeIcon className={`${t.type === "success" ? "text-rose-500" : ""}`} icon={["fas", icons[t.type] as IconName]} />
            <span className="text-sm font-semibold">{t.message}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
