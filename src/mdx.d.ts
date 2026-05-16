declare module "*.mdx" {
  import type { ComponentType } from "react";

  const MDXComponent: ComponentType<Record<string, unknown>>;
  export default MDXComponent;
}

declare module "3dmol" {
  interface Viewer {
    addModel(data: string, format: "pdb"): void;
    setStyle(selection: object, style: object): void;
    zoomTo(): void;
    render(): void;
  }

  const value: {
    createViewer(element: HTMLElement, config?: { backgroundColor?: string }): Viewer;
  };

  export default value;
}
