export const site = {
  name: "Ronald Wen",
  role: "Product designer & engineer",
  location: "San Francisco, CA",
  url: "https://ronaldwen.vercel.app",

  /** What you're up to right now. Shown at the top of the home page. */
  now: "Shipping Chora, studying at UC Irvine",

  /** The one line someone remembers after they close the tab. */
  positioning:
    "I design products people reach for every day, then build them so I can watch them get used.",

  intro: [
    "I'm a Computer Science and Informatics student at UC Irvine who designs the whole experience: who it's for, what it should feel like, and the small decisions that decide whether someone comes back.",
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/ronaldwen/",
    resume: "/Ronald_Wen_Resume.pdf",
    github: "https://github.com/ronaldw07",
    email: "ronaldwen10@gmail.com",
  },
} as const;

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#open-source", label: "Open source" },
] as const;
