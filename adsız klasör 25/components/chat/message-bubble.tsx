import { ReactNode } from "react";
import clsx from "clsx";

interface MessageBubbleProps {
  role: "user" | "assistant";
  children: ReactNode;
}

export function MessageBubble({ role, children }: MessageBubbleProps) {
  const isAssistant = role === "assistant";

  return (
    <div
      className={clsx("flex w-full", {
        "justify-end": !isAssistant,
        "justify-start": isAssistant
      })}
    >
      <div
        className={clsx(
          "max-w-3xl rounded-2xl px-5 py-4 text-sm leading-relaxed shadow-lg shadow-slate-950/30",
          isAssistant
            ? "bg-slate-800/90 text-slate-100 ring-1 ring-slate-700/80"
            : "bg-emerald-500 text-emerald-950"
        )}
      >
        {children}
      </div>
    </div>
  );
}
