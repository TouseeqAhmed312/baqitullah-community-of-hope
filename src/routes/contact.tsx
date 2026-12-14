import { createFileRoute } from "@tanstack/react-router";
import ContactPage from "@/views/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Baqitullah Welfare Foundation" },
      { name: "description", content: "Get in touch with Baqitullah Welfare Foundation." },
      { property: "og:title", content: "Contact Us | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Get in touch with Baqitullah Welfare Foundation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});
