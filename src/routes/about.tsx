import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/views/About";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Baqitullah Welfare Foundation" },
      { name: "description", content: "Learn about our mission, vision and values in caring for orphans and families." },
      { property: "og:title", content: "About Us | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Learn about our mission, vision and values in caring for orphans and families." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});
