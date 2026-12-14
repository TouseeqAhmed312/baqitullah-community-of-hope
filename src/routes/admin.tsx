import { createFileRoute } from "@tanstack/react-router";
import AdminPage from "@/views/Admin";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | Baqitullah Welfare Foundation" },
      { name: "description", content: "Foundation admin dashboard for donation records." },
      { property: "og:title", content: "Admin Dashboard | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Foundation admin dashboard for donation records." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});
