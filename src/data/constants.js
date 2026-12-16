export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Products", href: "/products" },
  { label: "Process", href: "/#process" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/#contact" },
];

// Each service has its own page at /services/<slug>.
// `quoteOption` is the option preselected in the quote form on that page; it
// must match one of the QUOTE_OPTIONS below ("" preselects nothing).
// `prices` are starting prices, shown as "from".
export const SERVICES = [
  {
    slug: "ai-automation",
    name: "AI Automation",
    summary: "AI agents that answer customers, find leads and send follow-ups.",
    desc: "We set up AI agents that do the repetitive work for you: replying to customers on WhatsApp, finding new leads and sending follow-up emails, in your business's own tone.",
    quoteOption: "WhatsApp agent",
    prices: [
      { label: "WhatsApp customer reply agent", price: "From GH₵2,000 setup + GH₵500/month" },
      { label: "Lead finding", price: "Quoted per project" },
      { label: "Email automation", price: "Quoted per project" },
    ],
    includes: [
      "A WhatsApp agent that replies to customers day and night, in your business's own tone",
      "Replies that understand Ghanaian language mixed into chats",
      "Follow-ups sent to customers who asked but did not buy",
      "A hand-over to you or your staff when a customer needs a person",
      "Lead finding: lists of businesses or people likely to need what you sell",
      "Email automation for enquiries, reminders and follow-ups",
      "Set-up, testing with your real customer questions, and monthly support",
    ],
    goodFor: [
      "Businesses that get more WhatsApp messages than they can answer",
      "Shops and service providers that lose customers to slow replies",
      "Teams that spend hours on the same questions and follow-ups",
    ],
  },
  {
    slug: "software",
    name: "Software",
    summary: "Web apps and business systems built around how you work.",
    desc: "Web apps and business systems built for the way your business actually runs, such as bookings, stock, records and staff tools, so you can stop juggling spreadsheets and notebooks.",
    quoteOption: "Web app or business system",
    prices: [{ label: "Web apps and business systems", price: "Quoted per project" }],
    includes: [
      "A walk-through of how your business runs today, before anything is built",
      "A system designed around your process, which you approve first",
      "Logins for you and your staff, with the right access for each person",
      "Works in the browser on phones and laptops, with nothing to install",
      "Your data stored securely, with backups",
      "Training for your team and support after launch",
    ],
    goodFor: [
      "Businesses running on spreadsheets, notebooks and WhatsApp groups",
      "Bookings, stock, sales, records or staff management",
      "Organisations that need a member or customer portal",
    ],
  },
  {
    slug: "business-websites",
    name: "Business Websites",
    summary: "Who you are, what you sell and how to reach you.",
    desc: "A site that says who you are, what you sell and how to reach you, with a WhatsApp button so customers can message you straight from their phone.",
    quoteOption: "Business website",
    prices: [
      { label: "Business website", price: "From GH₵2,500" },
      { label: "Organisation or church website", price: "From GH₵3,500" },
    ],
    includes: [
      "The pages your business needs, such as home, about, services and contact",
      "A WhatsApp button and click-to-call on every page",
      "Your location on a map, with directions",
      "A layout that works properly on phones, tablets and laptops",
      "HTTPS, secure hosting and regular backups",
      "Page titles and descriptions set up for Google",
    ],
    goodFor: [
      "Shops, salons, restaurants and other local businesses",
      "Service providers such as consultants, cleaners and mechanics",
      "Schools, churches and organisations that need a public page",
    ],
  },
  {
    slug: "ecommerce-stores",
    name: "E-commerce Stores",
    summary: "Sell your products online and take payment.",
    desc: "An online shop with your products, prices and online payment, and a simple way for you to add and change products yourself.",
    quoteOption: "Online store",
    includes: [
      "Product pages with photos, prices and descriptions",
      "A cart and checkout with online payment",
      "A dashboard where you add, edit and remove products yourself",
      "Order notifications, so you know when someone buys",
      "A phone-first layout, since most buyers will shop from a phone",
      "HTTPS, so customers can pay safely",
    ],
    goodFor: [
      "Shops that sell on Instagram or WhatsApp and want a proper store",
      "Businesses selling to customers outside their area",
      "Anyone with more products than fit on a flyer",
    ],
  },
  {
    slug: "portfolio-websites",
    name: "Personal Brand Websites",
    summary: "Show your work and let clients contact you.",
    desc: "A clean site that shows your work, your past projects and how to contact you.",
    quoteOption: "Personal brand website",
    prices: [{ label: "Personal brand website", price: "From GH₵1,500" }],
    includes: [
      "A gallery or project pages for your best work",
      "An about section with your background and skills",
      "A contact form and WhatsApp button",
      "Links to your social media",
      "An optional blog, if you want to write",
      "A layout that works on phones and laptops",
    ],
    goodFor: [
      "Photographers, designers and artists",
      "Freelancers and consultants",
      "Professionals applying for jobs or contracts",
    ],
  },
  {
    slug: "landing-pages",
    name: "Landing Pages",
    summary: "One page, one goal: a call, a sign-up or a sale.",
    desc: "One page for one product or campaign, with one clear action: call, sign up or buy.",
    quoteOption: "Landing page",
    includes: [
      "A single page built around one offer or event",
      "One clear action: call, WhatsApp, sign up or buy",
      "A form that sends sign-ups straight to you",
      "Fast loading, so people arriving from ads don't leave",
      "Click tracking, so you can see how many people tap the button",
      "A phone-first layout",
    ],
    goodFor: [
      "Product launches and promotions",
      "Events, programmes and registrations",
      "Facebook, Instagram or Google ads that need a page to point to",
    ],
  },
  {
    slug: "website-redesign",
    name: "Website Redesign",
    summary: "Fix a site that is slow, dated or hard to use.",
    desc: "Already have a site that is slow or hard to use on a phone? We rebuild it so it loads quickly and works properly.",
    quoteOption: "Website redesign",
    includes: [
      "A review of what isn't working on your current site",
      "A new design that you approve before we build",
      "Faster loading and a proper phone layout",
      "Your existing content moved across and updated where needed",
      "Your domain kept, so your web address doesn't change",
      "HTTPS and backups set up",
    ],
    goodFor: [
      "Sites that look broken or tiny on a phone",
      "Sites that take too long to load",
      "Sites you can no longer update yourself",
    ],
  },
  {
    slug: "seo-optimization",
    name: "SEO",
    summary: "Help people searching on Google find you.",
    desc: "We set up what Google looks at, such as page titles, descriptions, speed and structure, so people searching for what you sell can find you.",
    quoteOption: "SEO setup",
    prices: [
      { label: "SEO setup", price: "From GH₵1,000" },
      { label: "Monthly SEO", price: "From GH₵1,000/month" },
    ],
    includes: [
      "Page titles and descriptions written around what your customers search for",
      "Speed improvements, which Google takes into account",
      "A clean page structure with proper headings",
      "Image descriptions (alt text) on every picture",
    ],
    goodFor: [
      "Businesses with a website that nobody finds",
      "New sites that need a good start on Google",
      "Local businesses that want to show up in nearby searches",
    ],
  },
  {
    slug: "safe-ai-training",
    name: "Safe AI Training",
    summary: "Learn to use AI tools well, without risking your data.",
    desc: "Practical training on using ChatGPT, Claude, Gemini and other AI tools to save time at work, without leaking customer data or trusting wrong answers.",
    quoteOption: "",
    prices: [
      { label: "One-on-one session", price: "From GH₵150" },
      { label: "Group masterclass", price: "From GH₵80 per person" },
      { label: "Business workshop", price: "From GH₵2,000" },
    ],
    includes: [
      "Hands-on practice with the AI tools you will actually use",
      "What is safe to type into an AI tool, and what never is",
      "How to check AI answers before you rely on them",
      "Ready-to-use prompts for writing, customer replies and admin",
      "How to spot AI scams and fake content",
      "Sessions in person in Accra or online",
    ],
    goodFor: [
      "Business owners who want to save hours every week",
      "Teams starting to use AI at work who need clear rules",
      "Students and professionals who want a practical start",
    ],
  },
];

// The "What we do" section on the home page. `page` is a service page slug.
export const SERVICE_GROUPS = [
  {
    title: "AI Automation",
    page: "ai-automation",
    blurb: "AI agents that do the repetitive work for you.",
    items: [
      { name: "WhatsApp customer reply agent", price: "From GH₵2,000 setup + GH₵500/month" },
      { name: "Lead finding" },
      { name: "Email automation" },
    ],
  },
  {
    title: "Software",
    page: "software",
    blurb: "Systems built around how your business runs.",
    items: [{ name: "Web apps and business systems", price: "Quoted per project" }],
  },
  {
    title: "Websites",
    page: "business-websites",
    blurb: "Sites that work on a phone and bring in enquiries.",
    items: [
      { name: "Business website", price: "From GH₵2,500", page: "business-websites" },
      { name: "Personal brand website", price: "From GH₵1,500", page: "portfolio-websites" },
      { name: "Organisation or church website", price: "From GH₵3,500", page: "business-websites" },
      { name: "Online stores", page: "ecommerce-stores" },
      { name: "Landing pages", page: "landing-pages" },
      { name: "Redesigns", page: "website-redesign" },
    ],
  },
  {
    title: "SEO",
    page: "seo-optimization",
    blurb: "Get found when people search Google for what you sell.",
    items: [
      { name: "SEO setup", price: "From GH₵1,000" },
      { name: "Monthly SEO", price: "From GH₵1,000/month" },
    ],
  },
  {
    title: "Safe AI Training",
    page: "safe-ai-training",
    blurb: "Use AI tools well, without risking your data.",
    items: [
      { name: "One-on-one", price: "From GH₵150" },
      { name: "Group masterclass", price: "From GH₵80 per person" },
      { name: "Business workshops", price: "From GH₵2,000" },
    ],
  },
];

// Options in the quote form's "Service needed" dropdown, grouped.
export const QUOTE_OPTIONS = [
  { group: "AI Automation", options: ["WhatsApp agent", "Lead finding", "Email automation"] },
  { group: "Software", options: ["Web app or business system"] },
  {
    group: "Websites",
    options: [
      "Business website",
      "Personal brand website",
      "Organisation or church website",
      "Online store",
      "Landing page",
      "Website redesign",
    ],
  },
  { group: "SEO", options: ["SEO setup", "Monthly SEO"] },
  {
    group: "Safe AI Training",
    options: ["One-on-one AI training", "Group AI masterclass", "Business AI workshop"],
  },
  { group: "Other", options: ["Something else"] },
];

export const INCLUDES = [
  {
    title: "Built for phones first",
    desc: "Most of your customers will visit from a phone, so we design for that screen first.",
  },
  {
    title: "Quick to load",
    desc: "Compressed images and lean code, so pages open quickly even on mobile data.",
  },
  {
    title: "Secure, with backups",
    desc: "HTTPS (the padlock in the browser), secure hosting and regular backups.",
  },
  {
    title: "A clear next step",
    desc: "Every page tells the visitor what to do next: call, send a WhatsApp message or buy.",
  },
];

export const TRUST_POINTS = [
  "Reply within 24 hours",
  "You approve the design first",
  "Built and supported in Accra",
];

export const PROCESS = [
  {
    num: "01",
    title: "Talk",
    desc: "We talk on WhatsApp or a call about your business, your customers and what the site needs to do.",
  },
  {
    num: "02",
    title: "Design",
    desc: "You see and approve the design before we write any code.",
  },
  {
    num: "03",
    title: "Build",
    desc: "We build it, then test it on phones and laptops in different browsers.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "We put it live, hand everything over to you, and stay available for support after launch.",
  },
];

// Our method, shown in the About section.
export const METHOD = [
  { title: "Discover", desc: "We learn how your business runs and where time or customers are being lost." },
  { title: "Build", desc: "We design it, you approve it, then we build and test it." },
  { title: "Automate", desc: "Repetitive work, like replies and follow-ups, goes to AI that works around the clock." },
  { title: "Grow", desc: "We stay on to support, improve and help more customers find you." },
];

// Founder photo for the About section. To use your photo, put it in
// public/ (e.g. public/about/zackman.jpg) and set this to "/about/zackman.jpg".
// While it is empty, a placeholder is shown.
export const FOUNDER_PHOTO = "";

export const WHATSAPP_URL = "https://wa.me/233202457446";

export const CONTACT_METHODS = [
  { type: "whatsapp", label: "WhatsApp", value: "020 245 7446", href: WHATSAPP_URL },
  { type: "phone", label: "Call or SMS", value: "054 944 0550", href: "tel:+233549440550" },
  { type: "email", label: "Email", value: "codecraftgh1@gmail.com", href: "mailto:codecraftgh1@gmail.com" },
];

// Social profile links shown in the footer.
export const SOCIAL_LINKS = {
  facebook: "https://web.facebook.com/profile.php?id=61572096340850",
  instagram: "https://www.instagram.com/justcodecraft/",
  // TODO: replace the X and LinkedIn URLs below with your real profile URLs.
  x: "https://twitter.com/CodeCraft",
  linkedin: "https://linkedin.com/company/CodeCraft",
  tiktok: "https://www.tiktok.com/@justCodeCraft",
};

// Blog posts kept published (still reachable at /blog/<id>) but not listed
// on the home page.
export const BLOG_HIDDEN_FROM_HOME = [
  "482747d0-8bcf-4e60-a460-ab6ae3617fce", // LEARN APIS TODAY
  "5fa27204-59c5-4214-8feb-255ab3bb1116", // EID MUBARAK WISHES TO ALL MY MUSLIM BROTHER AND SISTERS
];
