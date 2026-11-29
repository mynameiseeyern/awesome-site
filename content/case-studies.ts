// Long-form case studies, one per /work/<slug> page. Content ported from the Framer site
// (polite-card-224334.framer.app) and tidied; images still point at Framer's CDN until
// `npm run assets` copies them into public/work/.

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "numbered"; items: string[] }
  | { type: "figure"; src: string; alt: string; caption?: string; width: number; height: number }
  | { type: "shots"; dir: string; items: [file: string, label: string][]; alt: string; caption?: string; ratio?: string } // individual screens exported from Figma, laid out on the plate
  | { type: "note"; text: string } // handwritten aside
  | { type: "process" } // Chameleon's "creating a new brand" diagram, components/BrandProcess.tsx
  | { type: "video"; src: string; title: string; caption?: string } // Loom embed, 16:9
  | { type: "picasso" } // live Picasso showcase, components/PicassoShowcase.tsx
  | { type: "code"; text: string; caption?: string } // monospace block
  | { type: "links"; items: { label: string; href: string }[] } // external links, e.g. a live demo
  | { type: "screens"; text: string } // dashed slot for screens still to be added, like the peek panel's
  | { type: "diagram"; name: "blueprint" | "mids" | "failures" | "passcodes" | "patients" | "loop" | "ladder" | "stack" | "access" } // components/HealthDiagrams.tsx, components/DibbyDiagrams.tsx
  | { type: "decision"; problem: string; chose: string; why: string; instead?: string }; // one design call, stated plainly

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  duration: string;
  squad: string;
  role: string;
  cover?: { src: string; width: number; height: number; alt: string }; // omit until screens are added
  summary: string;
  impact: string[];
  body: Block[];
  // The bag label: how specialty coffee describes a lot, borrowed for a project.
  label: {
    origin: string; // where it was made
    producer: string; // who made it
    lot: string; // catalogue number
    process: string; // how it was made (the coffee "washed / natural")
    varietal: string; // what kind of work
    altitude: string; // the scale it operates at
    harvest: string; // when
    roast: string; // how far it got: shipped, in production, prototype
  };
  notes: [string, string, string]; // tasting notes: what the work leaves behind
  blend: { research: number; systems: number; ui: number; code: number }; // percentages, sum to 100
  recipe: { k: string; v: string }[]; // brew guide
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "dibby",
    title: "Dibby",
    subtitle: "Group plans that actually happen, taken from an idea to the App Store on my own",
    date: "2026",
    duration: "October 2026 to now, web live, iOS in TestFlight",
    squad: "Just me: product, design, code, brand and launch",
    role: "Founder, designer and engineer",
    cover: {
      src: "/work/dibby/cover.webp",
      width: 1600,
      height: 1000,
      alt: "Three screens from the Dibby iOS app: the welcome screen with Dibby waving, the where are we going step, and the crew voting on three dumpling spots",
    },
    summary:
      "Every group chat has a \"we should catch up\" that never turns into a day, a place and a list of who's coming. Dibby is my own product for that gap: make a plan in a few taps, drop one link in the chat, and your mates vote and say they're in without an app or an account. I took it from a hackathon idea to a live web app and an iOS beta in under two months, doing the research, product calls, design system, brand, code and launch myself.",
    label: {
      origin: "Artarmon, Sydney, nights and weekends",
      producer: "Ee, on my own",
      lot: "No. 07",
      process: "Shipped every week, from the group chat back",
      varietal: "Consumer social, web and native",
      altitude: "Uni students and Gen Z, Sydney first",
      harvest: "2026, ongoing",
      roast: "Live on the web, iOS in TestFlight",
    },
    notes: ["No app to join", "One question a screen", "Free, all of it"],
    blend: { research: 15, systems: 15, ui: 30, code: 40 },
    recipe: [
      { k: "Dose", v: "One link, one plan, one crew. Everything else waits until a plan needs it" },
      { k: "Grind", v: "Two people to design for, the organiser and the crew, at three levels each" },
      { k: "Temperature", v: "Copy that sounds like a group chat, not a bank" },
      { k: "Time", v: "Hackathon in October 2026, web beta the same month, iOS TestFlight in late November" },
      { k: "Yield", v: "A web app, an Expo app for iOS and Android, a design system, a mascot and a launch film" },
    ],
    impact: [
      "Live at dibby.social, with the iOS app in TestFlight and App Store review prepared",
      "164 pull requests merged since late October, shipped behind fortnightly beta release notes",
      "A mate goes from a link in the group chat to \"I'm in\" with just their name: no app, no account",
      "One token file drives the web theme, the native theme and the contrast checks, in light and dark",
      "Dibby the character: a 3D mascot with 16 poses and looping animations, used for loading, empty and error states",
    ],
    body: [
      { type: "h2", text: "The 60-second version" },
      {
        type: "video",
        src: "https://www.youtube-nocookie.com/embed/g_aLxWdFYg8?rel=0",
        title: "Dibby launch film",
        caption: "The launch film, which I made with Runway. It ends on the line the whole product hangs off: plans that actually happen",
      },
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "Making a plan with friends isn't hard because of the restaurant. It's hard because of the group chat. Someone says \"we should catch up\", six people react with a thumbs up, and nobody wants to be the one who picks a date, chases replies and books the table. A poll gets buried under memes. A separate app means asking everyone to download something for one dinner, and most won't.",
      },
      {
        type: "p",
        text: "So the plan dies, not because nobody wanted to go, but because deciding was nobody's job. I wanted to build the thing that does that job: something that takes \"we should\" to a day, a spot and who's coming, and lives inside the group chat people already have.",
      },
      { type: "note", text: "everyone's keen, nobody locks it in" },
      { type: "h2", text: "Who it's for" },
      {
        type: "p",
        text: "Uni students and Gen Z in Australia, Sydney first. That shaped everything from the copy (arvo, sesh, chuck in) to the price. There are two people to design for: the organiser, who wants it sorted without nagging, and the crew, who will give a plan about ten seconds of attention from inside a chat. Each of them can be at one of three levels, and the product has to work at every one of them.",
      },
      { type: "diagram", name: "ladder" },
      { type: "h2", text: "The calls that shaped it" },
      {
        type: "decision",
        problem: "Every extra step between the link and \"I'm in\" loses people, and most of the crew will never install anything.",
        instead: "Asking guests to download the app or make an account before they can vote",
        chose: "No app and no account to join. A plan link opens a plan page in any browser. Your name and \"I'm in\" are all it takes.",
        why: "The organiser is the only one who chose Dibby. Everyone else is a guest, and a guest's patience is the whole budget.",
      },
      {
        type: "decision",
        problem: "Sign-up screens before any value is the fastest way to lose an organiser on their first plan.",
        chose: "Value first, like checking out as a guest. Anyone can make a plan straight away. An email unlocks the chat and keeps your plans on any device. The app adds crews and notifications.",
        why: "People trust a product once it has already done something for them, not before.",
      },
      {
        type: "decision",
        problem: "A social app for students lives or dies on trust, and \"free\" usually means a catch.",
        chose: "Free, all of it, and said out loud on the landing page, with a \"so what's the catch?\" section. Future sponsored suggestions will be labelled and never touch the vote.",
        why: "If the crew suspects the vote is for sale, the vote is worthless, and the vote is the product.",
      },
      {
        type: "decision",
        problem: "Open chat on public links is an invitation to spam and worse.",
        chose: "Guests can vote and RSVP, but only signed-in people can post in a plan's chat. Reporting, blocking and a word filter shipped before the App Store build.",
        why: "Safety had to be part of the first version, not a patch after the first bad message.",
      },
      { type: "h2", text: "One loop, end to end" },
      {
        type: "p",
        text: "I scoped Dibby as a single loop rather than a list of features. A plan gets made, shared, voted on, locked in, attended, paid for and remembered, and the recap offers the same crew another one. Anything that didn't move a plan to the next step waited, which is how a one-person team stays shippable.",
      },
      { type: "diagram", name: "loop" },
      { type: "h2", text: "Making a plan: one question a screen" },
      {
        type: "p",
        text: "This flow went through three versions. It started as a form, which worked but felt like admin. Then I made it a chat with Dibby, where you type \"dumplings fri arvo near Newtown\" and it fills in the what, when and where. I kept the form as the default and put the chat on its own URL to test, rather than guessing. Typing a whole plan suits someone who already knows what they want. Tapping suits everyone else.",
      },
      {
        type: "p",
        text: "The version that shipped in the app takes the best of both: full screen, one question a screen, big type, with Dibby asking each question and changing pose as you go. You can still type the whole plan in one go on the first screen. Time shortcuts are parts of the day (super early, arvo, night, late), not meal names, because plans happen at any time. Your name comes last, after you've already made something.",
      },
      {
        type: "shots",
        dir: "/work/dibby/screens",
        ratio: "390/844",
        items: [["hello.webp", "Hello"], ["what.webp", "What"], ["when.webp", "When"], ["name.webp", "Your name"]],
        alt: "Four iOS screens: Dibby says hello, what are we doing with Dumplings in Haymarket typed in, when are we going with Friday 4 December at 8pm picked, and last thing, what's your name",
        caption: "Hello, what, when and your name. Where sits between when and name: a spot you know, a vote, or three spots from Dibby",
      },
      {
        type: "decision",
        problem: "Dibby can turn a sentence into a plan, but a wrong guess about the day or time means people turn up on the wrong night.",
        chose: "Dibby only uses the day and time you actually typed. It never guesses, and it asks \"where abouts?\" instead of searching all of Australia.",
        why: "An assistant that's confidently wrong about Friday costs more trust than one that asks.",
      },
      { type: "h2", text: "One link, everyone in" },
      {
        type: "p",
        text: "The plan is made once and shared as a link. Opening it shows the plan as a ticket: when, where, who's going, and \"You coming?\". The crew votes on places with photos and details pulled from Google Maps, and anyone who's in can add a place. You get up to three picks by default, never more than one fewer than the number of options, so a vote can't end in a tie of everything. The organiser can switch to one vote each, or have the crew cross out the days they can't make.",
      },
      {
        type: "shots",
        dir: "/work/dibby/screens",
        ratio: "390/844",
        items: [["its-on.webp", "It's on"], ["guest.webp", "The guest"], ["vote.webp", "The vote"]],
        alt: "Three iOS screens: It's on, with a share to the group chat button; a guest landing on the plan with You coming and I'm in; and the crew vote with Din Tai Fung in front on three votes",
        caption: "It's on, the guest's first view, and the vote. The guest never sees a sign-up screen",
      },
      {
        type: "p",
        text: "The details that make it hold up in real group chats came from the beta. Messenger and Instagram open links in their own browser, which can leave someone on a plan twice, so plan pages offer \"Open in Safari\" and the organiser can merge the two spots. Plan pages update live, so nobody refreshes to see the vote move. After the night, one person pays, Dibby splits it, and everyone gets the PayID to pay back. Or you spin the wheel and the loser shouts. Dibby never holds or moves the money.",
      },
      { type: "h2", text: "Dibby, the character" },
      {
        type: "p",
        text: "The project started as \"dibs\", and the AI helper in each chat was called Dibby. I renamed the whole product after the character, so there was one name to remember, and kept \"dibs\" as the thing you call. The first logo, a hands-up mark, never looked right, so I redid it as the 3D Dibby waving on violet, and changed the face to open eyes and a small smile after the first version read wrong.",
      },
      {
        type: "figure",
        src: "/work/dibby/dibby-poses.webp",
        alt: "Eight poses of Dibby, a lime 3D character, on violet: waving, on a phone, thinking, pointing, cheering, shrugging, reading a map and asleep",
        caption: "Part of the character library. Each pose has a job: thinking while Dibby searches, shrugging at an empty search, lost on a page that doesn't exist",
        width: 1540,
        height: 820,
      },
      {
        type: "p",
        text: "Dibby isn't decoration. Every pose maps to a state: thinking while it works in the chat, cheering when your plan's made, shrugging when a search comes up empty, holding a map upside down on a 404. Motion is kept to loading and a few small moments, and with reduce motion on you get the still version.",
      },
      { type: "h2", text: "A design system for a product of one" },
      {
        type: "p",
        text: "I built Dibby's design system before most of the screens: AlignUI components themed to Dibby, violet and lime, and Bricolage Grotesque pushed to its display cut for headings. Every token lives in one file. A script generates the web theme, the native theme and a contrast check of every text pair in light and dark, so the iOS app and the web can't drift. Where the app and the web do the same job, the web is the reference: I audit the app against it screen by screen and fix the app, not the other way round.",
      },
      { type: "h2", text: "Building it" },
      {
        type: "p",
        text: "Dibby is a monorepo with two front ends and one API. The web app and plan pages run on Next.js on Vercel in Sydney. The iOS and Android app is Expo, and it never talks to the database directly: everything goes through the same API the web uses, with the shapes typed once. Bill maths, votes, start times and who can see what are shared code with unit tests, written once for both apps.",
      },
      { type: "diagram", name: "stack" },
      {
        type: "p",
        text: "Privacy was designed in, not bolted on. Location is rounded to about 100 metres, used only to search nearby, and never saved or sent to the AI. The first time someone tags Dibby, the app asks before anything goes to Anthropic. I also built a small internal dashboard to see what Dibby costs per plan, so a free product stays affordable to run.",
      },
      { type: "h2", text: "Launching it" },
      {
        type: "list",
        items: [
          "A light V1 launch on socials, then a beta that runs to O-Week in February 2027, when V2 launches with crews",
          "Release notes every fortnight, written from what actually shipped, sent to beta users who opted in at sign-up",
          "The iOS app in TestFlight, with a path from the web into it, and App Store privacy, age rating and review notes prepared",
          "A launch film made with Runway, lifestyle first rather than a screen tour, ending on \"Plans that actually happen\"",
        ],
      },
      { type: "h2", text: "What I did" },
      {
        type: "list",
        items: [
          "Product: the problem, the audience, the loop, what's free and what waits, and the launch plan",
          "Design: every flow on web and iOS, the design system, the copy and the voice",
          "Brand: the name, the logo, Dibby the character and the launch film",
          "Engineering: the Next.js web app, the Expo app, the API, the database rules and the AI features",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "Design for the person who didn't choose your product. In a group app, that's almost everyone",
          "Test the version you're excited about against the conventional one, on its own URL, instead of arguing with yourself. The answer was a bit of both",
          "Being the designer and the engineer means the hard calls are scope, not pixels. The loop is what kept it shippable",
          "A character is a system, not a mascot. Each pose earned its place by doing a job in the product",
        ],
      },
      { type: "h2", text: "See it" },
      {
        type: "links",
        items: [
          { label: "dibby.social, make a plan, no sign-up", href: "https://dibby.social" },
          { label: "The launch film on YouTube", href: "https://www.youtube.com/watch?v=g_aLxWdFYg8" },
        ],
      },
    ],
  },
  {
    slug: "picasso",
    title: "Picasso",
    subtitle: "IR's design system, built to be read by people and agents",
    date: "2026",
    duration: "April 2026 to now, v2.0 shipped October 2026",
    squad: "Ee, with IR's front-end chapter",
    role: "Sole designer, author of tokens, components and docs",
    cover: {
      src: "/work/picasso-cover.png",
      width: 1440,
      height: 662,
      alt: "A Clarion screen fragment built on Picasso tokens",
    },
    summary:
      "I joined Integrated Research as its first product designer, with no design function and several products that each looked like whoever built them. Picasso is how one designer makes the right screen the easy one to build: 138 semantic colour tokens in light and dark, five theme axes, 60 documented components and one version across Figma, npm and the docs. The repo is the source of truth, and an agent building a screen reads the same rules an engineer does.",
    label: {
      origin: "Integrated Research, Sydney",
      producer: "Ee, one designer, built with IR's front-end chapter",
      lot: "No. 03",
      process: "Repo first, Figma is a consumer",
      varietal: "Design system, agent readable",
      altitude: "Every IR cloud product, 60 components",
      harvest: "2026, ongoing",
      roast: "In production, v2.0",
    },
    notes: ["One token set", "No raw hex", "Agent readable"],
    blend: { research: 10, systems: 50, ui: 15, code: 25 },
    recipe: [
      { k: "Dose", v: "138 semantic colour tokens, 60 components, 5 theme axes, 2 brands" },
      { k: "Grind", v: "Tokens in the repo, then components, then docs and Figma sync from the same source" },
      { k: "Temperature", v: "On-colours are measured, not chosen: lightness is solved down until white text passes" },
      { k: "Time", v: "One version number across Figma, npm and the docs, released together" },
      { k: "Yield", v: "Clarion, the provisioning portal and future products themed off one token set, by people or by agents" },
    ],
    impact: [
      "One token set powering Clarion, the provisioning portal and future IR cloud products",
      "Five theme axes (colour, radius, spacing, main and mono type) so a brand is a block of values, not a fork",
      "Published as llms.txt files, so an agent with the token table cannot invent a hex code",
      "Live components in the docs, with variants, states and content guidance beside them",
      "746 automated tests and custom lint rules, so contrast, right-to-left layout and off-system values fail before review",
    ],
    body: [
      { type: "h2", text: "Where it started" },
      {
        type: "p",
        text: "I joined IR in April 2026 as its first product designer. IR is an ASX-listed software company with several products, including Prognosis and Clarion, and until then there was no design function. Products were designed by whoever built them, so each one had its own blues, its own buttons and its own way of saying something went wrong.",
      },
      {
        type: "p",
        text: "One designer can't sit in every team's meetings. So the question wasn't what a screen should look like, but how to make the right screen the easiest one to build, even when I'm not in the room. Picasso is my answer.",
      },
      { type: "h2", text: "How it was built" },
      {
        type: "numbered",
        items: [
          "Audit. I went through every product and the existing Figma library and logged real defects: ghost buttons with a resting fill, toasts with both an action and a close, one variant at a different radius from its siblings. They became Picasso's list of things it must never do.",
          "Tokens first. Colour, type, spacing, radius, motion and layering, as data in the repo. Figma receives them through a sync plugin instead of being the place they're decided.",
          "Components in dependency order. Button first, because it sits inside Alert, Toast, Dialog, Drawer and Sidebar. Then forms, overlays and tables, and the monitoring pieces off-the-shelf kits don't have: KPI tile, meter, threshold slider, sparkline, heatmap.",
          "Docs and content rules at the same time. A component isn't done until it has guidance, empty, loading and error copy, and a story.",
        ],
      },
      {
        type: "p",
        text: "I built it with IR's front-end chapter, not for them. Figma decides how a component behaves, the repo decides every token value, and neither side fixes the other without checking which one is right.",
      },
      { type: "h2", text: "The repo is the source of truth" },
      {
        type: "p",
        text: "Most design systems start in Figma and get ported to code, and the two drift. Picasso runs the other way. Tokens and components live in the repo as @ir/tokens and @ir/ui, the docs render the real React components, and Figma is synced from the same values. A change lands once and shows up everywhere with one version number.",
      },
      {
        type: "figure",
        src: "/work/picasso/docs-home.webp",
        alt: "The Picasso docs home: packages @ir/tokens and @ir/ui, built on Tailwind v4, Radix and React 19, with the Clarion and Vantage brands",
        caption: "The docs, at ir-picasso.vercel.app. One version across Figma, npm and this site",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Try the theming axes" },
      {
        type: "p",
        text: "Colour, radius, spacing, main type and mono type are the five axes. Below is a small piece of a Clarion screen built on Picasso's real token values. Flip the mode and the radius and spacing scales and watch every component follow, because none of them know their own colours.",
      },
      { type: "picasso" },
      { type: "note", text: "click a swatch to copy its hex" },
      { type: "h2", text: "A brand is a set of choices, not a fork" },
      {
        type: "p",
        text: "A brand is one small file that picks an option per axis (colour, warm or cool neutrals, radius, spacing, type) and inherits everything else. I proved it with a second test brand, Vantage, before anyone needed one.",
      },
      {
        type: "figure",
        src: "/work/picasso/create-a-brand.webp",
        alt: "Picasso's Create a brand page: a colour picker generating an eleven-step OKLCH ramp beside a live monitoring screen that re-themes as you change it",
        caption: "Create a brand: pick a colour, a neutral, a radius, spacing and type, and watch real components change",
        width: 1600,
        height: 1000,
      },
      {
        type: "p",
        text: "The hard part was colour. Generate a ramp freely and some hues can't carry white text, and the tempting fix is to flip the button text to dark. Then a primary button looks different in every brand. Instead, the generator solves lightness down until white text passes WCAG AA, so between brands only the hue changes. OKLCH lightness isn't contrast, so it solves rather than looking up a table.",
      },
      { type: "note", text: "a red brand doesn't make errors green" },
      { type: "h2", text: "Agent readable" },
      {
        type: "p",
        text: "Every docs page is also served as Markdown, and the whole system is published as a set of llms.txt files: an index, the foundations, the components and the token table. When Claude Code or the Figma MCP builds a screen for IR, it reads these first. An agent with the token table cannot invent a hex code, and the content rules travel with it, so the copy comes out in IR's register too.",
      },
      {
        type: "code",
        text: "# https://ir-picasso.vercel.app/llms-tokens.txt\n\nbg/app            surface-app        light #F8FAFC   dark #121926\nbg/canvas         surface-canvas     light #EEF2F6   dark #0A0E15\nbg/card           surface-card       light #FFFFFF   dark #202939\nstatus/healthy    status-healthy     light #079455   dark #47CD89\nstatus/warning    status-warning     light #DC6803   dark #FDB022\nstatus/critical   status-critical    light #D92D20   dark #F97066\n\n# Never use a raw hex. Every colour in Picasso is one of these.",
        caption: "What an agent sees. The same table drives the components above.",
      },
      {
        type: "p",
        text: "The full llms.txt grew past half a megabyte, which is a lot of context to spend before writing a line. So Picasso also runs a small read-only MCP server. An agent asks about the one component it's using and gets about twenty lines back: the import, props, variants, do's and don'ts, and the accessibility rules. Both come out of the same build, so they can't disagree.",
      },
      {
        type: "p",
        text: "And if an agent still produces off-system code, the rule is that the docs failed, not the agent. We log which rule was broken and where it was, or wasn't, written down.",
      },
      { type: "h2", text: "Hard to go off-system" },
      {
        type: "figure",
        src: "/work/picasso/colour-docs.webp",
        alt: "Picasso's colour foundations page, opening with the rule never a raw value, with examples of what to write instead",
        caption: "The colour docs start with the rule, then show what to write instead",
        width: 1600,
        height: 1000,
      },
      {
        type: "p",
        text: "Guidelines people have to remember don't scale. Checks do.",
      },
      {
        type: "list",
        items: [
          "Lint rules reject raw hex values, Tailwind palette colours, physical left and right properties, and pages that skip the content width",
          "746 automated tests, including every text-on-colour pair in both modes, right-to-left layout and the motion rules",
          "Right-to-left from the start: Arabic, Hebrew and Persian work, with metrics, IP addresses and code kept left-to-right",
          "Motion that has to earn it: most things don't move, and what does uses named animations from tokens, with reduced motion handled",
        ],
      },
      { type: "h2", text: "Foundations and content, not just components" },
      {
        type: "list",
        items: [
          "Foundations: grid, spacing, radius, typography, colour, with tokens and brand blocks that generate [data-brand] CSS",
          "Content: voice and register, casing, buttons and labels, errors, empty and loading states, numbers, units and time, terminology",
          "Components: 60 live React components with variants, states and guidance, from Accordion to Tooltip, including KpiTile, Meter, Sparkline, Heatmap and ThresholdSlider for monitoring work",
          "Contributing: a component checklist, and a route for reporting off-system output back into the system",
        ],
      },
      { type: "h2", text: "What it changed" },
      {
        type: "list",
        items: [
          "One designer supporting many teams through a system, not more meetings",
          "Problems caught on screen, not in production: contrast, right-to-left and off-system values fail before review",
          "Products that feel like one company: Clarion and the provisioning portal share one token set",
          "Next to measure: how much new UI is built from Picasso components, and how often off-system output gets reported",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "Build the system with engineering, not for it. The best rules came from engineers asking why they couldn't just do something",
          "A name the owner has to look up is a broken name. If I had to check what a token meant, so would everyone else",
          "Check a claim against the source before repeating it, including my own numbers",
          "A rule that isn't checked is a suggestion",
        ],
      },
      { type: "h2", text: "Where it lives" },
      {
        type: "p",
        text: "The docs are at ir-picasso.vercel.app, with an MCP endpoint for agents. Clarion and the provisioning portal are built on it. Next: a command palette, a log viewer and a metrics view, and a machine-readable design contract that a prototype can be checked against.",
      },
    ],
  },
  {
    slug: "clarion",
    title: "Clarion",
    subtitle: "Call-readiness for contact-centre agents, and fleet health for the people who support them",
    date: "2026",
    duration: "April 2026 to November 2026",
    squad: "Ee, with IR's Clarion product and engineering team",
    role: "Sole product designer, design engineering",
    cover: {
      src: "/work/clarion/overview.webp",
      width: 1600,
      height: 1000,
      alt: "The Clarion fleet overview: active endpoints, open alerts, the Clarion Network Score and a world map of endpoints by region",
    },
    summary:
      "Clarion is a new cloud product from Integrated Research for contact-centre IT. It has two halves: a small widget on every agent's machine that says, in plain language, whether they're ready for calls, and a fleet dashboard that shows admins the health of every endpoint at once. I designed both, from problem framing to working React, as IR's only product designer, and built them on Picasso, the design system I was creating at the same time.",
    label: {
      origin: "Integrated Research, Sydney",
      producer: "Ee, the only designer, with the Clarion team",
      lot: "No. 04",
      process: "Designed in code, on Picasso",
      varietal: "B2B monitoring, endpoint widget and fleet dashboard",
      altitude: "Every agent desktop in a contact centre",
      harvest: "2026",
      roast: "Working React product",
    },
    notes: ["Plain-language states", "Fleet visibility", "Built on Picasso"],
    blend: { research: 20, systems: 20, ui: 35, code: 25 },
    recipe: [
      { k: "Dose", v: "One widget, one dashboard: overview, endpoints and thresholds" },
      { k: "Grind", v: "Map every state the widget can be in before drawing a screen" },
      { k: "Temperature", v: "Say what's wrong and what happens next, in words an agent can act on" },
      { k: "Time", v: "April to November 2026" },
      { k: "Yield", v: "A product built entirely from Picasso tokens and components, light and dark" },
    ],
    impact: [
      "An agent sees one clear answer, ready for calls or not, with the reason in plain language",
      "Every widget state designed, including licensing, waiting for data, failed collection and reconnecting",
      "Admins see fleet health, the endpoints needing attention and why, without opening each machine",
      "Warning and critical thresholds the customer can tune per metric",
      "Built on Picasso, so light and dark mode and every status colour come from one token set",
    ],
    body: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "In a contact centre, a bad call is often not the agent's fault. A headset drops out, the Wi-Fi gets jittery or the calling platform can't be reached, and the customer hears it before anyone knows why. The agent raises a ticket, IT goes looking, and by then the call is over.",
      },
      {
        type: "p",
        text: "Clarion monitors each agent's devices, network, system and calling platforms (Teams, Zoom, Webex, Genesys Cloud and NICE CXone) and serves two people: the agent, who needs to know whether they're ready for calls, and the IT admin, who needs to know which of a thousand machines need help first.",
      },
      { type: "h2", text: "The widget: one answer, in plain language" },
      {
        type: "p",
        text: "The widget lives in the system tray. Most of the time it says one thing, \"You're ready for calls\", and stays out of the way. When something goes wrong, the affected tile turns amber or red and says what happened in words an agent can act on: your headphones disconnected and the call fell back to your laptop speakers. No error codes, no jargon.",
      },
      {
        type: "figure",
        src: "/work/clarion/widget-states.webp",
        alt: "Four Clarion widget states side by side: ready for calls, a weak Wi-Fi warning, headphones not working, and reconnecting with last-known readings",
        caption: "Four of the widget's states: ready, a weak network, a disconnected headset, and reconnecting with last-known readings",
        width: 2000,
        height: 598,
      },
      {
        type: "p",
        text: "Before drawing anything, I mapped every state the widget can be in, not just healthy and broken. Checking the licence, not licensed, waiting for first data, data collection failed, reconnecting, and reconnecting from a cold start each have their own design. When the connection drops, the last-known readings stay on screen with a \"last updated\" time, so the agent isn't looking at a blank panel or, worse, a green tick that's out of date.",
      },
      { type: "note", text: "the green tick has to be earned" },
      {
        type: "p",
        text: "To show the states to stakeholders and customers, I built an interactive demo: a mock agent desktop with a video call, where you open Clarion from the tray and switch agents and issues to see exactly what each person would see.",
      },
      {
        type: "figure",
        src: "/work/clarion/widget-demo.webp",
        alt: "The Clarion widget demo: a mock video call on an agent desktop, with a panel for choosing an agent and simulating an issue",
        caption: "The demo, live at ir-clarion.vercel.app/widget#/demo. Open Clarion from the tray, then simulate an issue",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "The dashboard: which machines need help first" },
      {
        type: "p",
        text: "The admin side starts with the whole fleet: active endpoints against the total, open alerts, and the Clarion Network Score, one number for overall health. A map groups endpoints by region, so a problem in one site stands out from a problem everywhere.",
      },
      {
        type: "p",
        text: "Below that is a list of the endpoints needing attention, sorted by severity, with the reason on the row: packet loss, high latency, an audio driver that failed, a platform that can't be reached. Selecting one opens its detail beside the list, split into network, calling platforms, devices and system, so an admin can triage without losing their place.",
      },
      {
        type: "figure",
        src: "/work/clarion/endpoint-detail.webp",
        alt: "Clarion's endpoints needing attention list, with one endpoint open showing quality index, latency, packet loss and jitter",
        caption: "Triage in place: the list stays put while the endpoint's detail opens beside it",
        width: 1600,
        height: 1000,
      },
      {
        type: "figure",
        src: "/work/clarion/endpoints.webp",
        alt: "The Clarion endpoints table, filtered to endpoints with alerts, showing status, location, network score and the latest alert",
        caption: "Every endpoint, filterable by alerts, location and status",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Thresholds the customer owns" },
      {
        type: "p",
        text: "What counts as a warning in one contact centre is normal in another. So the thresholds behind every status are the customer's to set: network quality, Wi-Fi signal, CPU, memory and disk each have a warning and a critical point on a slider, with the direction spelled out, higher is worse or lower is worse.",
      },
      {
        type: "figure",
        src: "/work/clarion/thresholds.webp",
        alt: "Clarion threshold settings, with warning and critical points on sliders for network quality, Wi-Fi signal, CPU, memory and disk",
        caption: "One rule per metric, applied to every endpoint unless a custom threshold overrides it",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Built on Picasso" },
      {
        type: "p",
        text: "Clarion was the first product built on Picasso, IR's design system, and the two grew together. The status colours, the KPI tiles, the meters and the threshold slider are Picasso components, and the product never uses a raw hex value. Dark mode wasn't a separate design: it comes from the same tokens.",
      },
      {
        type: "figure",
        src: "/work/clarion/overview-dark.webp",
        alt: "The Clarion fleet overview in dark mode",
        caption: "Dark mode, from the same token set",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "What I did" },
      {
        type: "list",
        items: [
          "Framed the problem and the two audiences, agents and IT admins",
          "Mapped and designed every widget state, including licensing, data and connection states",
          "Designed the fleet overview, endpoint triage, endpoints table and threshold settings",
          "Wrote the UX copy and error states, so each problem comes with a plain-language reason",
          "Built it in React, Next.js and Tailwind on Picasso, including the interactive widget demo",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "The in-between states are the product. Healthy and broken are easy; waiting, reconnecting and out-of-date are where trust is won or lost",
          "Designing in code made the states real. A tray, a call and a dropped headset in a demo did more than a Figma flow",
          "Building a product and a design system at the same time keeps the system honest",
        ],
      },
      { type: "h2", text: "See it" },
      {
        type: "links",
        items: [
          { label: "Clarion fleet dashboard", href: "https://ir-clarion.vercel.app/" },
          { label: "Widget demo: open Clarion from the tray, then simulate an issue", href: "https://ir-clarion.vercel.app/widget#/demo" },
          { label: "Picasso, the design system it's built on", href: "https://ir-picasso.vercel.app/" },
        ],
      },
    ],
  },
  {
    slug: "provisioning-portal",
    title: "Provisioning portal",
    subtitle: "Two consoles for one platform: IR sets a customer up, then the customer runs their own access",
    date: "2026",
    duration: "2026, as working prototypes",
    squad: "Ee, working directly with IR's DevSecOps team",
    role: "Product designer, design engineering",
    cover: {
      src: "/work/provisioning/tenants.webp",
      width: 1600,
      height: 1000,
      alt: "The provisioning portal's tenants list: IR customers with their tenant IDs, email domains, status and the products they have",
    },
    summary:
      "Iris is the platform under all of IR's new cloud products, starting with Clarion and then Vantage. Before a customer can use any of them, they need a tenancy: a sign-in page, a data region, the email domains that route people to it, a first admin, and the products and licences they've bought. I designed both sides of that. The provisioning portal is where IR's DevSecOps team stands customers up and looks after them. Iris Admin is where a customer's own admins run users, access, sign-in and billing. Both are working prototypes in code.",
    label: {
      origin: "Integrated Research, Sydney",
      producer: "Ee, with DevSecOps",
      lot: "No. 08",
      process: "Prototyped in code, both consoles",
      varietal: "Internal tooling and customer administration",
      altitude: "Every tenant on the Iris platform",
      harvest: "2026",
      roast: "Working prototypes; the access model is still a proposal",
    },
    notes: ["Shared control plane", "Access by group", "Where every value comes from"],
    blend: { research: 15, systems: 35, ui: 30, code: 20 },
    recipe: [
      { k: "Dose", v: "One tenancy first, then products on top of it" },
      { k: "Grind", v: "Two flat lists: groups say who, locations say which data" },
      { k: "Temperature", v: "Show where every value comes from: the global default, a tenant override or the plan" },
      { k: "Time", v: "2026" },
      { k: "Yield", v: "Two working consoles, one for IR and one for the customer" },
    ],
    impact: [
      "One place for DevSecOps to create a tenancy: company, region, email domains and the first client admin",
      "Every tenant's products, licences, versions and sync status, one customer at a time or across all of them",
      "Feature flags that say where each value comes from: the global default, a tenant override or the product plan",
      "An audit log of everything in a tenancy, from a client's sign-ins to the changes IR makes",
      "Customer admins run users, groups, locations, roles and single sign-on themselves, in one access model shared by every Iris product",
    ],
    body: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "Clarion was the first product on Iris, and Vantage, for high-value payments monitoring, was next. Every new customer needed the same groundwork before either product was any use, and that groundwork belonged to neither product. If each team built its own version, a customer with two products would be set up twice, and nobody at IR would have one view of them.",
      },
      {
        type: "p",
        text: "So the portal is a shared control plane across all of IR's cloud products, not a Clarion admin page. It has two audiences: IR's DevSecOps team, who create and look after tenancies, and the customer's own admins, who should never have to ask IR to add a user.",
      },
      { type: "h2", text: "For IR: provision first, products after" },
      {
        type: "p",
        text: "Creating a tenancy does one job. It sets up the company, the data region, the email domains that route people to the right sign-in page, and the first client admin, who is invited and can invite everyone else. Products come afterwards, on the tenant's Products tab. Keeping the two apart means a tenancy exists, and can be checked, before anyone starts arguing about licences.",
      },
      {
        type: "figure",
        src: "/work/provisioning/new-tenant.webp",
        alt: "The provision new tenancy form: company name and account code, an optional client account contact, the AWS region, email domains and the first administrator",
        caption: "Creating a tenancy: the company, its region and email domains, and the first client admin. Products are added afterwards",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "One customer, in one place" },
      {
        type: "p",
        text: "Each tenant opens on what IR holds about them: the customer ID, the account contact, the tenant ID, the sign-in URL, the region, and every product with its plan, version, renewal date and licences used. From there, tabs cover the client admins, the audit log, feature flags and products.",
      },
      {
        type: "figure",
        src: "/work/provisioning/tenant.webp",
        alt: "A tenant's overview: tenancy details on the left and its Clarion and Vantage subscriptions on the right, with licences used and renewal dates",
        caption: "A tenant's overview: what IR holds about the customer, and what they can use",
        width: 1600,
        height: 1000,
      },
      {
        type: "p",
        text: "Changing a plan is deliberate. Licences, billing cycle and expiry sit in one form, and the page says plainly that nothing changes for the customer until you save.",
      },
      {
        type: "figure",
        src: "/work/provisioning/tenant-products.webp",
        alt: "A tenant's Products tab: the Clarion subscription with admin and widget licences, and the plan configuration form",
        caption: "Plan configuration: licences, renewal and the flags the plan writes, held until you save",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Where does this value come from?" },
      {
        type: "p",
        text: "Feature flags can be set in three places: a global default for every tenant, an override for one tenant, or the customer's product plan. The tenant's flag list shows which one won for every flag, and sends you to the right place to change it. A tenant override beats the global default; a plan value is changed on Products, not here.",
      },
      {
        type: "figure",
        src: "/work/provisioning/tenant-flags.webp",
        alt: "A tenant's feature flags, each with its type, value and whether it was set by the tenant or by the Clarion plan",
        caption: "Every flag says who set it: the tenant, or the plan, with a link to change it in the right place",
        width: 1600,
        height: 1000,
      },
      {
        type: "figure",
        src: "/work/provisioning/tenant-audit.webp",
        alt: "A tenant's audit log, listing events such as SSO configuration updates, failed sign-ins and invited users, with origin and actor",
        caption: "The audit log: the client's sign-ins and changes, and every change IR makes in this console",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Across every tenant" },
      {
        type: "p",
        text: "DevSecOps also needs the view across customers. Product plans lists every live subscription with the state that needs attention on the row: behind the latest version, a failed sync, licences nearly full, an expiry coming up. Plans can be selected and resynced, or moved to another version, in one go.",
      },
      {
        type: "figure",
        src: "/work/provisioning/plans.webp",
        alt: "The product plans list across tenants, with version, licences used, status, sync state and expiry, sorted by expiry",
        caption: "Every live subscription, sorted by expiry, with what needs attention on each row",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "For the customer: Iris Admin" },
      {
        type: "p",
        text: "On the other side, the customer's admins get Iris Admin. Accounts and sign-in belong to Iris, not to Clarion, so this console is branded Iris and every product sits under it. It opens on the tenancy, the products and how many licences are left.",
      },
      {
        type: "figure",
        src: "/work/provisioning/client-home.webp",
        alt: "Iris Admin home for Acme Contact Centre: tenant ID, data region, products, licences used and the customer's Clarion and Vantage subscriptions",
        caption: "Iris Admin's home: the tenancy, its products and the licences left",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Access by group, not by person" },
      {
        type: "p",
        text: "Access is one model shared by every Iris product. IR owns a fixed set of roles, three for running Iris itself and three per product, and customers give them to groups, for the whole tenant or for one product. A product role can be limited to locations, so a manager in Sydney sees Sydney's data and nothing else.",
      },
      { type: "diagram", name: "access" },
      {
        type: "p",
        text: "Both lists are flat on purpose. Identity providers send only direct members when they share groups, so a nested group would silently lose people the day a customer turns on SCIM. And instead of a tree of country, area and office, a group simply lists the locations it covers. Access is enforced on the server, including lists, search, the map and exports; hiding something in the interface is for usability only.",
      },
      {
        type: "figure",
        src: "/work/provisioning/client-roles.webp",
        alt: "The Roles page: Tenant Admin, User Admin and Auditor, what each allows, and a permission table",
        caption: "The roles IR provides, what each one allows, and who they're given to",
        width: 1600,
        height: 1000,
      },
      {
        type: "figure",
        src: "/work/provisioning/client-locations.webp",
        alt: "The Locations page, listing sites with their Clarion widget users, Vantage systems and the groups limited to each, and a prompt to place widget users with no location",
        caption: "Locations, with the widget users and systems in each, and the groups limited to them",
        width: 1600,
        height: 1000,
      },
      {
        type: "p",
        text: "A few safeguards hold the model together: there's always at least one Tenant Admin, you can't give more access than you hold, you can't remove your own admin access, and break-glass accounts are always Tenant Admin. Anyone given a role directly, rather than through a group, is flagged as an exception.",
      },
      {
        type: "figure",
        src: "/work/provisioning/client-users.webp",
        alt: "Users and access: everyone who can sign in to Iris, their groups, tenant role and product roles, with one person flagged as having a direct role",
        caption: "Everyone who can sign in, with direct roles flagged as exceptions",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Single sign-on, tested before it's live" },
      {
        type: "p",
        text: "Most customers will want people signing in with the work account they already use. The setup page explains it in the customer's terms first: one less password, access ends when someone leaves, and a test sign-in runs before it's switched on, with an emergency way in kept for admins. It works with Entra ID, Okta, Google Workspace, Ping and any SAML or OIDC provider, and the setup can be sent straight to the customer's IT team.",
      },
      {
        type: "figure",
        src: "/work/provisioning/client-sso.webp",
        alt: "The single sign-on setup page: not set up, with the benefits listed and buttons to set up SSO or send the setup link to IT",
        caption: "Single sign-on, explained before it's configured, with a link to hand it to IT",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "What I did" },
      {
        type: "list",
        items: [
          "Designed the provisioning portal with DevSecOps: tenants, provisioning, tenant detail, plans, feature flags and the audit log",
          "Designed Iris Admin for customers: home, users and access, groups, locations, roles, single sign-on and widget users",
          "Proposed the access model shared by every Iris product, and wrote it up alongside the prototype",
          "Wrote the copy, from subscription expiry labels to the single sign-on explainer",
          "Built both consoles as working prototypes in code",
        ],
      },
      { type: "h2", text: "Still open" },
      {
        type: "list",
        items: [
          "Reporting line or locations: the product owner asked for managers to see their whole reporting line. The model scopes by location instead, and whether that covers it is still a question",
          "Site or location: widget users have a free-text site today. The proposal is for locations to replace it",
          "Roles or permissions: I've proposed renaming Roles to Permissions, to match what people are actually choosing",
        ],
      },
    ],
  },
  {
    slug: "chameleon",
    title: "Chameleon",
    subtitle: "A multi-branded design system for mx51",
    date: "June 2023",
    duration: "A year of planning and build, then ongoing support",
    squad: "2 product designers, 3 front-end engineers, 1 delivery manager",
    role: "Design lead for the system",
    cover: {
      src: "https://framerusercontent.com/images/UCQJvZo2PCNk50KPUxMo0iypQ.jpg",
      width: 1440,
      height: 1024,
      alt: "Chameleon components rendered in three bank brands",
    },
    summary:
      "Chameleon is the design system mx51 uses to design, build and test dashboards and payment apps for some of Australia's major banks, POS partners and payment providers. It let a small team keep up with a fast-growing customer base without giving up consistency, accessibility or speed.",
    label: {
      origin: "mx51, Sydney",
      producer: "Ee, 2 designers, 3 engineers, 1 delivery manager",
      lot: "No. 02",
      process: "Gecko Bank first, then swap the brand",
      varietal: "Multi-brand design system",
      altitude: "3 banks, 100+ POS partners",
      harvest: "June 2023, ongoing",
      roast: "In production",
    },
    notes: ["Consistency", "Half-day onboarding", "WCAG 2.1"],
    blend: { research: 15, systems: 55, ui: 20, code: 10 },
    recipe: [
      { k: "Dose", v: "2 designers, 3 front-end engineers" },
      { k: "Grind", v: "Tokens first, then components, then documentation" },
      { k: "Temperature", v: "Bank-grade accessibility, held throughout" },
      { k: "Time", v: "12 months to build, then ongoing support" },
      { k: "Yield", v: "A new tenant themed in half a day, down from two weeks" },
    ],
    impact: [
      "New tenant onboarding cut from two weeks to half a day",
      "One component library serving every brand, so features ship once",
      "WCAG 2.1 met by default across bank-grade products",
      "No more design-to-dev back and forth on the basics",
    ],
    body: [
      { type: "h2", text: "The challenge: growth without drift" },
      {
        type: "p",
        text: "As mx51 took on major Australian banks and more than a hundred POS partners, the existing setup could not keep up. Each product had drifted into its own UI patterns, every new tenant meant hand-rebuilding screens in their colours, and bank-grade accessibility was being checked by hand at the end instead of built in.",
      },
      { type: "p", text: "The approach was two-fold: design everything once in a generic brand we called Gecko Bank, then swap the whole thing to any real brand through the system." },
      { type: "note", text: "the yellow bank, the blue bank, the red bank" },
      {
        type: "list",
        items: [
          "Inconsistent designs across products",
          "High effort to onboard each new tenant",
          "Accessibility that had to hold to bank standards",
          "Slow, repetitive handoffs between design and engineering",
        ],
      },
      { type: "process" },
      { type: "h2", text: "The system" },
      {
        type: "p",
        text: "Chameleon became the single source of truth for design and development at mx51: design tokens, a UI component library, and documentation that engineers and designers both work from. Tenant branding is generated from tokens in minutes rather than rebuilt by hand.",
      },
      {
        type: "list",
        items: [
          "Consistency: unified components across every brand",
          "Efficiency: less time designing and building the same thing twice, faster releases",
          "Accessibility: WCAG 2.1 confidence built into the components",
          "Scalability: new tenant branding in minutes",
        ],
      },
      {
        type: "video",
        src: "https://www.loom.com/embed/8aa57d6a9ab040e99778e8a9438bbd3e?sid=e0a92cc1-9edb-41c1-81e8-e2d6bf26dfa5&hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true",
        title: "Chameleon design system explainer",
        caption: "The short explainer made for mx51 staff, including the early colour mapping where the atomic elements were settled first so every product stayed consistent.",
      },
      { type: "h2", text: "What's inside" },
      {
        type: "p",
        text: "Chameleon is built on Material 3, which maps straight onto Jetpack Compose, so every Figma component has a Compose counterpart engineers already know. It's organised in layers:",
      },
      {
        type: "list",
        items: [
          "Atoms: colour, type (the full Material 3 scale), spacing, elevation, icons and tenant logos, plus layout grids for each terminal size, from the small P630-class screen to the T650P",
          "Molecules: around 25 Material 3 components, from buttons, chips and dialogs to the system keyboard, tuned for terminal touch targets",
          "Compounds: payment-specific pieces off-the-shelf kits don't have, like the keypad, transaction display, pairing, pre-auth and reports",
          "Screens: home, menu, keypad, settlement, shift report and transaction flow templates that new features start from",
        ],
      },
      {
        type: "p",
        text: "Each tenant has its own Figma file built from the same library, with its colours and branded components swapped in. When Westpac's health claiming app needed patterns payments didn't, like people indicators and multi-step progress, it got its own health library alongside Chameleon rather than forking it.",
      },
      { type: "note", text: "design in Gecko, ship in every bank's colours" },
      { type: "h2", text: "What changed" },
      {
        type: "p",
        text: "Onboarding a tenant went from two weeks to half a day. Development time dropped noticeably, so updates and releases came faster. And the daily design-to-dev conversation shifted from pixels to product decisions, because the basics were already agreed.",
      },
      {
        type: "p",
        text: "It also became the base for the product work that followed: the merchant experience app ships to every tenant through it, and the Westpac health app was built beside it.",
      },
      {
        type: "links",
        items: [
          { label: "Merchant experience app, built on Chameleon", href: "/work/merchant-experience-app" },
          { label: "Westpac health claiming, with its own health library", href: "/work/westpac-health-claiming" },
        ],
      },
    ],
  },
  {
    slug: "westpac-health-claiming",
    title: "Westpac Health: Claim Now",
    subtitle: "A health claiming terminal built from zero to take on HICAPS",
    date: "2023 to 2025",
    duration: "From the first research board through Horizon 1 delivery",
    squad: "Ee with mx51 product, engineering and QA, and Westpac's product, program and service owners",
    role: "Lead product designer",
    cover: {
      src: "/work/westpac-health/cover.webp",
      width: 1600,
      height: 1000,
      alt: "Three Verifone T650P terminals running Claim Now: the Westpac home screen asking to tap or swipe a health card, a claim under review for one patient and one item, and the patient signature screen",
    },
    summary:
      "In most Australian practices, a patient taps their health fund card on a HICAPS terminal at reception, the fund pays its share, and the patient pays the gap. HICAPS belongs to NAB. Westpac bought HealthPoint to compete, and mx51 built the terminal app, Claim Now, on a Verifone T650P. It was a new product with no existing app to start from. I was the lead designer from the first research board onwards: discovery, the service blueprint, every claiming flow, the decisions we made with Westpac in workshops, and a component library for health.",
    label: {
      origin: "mx51 for Westpac, Sydney",
      producer: "Ee, lead designer, with mx51 and Westpac",
      lot: "No. 05",
      process: "Research, then workshops, then flows and a library",
      varietal: "0 to 1, regulated claiming on a payment terminal",
      altitude: "Dentists, physios and GPs, up to 200 providers on one terminal",
      harvest: "2023 to 2025",
      roast: "Horizon 1, built and delivered",
    },
    notes: ["0 to 1", "Built for the counter", "Designed for failure"],
    blend: { research: 30, systems: 20, ui: 45, code: 5 },
    recipe: [
      { k: "Dose", v: "Two personas, four journey maps, a service blueprint and five workshops" },
      { k: "Grind", v: "Claim, estimate, cancel, gap payment, refund, loyalty bonus, ICD-10 and every receipt" },
      { k: "Temperature", v: "A patient at the counter, a queue behind them and a fund answering in real time" },
      { k: "Time", v: "2023 to 2025, through Horizon 1" },
      { k: "Yield", v: "Claim Now, and a health component library built beside Chameleon" },
    ],
    impact: [
      "A new product from zero: research board to a complete claiming app on the Verifone T650P",
      "Claim and gap payment in one journey, so the patient settles up before they leave the counter",
      "One terminal serving many providers and merchant IDs, with passcodes per provider or for all",
      "Failure designed as carefully as success: declines, timeouts, voids and an offline queue",
      "Five workshops, several with Westpac, that turned open questions into design rules",
    ],
    body: [
      { type: "h2", text: "The brief: a challenger at the counter" },
      {
        type: "p",
        text: "HICAPS is the default. Practice staff know it, patients expect it, and switching costs a practice its routines. Westpac's plan had three horizons: a standalone terminal app first, then a differentiated offer with Medicare and practice branding, then a product that plugs into practice management systems. Claim Now was Horizon 1, and it had to be good enough for a practice to switch.",
      },
      { type: "h2", text: "Understanding the counter" },
      {
        type: "p",
        text: "I started with research: two personas, a GP and a patient, empathy maps for each, and journey maps for four roles. The roles were the practitioner signing up, the patient getting care and claiming, the practitioner at the counter, and Westpac running the service behind it. Then a service blueprint that follows one claim from check-in to the fund and back.",
      },
      { type: "diagram", name: "blueprint" },
      {
        type: "p",
        text: "It changed how we saw the problem. Claiming isn't a screen. It's a moment at reception with the patient watching, a queue behind them and a fund deciding in real time. The GP persona was stressed about anything that would disrupt the practice's routine; the patient hated waiting for admin and unclear bills. The incumbent's weak points were a complex interface, limited integration and slow processing.",
      },
      {
        type: "note",
        text: "the patient only cares about getting their claim, then getting out",
      },
      {
        type: "p",
        text: "That line, from our requirements, became the test for every flow: fewer taps for the person at reception, because every tap is time the patient spends waiting.",
      },
      { type: "h2", text: "Decision 1: claim and pay in one sitting" },
      {
        type: "decision",
        problem: "A claim and the patient's gap payment are two transactions. One early idea let a practice submit the claim now and collect the gap later.",
        instead: "A 'claimed but not settled' state the practice could come back to",
        chose: "The claim flows straight into the gap payment on the same terminal, in one journey.",
        why: "A deferred payment depends on the patient coming back. Westpac's product lead argued for everything to happen at the point of exchange, and the research said the same.",
      },
      {
        type: "shots",
        dir: "/work/westpac-health/screens",
        items: [["claim-home.webp", "Home"], ["claim-patient.webp", "Patient"], ["claim-provider.webp", "Provider"], ["claim-item.webp", "Item"], ["claim-review.webp", "Review"], ["claim-signature.webp", "Signature"]],
        alt: "Six Claim Now screens in order: home, select patient, select provider, select item, review claim and signature",
        caption: "The core claim: tap the card, confirm the patient, pick the provider and items, review, send to the fund, sign. The gap payment follows on the same terminal",
      },
      { type: "h2", text: "Decision 2: fewer taps through smarter defaults" },
      {
        type: "p",
        text: "Most of the speed came from not asking. Item fees are remembered per provider, so repeat services don't need re-keying. Favourites sit above the full item list. The date of service carries over to the next item. And when staff add another family member to a claim, the patient number defaults to the next one that isn't already on it.",
      },
      { type: "diagram", name: "patients" },
      { type: "h2", text: "Decision 3: one terminal, many providers" },
      {
        type: "p",
        text: "A dental practice might have a dentist and a hygienist on one terminal, each with their own provider number, sometimes billing under different merchant IDs. In an external workshop with Westpac we mapped every combination of providers and merchant IDs, using a made-up Smile Dental as the example, and agreed the rules before anyone drew a screen.",
      },
      { type: "diagram", name: "mids" },
      {
        type: "decision",
        problem: "Terminal settings, settlements and payments could apply to one merchant or all of them, and the wrong scope moves real money.",
        chose: "Choose who first, then what: the merchant or provider is selected before the function. 'All merchants' stays in settlements, but not in merchant configuration.",
        why: "Changing settlement times or transaction abilities for every merchant at once is too easy to do by accident. When a merchant can't do refunds or phone payments, the screen says so and gives the helpdesk number, rather than hiding the option.",
      },
      {
        type: "p",
        text: "Passcodes followed the same thinking. A practice can set one passcode for all providers, and any provider who sets their own becomes self-managed and leaves the group. We named it 'All providers' rather than 'Provider group' because that is what staff would look for. We also worked through the awkward case: a new provider added later joins as an individual, and can join the group by entering the All providers passcode.",
      },
      { type: "diagram", name: "passcodes" },
      { type: "h2", text: "Decision 4: design for when it goes wrong" },
      {
        type: "p",
        text: "A claim depends on a terminal, a network, HealthPoint and a health fund, and any of them can fail mid-transaction with a patient standing there. I ran an error-handling workshop to sort failures by cause before designing them: a hard decline, a soft decline on some items, a technical failure that should void automatically, and a timeout that goes into an offline queue.",
      },
      { type: "diagram", name: "failures" },
      {
        type: "shots",
        dir: "/work/westpac-health/screens",
        items: [["hpc-1.webp", "Sending to the fund"], ["hpc-2.webp", "Time out"], ["hpc-3.webp", "Back to home"]],
        alt: "Claim Now screens for a HealthPoint timeout: sending to the health fund, a timeout message, and the home screen afterwards",
        caption: "When HealthPoint doesn't answer, the claim is marked Unknown rather than guessed, and staff are told what to do next",
      },
      { type: "h2", text: "A component library for health" },
      {
        type: "p",
        text: "Health needed things payments didn't: people indicators for patients on a claim, long item lists with codes, and multi-step claims. I built a health component library on Material 3, alongside Chameleon, mx51's design system, rather than forking it. Westpac's brand and accessibility standards came through the system, not screen by screen.",
      },
      { type: "h2", text: "Refining through delivery" },
      {
        type: "p",
        text: "Once engineering started, the work shifted to ten drops of refinements alongside the build. We removed the progress bar from the claim flow, aligned amount entry with the payment app, showed response codes for declined items on the review screen, persisted the date of service between items, and showed the adjusted gap on screen and on receipts.",
      },
      {
        type: "shots",
        dir: "/work/westpac-health/screens",
        items: [["flow-1.webp", "Home"], ["flow-2.webp", "Initialising"], ["flow-3.webp", "Patient number"], ["flow-4.webp", "Select provider"], ["flow-5.webp", "Select item"], ["flow-6.webp", "Item details"]],
        alt: "The Claim Now happy path as first specced: home, initialising, patient number, select provider, select item and item details, with a red progress bar under each header",
        caption: "The happy path as first specced in the core claim file. The red progress bar under each header was one of the things later drops removed",
      },
      { type: "h2", text: "What I did" },
      {
        type: "list",
        items: [
          "Built the research base: personas, empathy maps, journey maps for four roles and the service blueprint",
          "Ran workshops with Westpac on the release scope, multiple merchants, passcodes and error handling, and turned each into rules and flows",
          "Designed every claiming flow: claim, estimate, cancel, gap payment, refund, loyalty bonus, ICD-10 codes, reconciliation, settlements and every receipt",
          "Built the health component library on Material 3",
          "Worked with mx51 engineering and QA, and Westpac's product team, through delivery",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "A new product starts with what doesn't exist yet: the rules. The workshops that settled them saved more time than any screen",
          "In a regulated flow, compliance is design material, not a review step at the end",
          "Design for the person watching the screen, not only the one tapping it",
          "The unhappy paths are where trust is won. 'Unknown' is a real answer",
        ],
      },
    ],
  },
  {
    slug: "merchant-experience-app",
    title: "Merchant experience app",
    subtitle: "Tipping, receipts and stored advice on the payment terminal, for every bank that runs mx51",
    date: "2022 to 2025",
    duration: "Ongoing feature work across two squads",
    squad: "Ee with two product squads and Android engineers",
    role: "Lead IC across two squads",
    cover: {
      src: "/work/merchant-app/cover.webp",
      width: 1600,
      height: 1000,
      alt: "Three merchant app screens: the CBA-branded home screen, a confirm tip amount prompt, and the terminal settings menu",
    },
    summary:
      "The merchant experience app is the Android app on mx51's payment terminals: the screens a merchant uses to take payments, settle, run reports and set up the device. Every bank and acquirer on mx51 ships it in their own brand. I led merchant-facing features across two squads, including tipping, receipts and stored advice. Usage of what we shipped rose by about 60% and related support tickets fell by about 30%.",
    label: {
      origin: "mx51, Sydney",
      producer: "Ee, lead IC, with two squads",
      lot: "No. 06",
      process: "Material 3 on Compose, themed per tenant",
      varietal: "Merchant app on Android payment terminals",
      altitude: "Every merchant on CBA, Westpac and other mx51 tenants",
      harvest: "2022 to 2025",
      roast: "Shipped, in production",
    },
    notes: ["Tipping", "Receipts", "Fewer tickets"],
    blend: { research: 25, systems: 20, ui: 50, code: 5 },
    recipe: [
      { k: "Dose", v: "Two squads, one Android app, many bank brands" },
      { k: "Grind", v: "Find where merchants call support, then fix that screen first" },
      { k: "Temperature", v: "Busy service, a queue at the counter, small screens" },
      { k: "Time", v: "2022 to 2025" },
      { k: "Yield", v: "About 60% more feature usage, about 30% fewer related tickets" },
    ],
    impact: [
      "Usage of shipped merchant features up by about 60%",
      "Related support tickets down by about 30%",
      "Tipping, tip limits, receipt settings and stored advice redesigned for the terminal",
      "UX copy rewritten across the app so merchants could act without calling support",
      "Every screen white-labelled through Chameleon, so one design shipped to every bank",
    ],
    body: [
      { type: "h2", text: "A terminal, not a phone" },
      {
        type: "p",
        text: "mx51 doesn't sell to merchants directly. Banks and acquirers like CBA and Westpac offer mx51's platform to their merchants under their own brand, and the merchant experience app is what those merchants touch every day. It runs on Android payment terminals, from the Ingenico DX6000 to Verifone devices with screens as small as 320 by 480.",
      },
      {
        type: "p",
        text: "That shapes everything. The merchant is usually mid-service with a customer waiting, so every extra tap or unclear word costs time at the counter. Screens are fixed sizes, not responsive. Touch targets need to be bigger than Material 3's minimums. And no screen can hard-code a brand colour or logo, because the same build ships to every tenant.",
      },
      { type: "note", text: "a queue at the counter is the real constraint" },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["home.webp", "Home, CBA"], ["keypad.webp", "Purchase, Gecko"], ["payconfig.webp", "Payment configuration"]],
        alt: "Home screen in CBA branding, the purchase keypad in mx51's Gecko brand, and payment configuration toggles for cashout, split bill, surcharges and tipping",
        caption: "The same app in two brands: CBA's home screen, the Gecko keypad, and payment configuration",
      },
      { type: "h2", text: "Start where merchants call for help" },
      {
        type: "p",
        text: "We had two squads and more requests than time, so I picked work by asking where merchants were getting stuck. Interviews, usability tests, session replays and support tickets kept pointing at the same few areas: tipping, receipts and stored advice. Features that existed but that merchants couldn't find or didn't trust.",
      },
      { type: "h2", text: "Tipping and tip limits" },
      {
        type: "p",
        text: "Tipping is common in hospitality, and it happens in front of the customer. I redesigned the tipping flow and its settings, including tip limits so a merchant can protect against a mistyped tip without slowing every normal one down.",
      },
      {
        type: "decision",
        problem: "The original label for the confirmation limit was \"exorbitant ceiling amount\". Most merchants wouldn't know what that means, or how it differs from the maximum tip.",
        chose: "Two plainly named settings: a tip amount that asks the merchant to confirm, and a maximum that rejects.",
        why: "A $300 tip on a $2,000 bill might be right, so it should prompt, not block. The prompt says exactly what happened: \"A tip of $300 has been entered. Verify the amount is correct to proceed.\"",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["tipping.webp", "Tipping"], ["tipwarn.webp", "Confirm tip"], ["limits.webp", "Limits"]],
        alt: "Tipping settings with a maximum tipping amount and a tip amount warning, a confirm tip amount prompt, and transaction limits with a read-only section",
        caption: "Tipping settings, the confirmation when a tip looks too high, and limits with read-only values kept separate",
      },
      { type: "h2", text: "Receipts and stored advice" },
      {
        type: "p",
        text: "Receipt settings were a common reason for support calls: what prints, when, and for whom. I reorganised them around what merchants actually wanted to change. Stored advice, where a terminal holds transactions while it's offline and sends them later, needed a UI that showed merchants what was waiting and what had gone through, so an offline moment didn't turn into a panic call.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["menu.webp", "Settings"], ["rec1.webp", "Receipts"], ["rec2.webp", "Receipt footer"]],
        alt: "Terminal settings menu, receipt printing preferences, and a dialog to set a custom receipt footer",
        caption: "Receipts moved into one place in settings: printing preferences and a custom footer",
      },
      { type: "h2", text: "Words as UI" },
      {
        type: "p",
        text: "A lot of the ticket reduction came from copy. I rewrote the messages, labels and errors around these features in plain language, so each one told the merchant what happened and what to do next. On a small screen, a clear sentence often did more than a new screen.",
      },
      { type: "h2", text: "One design, every brand" },
      {
        type: "p",
        text: "Every screen was designed once in Gecko, mx51's generic brand, on Material 3 and built in Jetpack Compose. Chameleon, the design system I led, swapped the colours, logos and branded components for each tenant, so a feature shipped to CBA, Westpac and the rest at once.",
      },
      { type: "h2", text: "What changed" },
      {
        type: "list",
        items: [
          "Usage of the features we shipped rose by about 60%",
          "Support tickets about them fell by about 30%",
          "Every tenant got each improvement at the same time, through Chameleon",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "Support tickets are research. They tell you which screen to fix first",
          "On a terminal, the fastest fix is often a better sentence",
          "Designing for many brands at once makes you separate the decision from the decoration",
        ],
      },
    ],
  },
  {
    slug: "xoda",
    title: "XODA",
    subtitle: "Rebranding and simplifying health industry operations",
    date: "February 2022",
    duration: "3 to 6 months",
    squad: "Madhavi and Teja (BA and QA), John Rahme (co-founder)",
    role: "Lead designer, first and only designer",
    cover: {
      src: "https://framerusercontent.com/images/KF6NnfJ65MhOUotVteNpVEhcMYo.png",
      width: 1440,
      height: 1024,
      alt: "XODA BIZ dashboard after the redesign",
    },
    summary:
      "XODA brings operations, finances, marketing and people management into one platform for health businesses. The company moved from the Zenbly brand to XODA to match that ambition, and I led the design side of the change: the product, the sales prototypes, the design system and the culture around it.",
    label: {
      origin: "Zenbly, becoming XODA, Sydney",
      producer: "Ee with Madhavi, Teja and John Rahme",
      lot: "No. 01",
      process: "Rebrand, simplify, prototype for sales",
      varietal: "Founding designer, SaaS and mobile",
      altitude: "Health businesses, boutique fitness studios",
      harvest: "February 2022, 3 to 6 months",
      roast: "Shipped",
    },
    notes: ["Simplicity", "Faster onboarding", "Deals closed"],
    blend: { research: 20, systems: 25, ui: 40, code: 15 },
    recipe: [
      { k: "Dose", v: "1 designer, a BA, a QA and a co-founder" },
      { k: "Grind", v: "One job per screen, more negative space" },
      { k: "Temperature", v: "Weekly design digest to keep the company warm" },
      { k: "Time", v: "2 days for the sales prototype, 3 to 6 months overall" },
      { k: "Yield", v: "Onboarding about 80% faster, a 4-facility client signed" },
    ],
    impact: [
      "Onboarding about 80% faster after the redesign",
      "A design system that sped up feature rollouts",
      "Prototypes that closed deals before engineering built them",
      "A weekly design digest that pulled the whole company into design decisions",
    ],
    body: [
      { type: "h2", text: "Simplifying XODA BIZ" },
      {
        type: "p",
        text: "The platform had been built by the engineering team without a designer, and it showed: features were hard to find and screens tried to do several jobs at once. I simplified the navigation, moved the UI onto the new design system, and gave each screen one job with room to breathe.",
      },
      { type: "list", items: ["Simplified navigation for easier feature access", "UI rebuilt on the new design system", "Single-function screens with more negative space", "About 80% faster onboarding"] },
      {
        type: "figure",
        src: "https://framerusercontent.com/images/KF6NnfJ65MhOUotVteNpVEhcMYo.png",
        width: 1440,
        height: 1024,
        alt: "XODA BIZ dashboard after the redesign",
      },
      { type: "h2", text: "Quick wins for sales: the website integration prototype" },
      {
        type: "p",
        text: "Boutique fitness studios, many on the competitor Mindbody, wanted booking and payments on their own websites. I prototyped that integration in two days so sales could show it before it existed.",
      },
      { type: "note", text: "built in 2 days, closed a 4-site client" },
      {
        type: "figure",
        src: "https://framerusercontent.com/images/vHmKGmqeQH8B40aLdp81cQ9PpU.png",
        width: 1440,
        height: 1118,
        alt: "Website booking integration prototype",
        caption: "The booking and payment flow embedded in a studio's own site.",
      },
      {
        type: "figure",
        src: "https://framerusercontent.com/images/IdJrvvFV679twDdwjPo1Gsjmz4.png",
        width: 1440,
        height: 1395,
        alt: "Prototype screens for the integration",
      },
      { type: "h2", text: "A scalable design system and a new brand" },
      {
        type: "p",
        text: "Built on The Designership's component library and extended for XODA: vibrant, AAA-accessible tints drawn from Tailwind's palette to suit health and wellness; Roobert for headings and Nunito for body text, playful but still professional; and design tokens throughout so the front end stayed maintainable as it grew.",
      },
      { type: "h2", text: "Championing a design-led culture" },
      {
        type: "p",
        text: "A weekly design digest kept the whole company across what was changing and why, and invited feedback from people outside design. It improved cross-team communication, gave non-designers a real say in design decisions, and made the work more transparent.",
      },
      { type: "h2", text: "What I took away" },
      {
        type: "numbered",
        items: [
          "A dedicated product manager to pair with is essential",
          "Design sprints made rapid iteration possible",
          "An established design system accelerates everything after it",
          "Regular documentation and retros keep a small team aligned",
        ],
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
