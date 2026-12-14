// DEMO CONTENT: editable sample data. Replace descriptions and imagery
// with verified foundation information when available.

import type { Activity } from "@/components/ActivityCard";

export const activities: Activity[] = [
  {
    title: "Educational Activities",
    category: "Education",
    description:
      "After-school tutoring, school supplies, uniform support and study programs that keep vulnerable children learning and thriving in the classroom.",
    image:
      "https://images.pexels.com/photos/8618066/pexels-photo-8618066.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Schoolchildren reading and writing together in a bright classroom",
  },
  {
    title: "Health and Medical Activities",
    category: "Healthcare",
    description:
      "Medical camps, health screenings and access to basic treatment for children and families who cannot afford regular healthcare services.",
    image:
      "https://images.pexels.com/photos/7465697/pexels-photo-7465697.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Doctor and volunteers working together in a community health clinic",
  },
  {
    title: "Orphan Care and Sponsorship",
    category: "Orphan Care",
    description:
      "A sponsorship program providing orphaned children with shelter, nourishment, schooling and the steady care of people who believe in them.",
    image:
      "https://images.pexels.com/photos/11273200/pexels-photo-11273200.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Happy schoolchildren in uniform smiling and learning together",
  },
  {
    title: "Training and Skill Development",
    category: "Skills",
    description:
      "Vocational and skills training — from tailoring to computer literacy — that helps young people and widows earn a dignified, independent income.",
    image:
      "https://images.pexels.com/photos/38865329/pexels-photo-38865329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Women attending a sewing class for vocational skill development",
  },
  {
    title: "Community Welfare Projects",
    category: "Community",
    description:
      "Food distribution, clean water support and emergency relief for families facing hardship, delivered with dignity and respect.",
    image:
      "https://images.pexels.com/photos/6646952/pexels-photo-6646952.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Group of volunteers packing food and aid boxes during a charity drive",
  },
  {
    title: "Events and Awareness Programs",
    category: "Events",
    description:
      "Community gatherings, awareness sessions and youth programs that spread the values of compassion, education and shared responsibility.",
    image:
      "https://images.pexels.com/photos/9090746/pexels-photo-9090746.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "A volunteer guides a diverse group of children in an outdoor community activity",
  },
];

export const featuredActivities = activities.slice(0, 4);
