import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/mdx/Callout";
import { CodeDiffViewer } from "@/components/mdx/CodeDiffViewer";
import { CommandBlock } from "@/components/mdx/CommandBlock";
import { LabSimulator } from "@/components/mdx/LabSimulator";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) =>
      href.startsWith("/") ? (
        <Link href={href} {...props} />
      ) : (
        <a href={href} {...props} />
      ),
    pre: (props) => <pre tabIndex={0} {...props} />,
    Callout,
    CodeDiffViewer,
    CommandBlock,
    LabSimulator,
  };
}
