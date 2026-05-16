import { Quiz } from "@/components/content/Quiz";
import { applicationSlugs, foundationSlugs, slugToQuizTopic } from "@/lib/data";

export function generateStaticParams() {
  return [...foundationSlugs, ...applicationSlugs].map((topic) => ({ topic }));
}

export default async function QuizTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;

  return (
    <main className="page-shell">
      <Quiz topic={slugToQuizTopic(topic)} />
    </main>
  );
}
