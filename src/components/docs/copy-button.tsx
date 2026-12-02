"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

const messages = { idle: "", copied: "Copied", failed: "Copy failed. Select and copy the code." };

export function CopyButton({
  value,
  label = "Copy code",
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [state, setState] = useState<keyof typeof messages>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1500);
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={copy}
      className={cn(
        "inline-flex h-7 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md p-1.5 text-xs font-medium text-muted-foreground transition-[background-color,color,scale] duration-150 ease-out hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.96]",
        className,
      )}
    >
      {state === "copied" ? (
        <Check className="size-3.5" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      {/* the result shows beside the icon and is announced, since the button's own name stays "Copy code" */}
      <span role="status" className={state === "idle" ? "sr-only" : undefined}>
        {state === "failed" ? "Copy failed" : messages[state]}
      </span>
    </button>
  );
}
