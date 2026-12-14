import { createFileRoute } from "@tanstack/react-router";
import FacilitiesPage from "@/views/Facilities";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Our Facilities | Baqitullah Welfare Foundation" },
      { name: "description", content: "The facilities that support the children and families in our care." },
      { property: "og:title", content: "Our Facilities | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "The facilities that support the children and families in our care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FacilitiesPage,
});
