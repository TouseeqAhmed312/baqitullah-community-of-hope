// Central design tokens and editable placeholder site data.
// Replace placeholder contact details when official information is supplied.

export const site = {
  name: "Baqitullah Welfare Foundation",
  shortName: "BWF",
  tagline: "Building Brighter Futures, One Life at a Time",
  // PLACEHOLDER contact details — replace with official information
  phone: { display: "+92 000 0000000", href: "tel:+920000000000" },
  whatsapp: { display: "+92 000 0000000", href: "https://wa.me/920000000000" },
  // Set to true once the phone, email, WhatsApp and address above are the official, confirmed details.
  contactConfirmed: false,
  // Google Maps embed URL for the verified office location. Leave empty until confirmed.
  mapEmbedUrl: "",
  email: { display: "info@bwfoundation.org", href: "mailto:info@bwfoundation.org" },
  address: {
    line1: "Office Address (Placeholder)",
    line2: "Street / District, Pakistan",
  },
  officeHours: [
    { days: "Monday – Friday", time: "9:00 AM – 5:00 PM" },
    { days: "Saturday", time: "9:00 AM – 1:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  socials: [
    { name: "Facebook", href: "#", key: "facebook" },
    { name: "Instagram", href: "#", key: "instagram" },
    { name: "YouTube", href: "#", key: "youtube" },
    { name: "WhatsApp", href: "#", key: "whatsapp" },
  ] as { name: string; href: string; key: string }[],
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Activities", to: "/activities" },
  { label: "Facilities", to: "/facilities" },
  { label: "Gallery", to: "/gallery" },
  { label: "News", to: "/news" },
  { label: "Contact", to: "/contact" },
  { label: "Track Your Donation", to: "/track-donation" },
];
