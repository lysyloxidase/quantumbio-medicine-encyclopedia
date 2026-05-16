import type { MDXComponents } from "mdx/types";
import { ClinicalRelevanceBox } from "@/components/content/ClinicalRelevanceBox";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ClinicalRelevanceBox,
    ...components
  };
}
