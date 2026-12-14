// DEMO CONTENT: editable sample news and events. These items are placeholders
// and do not represent real foundation announcements or events.

import type { NewsItem } from "@/components/NewsCard";

export const newsCategories = [
  "All",
  "News",
  "Events",
  "Announcements",
  "Community Updates",
];

export const newsItems: NewsItem[] = [
  {
    id: 1,
    date: "01 Dec 2026",
    category: "News",
    title: "Sample: Winter Support Drive Brings Warmth to Local Families",
    excerpt:
      "Volunteers prepared and distributed winter care packages for families in surrounding communities. This sample article shows how future updates will appear.",
    image:
      "https://images.pexels.com/photos/6995201/pexels-photo-6995201.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Volunteers preparing food packages for a charity distribution",
  },
  {
    id: 2,
    date: "18 Nov 2026",
    category: "Community Updates",
    title: "Sample: Evening Tutoring Program Continues to Grow",
    excerpt:
      "More children have joined the after-school tutoring sessions, with volunteer teachers giving extra time to reading and mathematics. Sample story for layout.",
    image:
      "https://images.pexels.com/photos/35745336/pexels-photo-35745336.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Teacher helping a schoolboy with writing at a desk",
  },
  {
    id: 3,
    date: "05 Nov 2026",
    category: "Events",
    title: "Sample: Community Health Awareness Day Planned",
    excerpt:
      "A free awareness day covering basic health checks and hygiene education is being planned for local families. Sample event announcement.",
    image:
      "https://images.pexels.com/photos/7465699/pexels-photo-7465699.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Healthcare worker with volunteers standing together in solidarity",
  },
  {
    id: 4,
    date: "24 Oct 2026",
    category: "Announcements",
    title: "Sample: Orphan Sponsorship Program Opens for New Supporters",
    excerpt:
      "The foundation is preparing to welcome new sponsors who wish to support an orphaned child's education, care and wellbeing. Sample announcement.",
    image:
      "https://images.pexels.com/photos/14235983/pexels-photo-14235983.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Smiling young girl in a classroom engaged in learning",
  },
  {
    id: 5,
    date: "10 Oct 2026",
    category: "News",
    title: "Sample: New Learning Materials Reach Classrooms",
    excerpt:
      "Books, stationery and learning aids were handed out to students at the start of the term. This sample item demonstrates the news layout.",
    image:
      "https://images.pexels.com/photos/1822387/pexels-photo-1822387.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Children focused on writing and learning in a classroom activity",
  },
  {
    id: 6,
    date: "28 Sep 2026",
    category: "Events",
    title: "Sample: Youth Sports Day Encourages Teamwork",
    excerpt:
      "Children took part in football matches and team games, celebrating effort, friendship and fair play. Sample event story.",
    image:
      "https://images.pexels.com/photos/8941639/pexels-photo-8941639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Children playing soccer on a sunny day, seen through the goal net",
  },
];

export const upcomingEvents = [
  {
    title: "Sample: Community Food Distribution Morning",
    date: "10 Jan 2027",
    description:
      "A planned food package distribution for families in need. Details will be confirmed closer to the date.",
  },
  {
    title: "Sample: Open Day for Prospective Sponsors",
    date: "24 Jan 2027",
    description:
      "An information session for community members interested in the orphan sponsorship program.",
  },
  {
    title: "Sample: Free Medical Check-up Camp",
    date: "07 Feb 2027",
    description:
      "Basic health screenings for children and families, subject to volunteer doctor availability.",
  },
];

export const previousEvents = [
  {
    title: "Sample: School Bag and Stationery Drive",
    date: "Aug 2026",
    description: "School supplies were prepared for children beginning the new academic year.",
  },
  {
    title: "Sample: Volunteer Orientation Gathering",
    date: "Jul 2026",
    description: "New volunteers met to learn about the foundation's mission and values.",
  },
];

export const announcements = [
  "All news items, events and statistics shown on this website are clearly labelled sample content for layout purposes.",
  "Official announcements will be published here once verified by the foundation.",
];
