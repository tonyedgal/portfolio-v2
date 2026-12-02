import { cn } from "@/lib/utils";

import { CopyButton } from "./copy-button";

export const codeStyles =
  "min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-xs leading-6 [&_pre]:min-w-0 [&_pre]:overflow-x-auto [&_pre]:[scrollbar-width:none] [&_pre::-webkit-scrollbar]:hidden [&_pre]:text-xs [&_pre]:leading-6 [&_code]:font-mono [&_code]:[counter-reset:line] [&_.line]:whitespace-pre [&_.line]:before:mr-6 [&_.line]:before:inline-block [&_.line]:before:w-4 [&_.line]:before:text-right [&_.line]:before:text-[var(--code-muted)] [&_.line]:before:content-[counter(line)] [&_.line]:before:[counter-increment:line]";

export function CodeBlock({
  code,
  html,
  children,
  title,
  showCopy = true,
  className,
}: {
  code: string;
  html?: string;
  children?: React.ReactNode;
  title?: string;
  showCopy?: boolean;
  className?: string;
}) {
  return (
    <figure
      data-docs-code=""
      className={cn(
        "relative !m-0 w-full min-w-0 overflow-hidden rounded-lg bg-[var(--code-background)] text-[var(--code-foreground)] [color-scheme:var(--code-scheme)]",
        className,
      )}
    >
      {title ? (
        <figcaption className="!m-0 flex min-h-13 min-w-0 items-center border-b border-[var(--code-border)] bg-[var(--code-background)] py-2 pr-16 pl-4 font-mono text-xs text-[var(--code-muted)] [overflow-wrap:anywhere]">
          {title}
        </figcaption>
      ) : null}
      {showCopy ? (
        <div className="absolute top-3 right-3 z-10">
          <CopyButton
            value={code}
            label={title ? `Copy ${title}` : "Copy code"}
            className="text-[var(--code-muted)] hover:bg-[var(--code-hover)] hover:text-[var(--code-foreground)] focus-visible:outline-[var(--code-foreground)] [&_svg]:size-4"
          />
        </div>
      ) : null}
      {html ? (
        <div className={codeStyles} dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <div className={codeStyles}>{children}</div>
      )}
    </figure>
  );
}
