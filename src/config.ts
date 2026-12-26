/** Everything you are likely to change as Ubyss opens up lives in this file. */

export const SITE = {
  name: "Ubyss",
  description: "Build AI workflows from the models, apps and agents you already use. See what every step costs, and approve what matters.",
};

/** Prices a month in dollars. Team covers three people; `extraSeat` is each one more. */
export const PRICES = { plus: 10, team: 30, extraSeat: 10 };

export const NAV = [
  { name: "Product", href: "/product" },
  { name: "Workflows", href: "/workflows" },
  { name: "Connections", href: "/connections" },
  { name: "Use cases", href: "/use-cases" },
  { name: "Developers", href: "/developers" },
  { name: "Pricing", href: "/pricing" },
  { name: "Security", href: "/security" },
  { name: "Docs", href: "/docs" },
];

export const FOOTER = [
  { title: "Ubyss", links: [{ name: "Product", href: "/product" }, { name: "Workflows", href: "/workflows" }, { name: "Connections", href: "/connections" }, { name: "Pricing", href: "/pricing" }] },
  { title: "See it at work", links: [{ name: "Use cases", href: "/use-cases" }, { name: "Developers", href: "/developers" }, { name: "Get Ubyss", href: "/get" }] },
  { title: "Run it", links: [{ name: "Docs", href: "/docs" }, { name: "Security", href: "/security" }, { name: "Privacy", href: "/privacy" }, { name: "Terms", href: "/terms" }] },
];

/** What a visitor reads when they reach for something that is not ready. */
export const SOON = {
  invite: { title: "Invites open soon", text: "We can’t take names yet, so your email was not sent or saved. Please try again in a little while.", link: { name: "See what Ubyss does", href: "/product" } },
  access: { title: "Requests open soon", text: "Running your own Ubyss needs our permission, and the form to ask for it isn’t ready. The setup guide is open to read now.", link: { name: "Read the setup guide", href: "/docs/quick-start" } },
  desktop: { title: "The desktop app is on its way", text: "It works, but there is no installer to download yet.", link: { name: "See what Ubyss does", href: "/product" } },
  phone: { title: "The phone app is on its way", text: "An early version is running on Android and iPhone. It isn’t in the app stores yet.", link: { name: "See what Ubyss does", href: "/product" } },
} as const;
export type SoonTopic = keyof typeof SOON;
