import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/views/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Baqitullah Welfare Foundation | Building Brighter Futures" },
      { name: "description", content: "Baqitullah Welfare Foundation supports vulnerable children and families in Pakistan through education, healthcare, orphan care and community welfare initiatives." },
      { property: "og:title", content: "Baqitullah Welfare Foundation | Building Brighter Futures" },
      { property: "og:description", content: "Baqitullah Welfare Foundation supports vulnerable children and families in Pakistan through education, healthcare, orphan care and community welfare initiatives." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
