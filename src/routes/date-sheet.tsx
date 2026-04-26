import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/date-sheet")({
  head: () => ({
    meta: [
      { title: "Exam Date Sheet — Saint Mary's School" },
      { name: "description", content: "Latest examination schedules for Pre-Board, Term and Annual exams." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="Examinations" title="Exam Date Sheet" description="Schedules for upcoming examinations." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Date Sheet" }]}>
      <Prose><p>Date sheets are released ahead of every examination cycle.</p></Prose>
    </SimplePage>
  ),
});
