import { createFileRoute } from "@tanstack/react-router";
import VolunteerPage from "@/views/Volunteer";

export const Route = createFileRoute("/volunteer")({
  head: () => ({
    meta: [
      { title: "Become a Volunteer | Baqitullah Welfare Foundation" },
      { name: "description", content: "Join our volunteers and help build brighter futures." },
      { property: "og:title", content: "Become a Volunteer | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Join our volunteers and help build brighter futures." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VolunteerPage,
});
