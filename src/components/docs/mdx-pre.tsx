import { Children, isValidElement, type ComponentProps, type ReactNode } from "react";

import { CodeBlock } from "./code-block";

function nodeText(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) =>
      isValidElement<{ children?: ReactNode }>(child) ? nodeText(child.props.children) : String(child),
    )
    .join("");
}

export function MdxPre({ children, ...props }: ComponentProps<"pre">) {
  return (
    <div className="max-w-3xl rounded-[calc(var(--radius)+var(--spacing))] border border-border bg-background p-1">
      <CodeBlock code={nodeText(children)}>
        <pre {...props}>{children}</pre>
      </CodeBlock>
    </div>
  );
}
