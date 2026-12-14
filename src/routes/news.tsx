import { createFileRoute } from "@tanstack/react-router";
import NewsPage from "@/views/News";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Events | Baqitullah Welfare Foundation" },
      { name: "description", content: "Latest news, updates and upcoming events from the foundation." },
      { property: "og:title", content: "News & Events | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Latest news, updates and upcoming events from the foundation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsPage,
});
