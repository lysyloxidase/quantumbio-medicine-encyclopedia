import { ROSPartitioningViz } from "@/components/interactive/ROSPartitioningViz";

export default function RadicalPairRosPlayground() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Playground</p>
        <h1>ROS partitioning simulation</h1>
      </header>
      <ROSPartitioningViz />
    </main>
  );
}
