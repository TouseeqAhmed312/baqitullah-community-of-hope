import { createFileRoute } from "@tanstack/react-router";
import SponsorPage from "@/views/Sponsor";

export const Route = createFileRoute("/sponsor")({
  head: () => ({
    meta: [
      { title: "Sponsor an Orphan | Baqitullah Welfare Foundation" },
      { name: "description", content: "Sponsor an orphan’s education, care and wellbeing." },
      { property: "og:title", content: "Sponsor an Orphan | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Sponsor an orphan’s education, care and wellbeing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SponsorPage,
});
