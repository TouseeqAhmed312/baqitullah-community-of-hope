import { createFileRoute } from "@tanstack/react-router";
import DonatePage from "@/views/Donate";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate Now | Baqitullah Welfare Foundation" },
      { name: "description", content: "Support vulnerable children and families with a donation." },
      { property: "og:title", content: "Donate Now | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Support vulnerable children and families with a donation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DonatePage,
});
