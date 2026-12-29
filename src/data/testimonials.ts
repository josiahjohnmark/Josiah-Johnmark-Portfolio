/* ==========================================================================
   Client quotes. Only entries with approved: true are shown on the site.

   The drafts below are suggestions to send to each client: "Here's a short
   line I'd like to put on my site — edit it however you like, or write your
   own." When a client replies, replace the quote with their exact words,
   fill in their name and title, and set approved to true.
   ========================================================================== */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  project: string;
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Josiah understood the brand straight away. The site feels like the clothes: calm, sharp and a bit premium. Customers mention it.",
    name: "",
    role: "Founder, Dakar Dapper",
    project: "Dakar Dapper",
    approved: false,
  },
  {
    quote:
      "We needed one place for a community of 20,000 traders. Josiah made it clear and fast, and he was easy to work with from start to finish.",
    name: "USH Community",
    role: "Trading community",
    project: "USH Community",
    approved: true,
  },
  {
    quote:
      "He listened to what the foundation stands for and turned it into a site people trust. Simple to use, and it tells our story properly.",
    name: "Zubairu",
    role: "Zubairu Mustapha Foundation",
    project: "Zubairu Mustapha Foundation",
    approved: true,
  },
];

export const approvedTestimonials = testimonials.filter((t) => t.approved && t.name.trim());
