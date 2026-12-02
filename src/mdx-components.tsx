import type { MDXComponents } from "mdx/types";
import Link from "next/link";

import { MdxPre } from "@/components/docs/mdx-pre";

const components: MDXComponents = {
  a: ({ href, ...props }) => <Link href={href ?? "#"} {...props} />,
  pre: MdxPre,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
