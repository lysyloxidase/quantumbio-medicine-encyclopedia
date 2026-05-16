import type { MDXComponents } from "mdx/types";
import { Citation } from "@/components/content/Citation";
import { ClinicalRelevanceBox } from "@/components/content/ClinicalRelevanceBox";
import { EquationCard } from "@/components/content/EquationCard";
import { TierBadge } from "@/components/content/TierBadge";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Citation,
    ClinicalRelevanceBox,
    EquationCard,
    TierBadge,
    ...components
  };
}
