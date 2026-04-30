export const TESTIMONIAL_CATEGORIES = [
  { id: "Family", label: "FAMILY" },
  { id: "Divorce", label: "divorce" },
  { id: "Child Custody", label: "child custody" },
  { id: "Domestic Violence", label: "domestic violence" },
];

/** @type {Record<string, { text: string; name: string; subtitle: string }[]>} */
export const TESTIMONIALS_BY_CATEGORY = {
  Family: [
    {
      text: "Autumn Osbourne offered top-notch counsel and legal support during a difficult, high-conflict divorce. My family wouldn't be where we are today without her. The entire Deer Designer Family Law team — from Autumn to paralegals to office staff — consistently goes above and beyond for their clients. I can't recommend Autumn and Deer Designer Family Law enough. Thank you!",
      name: "Mary",
      subtitle: "Family Law Client",
    },
    {
      text: "We highly recommend the legal services of attorney Buckley. Attorney Buckley has represented us in a very difficult family issue and we have been more than satisfied. The firm is extremely knowledgeable about family law and has consistently conducted themselves with the utmost professionalism. We would not think of going into a courtroom without them.",
      name: "David and Pam",
      subtitle: "Family Law Clients",
    },
    {
      text: "Clear communication, steady guidance, and genuine care for our family’s outcome. We felt heard at every step and would recommend Deer Designer Family Law without hesitation.",
      name: "James L.",
      subtitle: "Family Law Client",
    },
  ],
  Divorce: [
    {
      text: "From the very first consultation, I knew I was in good hands. The team was compassionate, knowledgeable, and always kept me informed throughout the entire process. They fought hard for a fair outcome and I couldn't be more grateful.",
      name: "Jennifer T.",
      subtitle: "Divorce Client",
    },
    {
      text: "Going through a divorce is incredibly stressful, but this firm made the process as smooth as possible. Their expertise in high-asset divorces was invaluable, and they protected my financial interests at every turn.",
      name: "Robert M.",
      subtitle: "Divorce Client",
    },
  ],
  "Child Custody": [
    {
      text: "When it came to my children's future, I needed the best. Deer Designer Family Law delivered. They crafted a custody agreement that truly put my children first and helped us reach a solution that works for everyone.",
      name: "Sarah K.",
      subtitle: "Child Custody Client",
    },
    {
      text: "The attorneys here understood how important this case was to me. They were thorough, prepared, and genuinely cared about the outcome for my kids. I would recommend them to any parent facing a custody battle.",
      name: "Michael R.",
      subtitle: "Child Custody Client",
    },
  ],
  "Domestic Violence": [
    {
      text: "In the most vulnerable time of my life, this firm provided not just legal support but genuine compassion. They moved quickly to protect me and my children, and I felt safe and supported throughout the entire process.",
      name: "Anonymous",
      subtitle: "Domestic Violence Client",
    },
    {
      text: "I cannot thank the team enough for their swift action and unwavering support. They understood the urgency of my situation and made sure I was protected at every step. Truly exceptional advocates.",
      name: "Christine L.",
      subtitle: "Domestic Violence Client",
    },
  ],
};
