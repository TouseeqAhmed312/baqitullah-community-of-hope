import { createFileRoute } from "@tanstack/react-router";
import GalleryPage from "@/views/Gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Baqitullah Welfare Foundation" },
      { name: "description", content: "Photos from our programmes, events and community work." },
      { property: "og:title", content: "Gallery | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Photos from our programmes, events and community work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});
