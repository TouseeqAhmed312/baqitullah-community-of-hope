import { createFileRoute } from "@tanstack/react-router";
import TrackDonationPage from "@/views/TrackDonation";

export const Route = createFileRoute("/track-donation")({
  head: () => ({
    meta: [
      { title: "Track Your Donation | Baqitullah Welfare Foundation" },
      { name: "description", content: "Check the status of your donation using your receipt ID or phone number." },
      { property: "og:title", content: "Track Your Donation | Baqitullah Welfare Foundation" },
      { property: "og:description", content: "Check the status of your donation using your receipt ID or phone number." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrackDonationPage,
});
