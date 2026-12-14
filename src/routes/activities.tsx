import { createFileRoute } from "@tanstack/react-router";
import ActivitiesPage from "@/views/Activities";

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Activities & Projects | Baqitullah Welfare Foundation" },
      { name: "description", content: "Education, healthcare, orphan care and community welfare projects we run." },
      { property: "og:title", content: "Activities & Projects | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Education, healthcare, orphan care and community welfare projects we run." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivitiesPage,
});
