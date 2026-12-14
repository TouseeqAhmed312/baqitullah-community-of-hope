import { createFileRoute } from "@tanstack/react-router";
import AdmissionPage from "@/views/Admission";

export const Route = createFileRoute("/admission")({
  head: () => ({
    meta: [
      { title: "Apply for Admission | Baqitullah Welfare Foundation" },
      { name: "description", content: "Apply for admission to our care and education programmes." },
      { property: "og:title", content: "Apply for Admission | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Apply for admission to our care and education programmes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdmissionPage,
});
