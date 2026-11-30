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
  | { type: "chapter"; id: string; title: string; short: string } // a numbered section; a case study with chapters gets a sticky sub-nav
  | { type: "shots"; dir: string; items: [file: string, label: string][]; alt: string; caption?: string; ratio?: string } // individual screens exported from Figma, laid out on the plate
  | { type: "note"; text: string } // handwritten aside
  | { type: "process" } // Chameleon's "creating a new brand" diagram, components/BrandProcess.tsx
  | { type: "video"; src: string; title: string; caption?: string } // Loom embed, 16:9
  | { type: "picasso" } // live Picasso showcase, components/PicassoShowcase.tsx
  | { type: "clarionKeys" } // live keyboard demo of the endpoint panel, components/ClarionKeys.tsx
  | { type: "code"; text: string; caption?: string } // monospace block
  | { type: "links"; items: { label: string; href: string }[] } // external links, e.g. a live demo
  | { type: "screens"; text: string } // dashed slot for screens still to be added, like the peek panel's
  | { type: "diagram"; name: "blueprint" | "mids" | "failures" | "passcodes" | "patients" | "loop" | "ladder" | "stack" | "access" | "terminals" } // components/HealthDiagrams.tsx, components/DibbyDiagrams.tsx
  | { type: "stickerchat"; caption?: string } // the Dibby sticker chat, components/StickerChat.tsx
  | { type: "decision"; problem: string; chose: string; why: string; instead?: string; cost?: string }; // one design call, stated plainly; cost = what it gave up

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
    subtitle: "A group-plan app I designed, built and launched on my own",
    date: "2026",
    duration: "October 2026 to now, website live, iPhone app in beta",
    squad: "Just me: product, design, code, brand and launch",
    role: "Founder, designer and engineer",
    cover: {
      src: "/work/dibby/cover.webp",
      width: 3200,
      height: 2000,
      alt: "A group chat where someone says we should catch up soon, everyone is keen, then nothing for three weeks. An arrow leads to the Dibby app, where ten people are in and voting on three dumpling spots, with Dibby waving beside it",
    },
    summary:
      "Every group chat has a \"we should catch up\" that never happens, because nobody wants to be the one who picks a day, chases everyone and books the table. Dibby does that bit for you. You make a plan, drop one link in the chat, and your mates vote and say they're in without downloading anything or signing up. I built it on my own in under two months, from the idea through to the code, the brand and the launch.",
    label: {
      origin: "A short trip to Melbourne. Dibby was born a week later",
      producer: "Ee, on my own",
      lot: "No. 07",
      process: "Shipped every week, with beta testers",
      varietal: "Social app, website and phone",
      altitude: "Uni students in Sydney, to start",
      harvest: "2026, ongoing",
      roast: "Website live, iPhone app in beta",
    },
    notes: ["No app to join", "One question at a time", "Free, all of it"],
    blend: { research: 15, systems: 15, ui: 30, code: 40 },
    recipe: [
      { k: "Dose", v: "One link, one plan, one crew. Everything else waits until a plan needs it" },
      { k: "Grind", v: "Two people to design for: whoever's organising, and everyone else" },
      { k: "Temperature", v: "Written the way my friends actually talk" },
      { k: "Time", v: "Hackathon in October 2026, website beta the same month, iPhone beta in late November" },
      { k: "Yield", v: "A website, an app for iPhone and Android, a mascot and a launch film" },
    ],
    impact: [
      "Live at dibby.social, with the iPhone app in beta testing",
      "164 updates shipped since late October, with a short email to testers every fortnight",
      "Your mates go from a link to \"I'm in\" with just their name",
      "The website and the app take their colours and fonts from one file, so they don't drift apart",
      "Dibby, the character, has 16 poses, and each one is used somewhere specific, like loading or an empty screen",
    ],
    body: [
      { type: "h2", text: "The 60-second version" },
      {
        type: "video",
        src: "https://www.youtube-nocookie.com/embed/g_aLxWdFYg8?rel=0",
        title: "Dibby launch film",
        caption: "The launch film, which I made with Runway. Stick around for the last line",
      },
      { type: "h2", text: "Why group plans fall apart" },
      {
        type: "p",
        text: "Picking a restaurant is the easy part of making plans with friends. Getting a group chat to commit to a day is where it falls apart.",
      },
      {
        type: "p",
        text: "Someone says \"we should catch up\", six people react with a thumbs up, and then nothing happens. Someone has to pick a day, chase replies and book the table, and nobody wants that job. Polls get buried under memes, and nobody's downloading an app for one dinner.",
      },
      {
        type: "p",
        text: "I wanted something that does that job for you, inside the group chat you're already in.",
      },
      { type: "h2", text: "Who it's for" },
      {
        type: "p",
        text: "It's for uni students and Gen Z in Australia, starting with Sydney. Dibby talks the way they do, with words like arvo, sesh and chuck in, and it's free.",
      },
      {
        type: "p",
        text: "I designed for two people. The organiser just wants it sorted without having to nag anyone, and everyone else will give the plan about ten seconds from inside a chat. Dibby has to work for both of them, whether they have the app, just an email, or nothing at all.",
      },
      { type: "diagram", name: "ladder" },
      { type: "h2", text: "Four decisions that got people in" },
      {
        type: "p",
        text: "Most of the big decisions came back to one thing: in a group, only one person actually chose Dibby. Everyone else just got sent a link. So for each call I asked whether a friend who never asked for this app would still get from the link to \"I'm in\".",
      },
      { type: "h3", text: "1. Join without an app or account" },
      {
        type: "decision",
        problem: "The organiser is happy to download an app, but their mates aren't. If you need an app or an account to vote, the plan stalls on whoever can't be bothered, and it dies in the chat like it always did.",
        instead: "Download the app, or make an account, before you can vote",
        chose: "Guests don't need anything. The link opens in any browser, they type their name and tap I'm in, and they can vote without an account.",
        why: "A plan only works if the whole group gets in, so I designed for the least interested friend.",
        cost: "Without accounts, Dibby can't tell that two Sams are the same person. Testers who opened the link inside Messenger or Instagram sometimes ended up on a plan twice, so now the page offers to open in Safari, and the organiser can merge the doubles.",
      },
      { type: "h3", text: "2. Only ask for what's needed to finish the task" },
      {
        type: "decision",
        problem: "Most apps want your email on the first screen, before they've done anything for you.",
        instead: "A sign-up wall in front of everything",
        chose: "Each step asks for a bit more and gives a bit more back. Your name gets you into the plan, an email unlocks the group chat, an account puts plans in your calendar, and the app adds saved crews and notifications.",
        why: "I think people are happy to hand over details once something has already worked for them.",
        cost: "Crews and notifications only live in the app, so a lot of guests will never see them. I'm fine with that, because they still made it to the plan.",
      },
      { type: "h3", text: "3. Vote on places together" },
      {
        type: "decision",
        problem: "Polls in a group chat rarely decide anything. Everyone ticks every option to be nice, it ends in a tie, and the plan goes back to \"whatever works for everyone\".",
        instead: "A plain poll where you can tick as many options as you like",
        chose: "Everyone going gets up to three picks, but never as many as there are options, so you have to leave something out. The top pick wins. Anyone who's in can add a place, and the organiser can switch to one vote each, or ask people to cross out the days they can't do.",
        why: "If a vote can't pick a winner, it's not much use. Making people choose is what gets a table booked.",
        cost: "There are more rules than a normal poll, and someone's second favourite always loses.",
      },
      { type: "h3", text: "4. Split the bill without chasing anyone" },
      {
        type: "decision",
        problem: "At the end of the night one person has paid and everyone owes them. Chasing friends for money is awkward, and it's worse in front of the whole group chat.",
        instead: "Taking payments inside the app",
        chose: "Dibby works out who owes what and shows the PayID, and you pay in your own banking app. Only you and the person who paid can see your share. Everyone else just sees something like \"4 of 6 settled\".",
        why: "Nobody should get called out in front of the group. It also means Dibby never touches your money, which is one less thing to trust it with.",
        cost: "Dibby never handles the money, so it can't take a cut. For groups that don't want to do the maths, there's a wheel you can spin to pick who shouts.",
      },
      {
        type: "p",
        text: "Dibby is free, with no premium tier. If ads ever come, they'll live in Places, a separate part of Dibby for finding spots, and they'll stay out of planning and voting.",
      },
      {
        type: "p",
        text: "Safety was the one thing I never treated as optional. A plan anyone can open from a link could easily attract spam, so guests can vote, but only people who've added an email can post in the chat. Reporting, blocking and a banned-words filter were all in before I sent the app to Apple.",
      },
      { type: "h2", text: "Every feature moves a plan forward" },
      {
        type: "p",
        text: "Rather than a list of features, I planned Dibby as one loop. A plan gets made, shared, voted on, locked in, attended, paid for and remembered, and then the recap asks if you want to go again with the same crew.",
      },
      {
        type: "p",
        text: "If a feature didn't help a plan get to the next step, it went on the later list. That list is very long, which is probably the only reason one person has managed to ship this.",
      },
      { type: "diagram", name: "loop" },
      { type: "h2", text: "Make a plan one question at a time" },
      {
        type: "p",
        text: "This took me three goes. The first version was a form, which worked but felt like filling in paperwork.",
      },
      {
        type: "p",
        text: "Next I tried a chat. You type \"dumplings fri arvo near Newtown\" and Dibby fills in the what, when and where. It was fun, but I couldn't tell if it was actually better, so I kept the form as the default and put the chat on its own page to compare the two properly.",
      },
      {
        type: "p",
        text: "The app now does a bit of both. There's one question per screen in big text, and Dibby asks each one in a different pose, but you can still type the whole plan on the first screen if you'd rather. Times are parts of the day, like arvo or late, because not every plan is dinner. Your name comes last, once you've already made something.",
      },
      {
        type: "shots",
        dir: "/work/dibby/screens",
        ratio: "390/844",
        items: [["hello.webp", "Hello"], ["what.webp", "What"], ["when.webp", "When"], ["name.webp", "Your name"]],
        alt: "Four iPhone screens: Dibby says hello, what are we doing with Dumplings in Haymarket typed in, when are we going with Friday 4 December at 8pm picked, and last thing, what's your name",
        caption: "Hello, what, when and your name. The where step sits between when and name",
      },
      {
        type: "decision",
        problem: "Dibby can turn a sentence into a plan, but if it gets Friday wrong, people turn up on the wrong night.",
        chose: "It only uses the day and time you actually typed and never fills in a guess. If you don't say where, it asks.",
        why: "I'd rather Dibby ask a question than be confidently wrong.",
      },
      { type: "h2", text: "Get everyone in with one link" },
      {
        type: "p",
        text: "The organiser shares one link. When your mates open it, they see the plan laid out like a ticket, with when, where, who's going and a big \"You coming?\".",
      },
      {
        type: "p",
        text: "Then they vote on where to go, with photos from Google Maps.",
      },
      {
        type: "shots",
        dir: "/work/dibby/screens",
        ratio: "390/844",
        items: [["its-on.webp", "It's on"], ["guest.webp", "The guest"], ["vote.webp", "The vote"]],
        alt: "Three iPhone screens: It's on, with a share to the group chat button; a guest landing on the plan with You coming and I'm in; and the vote with Din Tai Fung in front on three votes",
        caption: "The plan once it's on, what your mates see when they open the link, and the vote. There's no sign-up screen anywhere",
      },
      { type: "h2", text: "A character that shows what's happening" },
      {
        type: "p",
        text: "The app was first called dibs, and the helper in the chat was called Dibby. I renamed the whole thing after the character, so there's one name to remember. You still call dibs.",
      },
      {
        type: "p",
        text: "The first logo, a hands-up mark, never looked right, so I redid it as Dibby waving on violet. Later I changed the face to open eyes and a small smile, because the first one looked a bit off.",
      },
      {
        type: "figure",
        src: "/work/dibby/dibby-poses.webp",
        alt: "Eight poses of Dibby, a lime 3D character, on violet: waving, on a phone, thinking, pointing, cheering, shrugging, reading a map and asleep",
        caption: "Each pose shows up somewhere specific: thinking while Dibby searches, shrugging when it finds nothing, and holding the map upside down on a page that doesn't exist",
        width: 1540,
        height: 820,
      },
      {
        type: "p",
        text: "The poses tell you what's going on. Thinking means it's working, and cheering means your plan's been made. I kept movement to loading and a few small moments, and if your phone is set to reduce motion, Dibby stays still.",
      },
      { type: "h2", text: "The website and app always match" },
      {
        type: "p",
        text: "Before most of the screens, I set up Dibby's look: violet and lime, a chunky headline font, and a kit of ready-made parts like buttons and cards.",
      },
      {
        type: "p",
        text: "Every colour and font lives in one file. A script turns that into styles for both the website and the app, and checks that all the text is readable in light and dark mode, so the two can't drift apart. Where they do the same job, I treat the website as the reference and fix the app to match.",
      },
      { type: "h2", text: "Fix it once, fixed everywhere" },
      {
        type: "p",
        text: "You don't need to know this to use Dibby, but it's the reason one person can run it. The website and the app share the same code for the fiddly parts, like splitting bills, counting votes and working out who can see a plan. They also talk to the same server, so when I fix something, it's fixed in both.",
      },
      { type: "diagram", name: "stack" },
      {
        type: "p",
        text: "I built privacy in from the start. Your location is rounded to about 100 metres, only used to find places nearby, and never saved or sent to the AI. Dibby asks before anything goes to Anthropic, the company behind the AI it uses. I also have a small dashboard that shows what the AI costs per plan, so I can keep it free.",
      },
      { type: "h2", text: "Launching it to students" },
      {
        type: "list",
        items: [
          "A soft launch on socials, then a beta until O-Week in February 2027, when version two arrives with crews",
          "A short update email every fortnight, written from what actually shipped, for testers who opted in",
          "The iPhone app in TestFlight, Apple's beta app, with everything Apple asks for ready for review",
          "A launch film made with Runway, about the night out rather than a tour of screens",
        ],
      },
      {
        type: "p",
        text: "Dibby also lives in the chat itself. I made two WhatsApp sticker packs: 16 for planning, like \"dibs!\", \"I'm in\" and \"split to the cent\", and 24 in Aussie and Gen Z slang, like \"heaps keen\", \"say less\" and \"we're cooked\". There are GIF versions too, tagged for Giphy, so Dibby can turn up in GIF search.",
      },
      {
        type: "p",
        text: "Plans start in the group chat, so I wanted Dibby to be there too. Whenever someone sends a Dibby sticker, the whole group sees it, even if they've never heard of the app.",
      },
      {
        type: "stickerchat",
        caption: "Try it: pick a sticker and send it to the group. These are the real packs, in a pretend chat",
      },
      { type: "h2", text: "What I did" },
      {
        type: "list",
        items: [
          "Product: the problem, who it's for, the loop, what's free and what waits",
          "Design: every screen on the website and iPhone, plus the words and the voice",
          "Brand: the name, the logo, Dibby and the launch film",
          "Code: the website, the app, the server and the AI features",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "In a group app, most people didn't choose to be there. Designing for them mattered more than designing for the organiser",
          "When I couldn't decide between two versions, putting both live and comparing them was quicker than going back and forth in my head",
          "Doing both the design and the engineering, my hardest calls were about what to leave out",
          "I only used Dibby's poses where they told people something",
          "It isn't finished. Crews, Android and the bigger launch are still to come",
        ],
      },
      { type: "h2", text: "Try it" },
      {
        type: "links",
        items: [
          { label: "dibby.social: make a plan, no sign-up", href: "https://dibby.social" },
          { label: "The launch film on YouTube", href: "https://www.youtube.com/watch?v=g_aLxWdFYg8" },
        ],
      },
    ],
  },
  {
    slug: "picasso",
    title: "Picasso",
    subtitle: "Getting every IR product to look like it came from the same company, as the only designer",
    date: "2026",
    duration: "April 2026 to now, version 2 shipped October 2026",
    squad: "Ee, with IR's front-end engineers",
    role: "Sole designer, wrote the colours, parts and docs",
    cover: {
      src: "/work/picasso-cover.png",
      width: 1440,
      height: 662,
      alt: "A Clarion screen fragment built on Picasso",
    },
    summary:
      "When I joined Integrated Research there was no design team, so each product looked like whoever had built it, with its own blues, buttons and error messages. I was the only designer and couldn't be in every meeting. Picasso is what I built instead: a shared set of colours, ready-made parts and rules that make the right screen the easiest one to build. Engineers use it, and so do the AI coding tools they work with.",
    label: {
      origin: "Integrated Research, Sydney",
      producer: "Ee, one designer, built with IR's front-end engineers",
      lot: "No. 03",
      process: "Written in code first, Figma copies it",
      varietal: "Design system that people and AI tools can read",
      altitude: "Every IR cloud product, 60 ready-made parts",
      harvest: "2026, ongoing",
      roast: "In use, version 2",
    },
    notes: ["One set of colours", "No made-up colours", "AI readable"],
    blend: { research: 10, systems: 50, ui: 15, code: 25 },
    recipe: [
      { k: "Dose", v: "138 named colours, 60 ready-made parts, 5 ways to re-theme, 2 brands" },
      { k: "Grind", v: "Colours and rules in code first, then parts, then the docs and Figma, all from one place" },
      { k: "Temperature", v: "Button text must stay readable, so colours are worked out, not picked by eye" },
      { k: "Time", v: "One version number for Figma, code and docs, released together" },
      { k: "Yield", v: "Clarion and the provisioning portal look like one company, whether a person or an AI builds the screen" },
    ],
    impact: [
      "One set of colours and parts behind Clarion, the provisioning portal and IR's future cloud products",
      "Adding a brand means making a few choices, rather than copying the whole system",
      "AI coding tools read the same rules as engineers, so they can't make up a colour",
      "Every part shows up live in the docs, with examples and the words to use",
      "746 automatic checks catch unreadable text, broken right-to-left layouts and off-brand colours before anyone reviews the work",
    ],
    body: [
      { type: "h2", text: "Why IR needed a design system" },
      {
        type: "p",
        text: "I joined IR in April 2026 as its first product designer. IR is a listed software company with several products, including Prognosis and Clarion, and until then whoever built a product also designed it. So every product had its own blues, its own buttons and its own way of saying something had gone wrong.",
      },
      {
        type: "p",
        text: "I couldn't sit in on every team's meetings, so designing screens one at a time was never going to keep up. I needed the right screen to be the easiest one to build, even when I wasn't in the room.",
      },
      { type: "h2", text: "Building it in four steps" },
      {
        type: "numbered",
        items: [
          "First I went through every product and the old Figma files and wrote down everything that was broken, like a see-through button that somehow had a background, or a pop-up with both a button and a close. That list became the things Picasso must never do.",
          "Then colours and spacing, written as code first, with Figma getting a copy rather than being where decisions were made.",
          "Then the parts, starting with buttons because they sit inside almost everything. After that came forms, pop-ups and tables, then the monitoring parts you can't get off the shelf, like gauges, small charts and a threshold slider.",
          "I wrote the docs alongside the parts. A part wasn't done until it had guidance and the words for its empty, loading and error states.",
        ],
      },
      {
        type: "p",
        text: "I built it with IR's front-end engineers. We agreed that Figma decides how a part behaves and the code decides the exact values, and neither side changes the other without checking.",
      },
      { type: "h2", text: "Change it once, it updates everywhere" },
      {
        type: "p",
        text: "Most design systems start in Figma and get copied into code, and the two slowly drift apart. I did it the other way round. Everything lives in code, the docs show the real parts, and Figma is synced from the same values, so a change only has to be made once.",
      },
      {
        type: "figure",
        src: "/work/picasso/docs-home.webp",
        alt: "The Picasso docs home: the colour and parts packages, built on Tailwind, Radix and React, with the Clarion and Vantage brands",
        caption: "The docs site. Figma, code and docs always share one version number",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Try it" },
      {
        type: "p",
        text: "A brand in Picasso is six choices: a colour, warm or cool greys, how round the corners are, spacing, the main font and the code font. Pick a brand below, slide the colour around or hit shuffle, and four real Clarion screens follow along, because none of the parts know their own colours. Watch the line under the colour too. It shows Picasso darkening the colour just enough for white text to stay readable, which is what keeps buttons looking alike across brands.",
      },
      { type: "picasso" },
      { type: "h2", text: "Add a new brand with one small file" },
      {
        type: "p",
        text: "Each brand is one small file. It picks a colour, warm or cool greys, roundness, spacing and fonts, and everything else follows. I tested it with a second brand, Vantage, before anyone actually needed one.",
      },
      {
        type: "figure",
        src: "/work/picasso/create-a-brand.webp",
        alt: "Picasso's Create a brand page: a colour picker making a full range of shades beside a live monitoring screen that re-themes as you change it",
        caption: "Pick a colour, greys, roundness, spacing and fonts, and watch real parts change",
        width: 1600,
        height: 1000,
      },
      {
        type: "p",
        text: "Colour was the hardest part. Some brand colours are too light to put white text on, and the easy fix is to switch to dark text, but then buttons look different in every brand. So Picasso darkens the colour just enough for white text to pass the accessibility standard, and the only thing that changes between brands is the hue.",
      },
      {
        type: "p",
        text: "Status colours never change with the brand. Green always means healthy, amber means a warning and red means something's wrong, whatever colour the brand is.",
      },
      { type: "h2", text: "AI tools build screens that stay on brand" },
      {
        type: "p",
        text: "Every docs page also comes as plain text for AI tools. When Claude Code or Figma's AI builds a screen for IR, it reads Picasso's rules first. Because it has the full colour list, it doesn't make colours up, and the writing rules come along too, so the words sound like IR.",
      },
      {
        type: "code",
        text: "# https://ir-picasso.vercel.app/llms-tokens.txt\n\nbg/app            surface-app        light #F8FAFC   dark #121926\nbg/canvas         surface-canvas     light #EEF2F6   dark #0A0E15\nbg/card           surface-card       light #FFFFFF   dark #202939\nstatus/healthy    status-healthy     light #079455   dark #47CD89\nstatus/warning    status-warning     light #DC6803   dark #FDB022\nstatus/critical   status-critical    light #D92D20   dark #F97066\n\n# Never use a raw hex. Every colour in Picasso is one of these.",
        caption: "What an AI tool sees. The same list drives the parts above",
      },
      {
        type: "p",
        text: "The full set grew past half a megabyte, which is a lot for an AI to read before it starts. So I added a small helper the AI can ask about one part at a time, which sends back about twenty lines on how to use it, its options, and the do's and don'ts.",
      },
      {
        type: "p",
        text: "When an AI still gets something wrong, I treat it as a gap in the docs. We note which rule was broken and fix the place where it was, or wasn't, written down.",
      },
      { type: "h2", text: "Mistakes get caught before review" },
      {
        type: "figure",
        src: "/work/picasso/colour-docs.webp",
        alt: "Picasso's colour page, opening with the rule never use a raw value, with examples of what to write instead",
        caption: "The colour docs start with the rule, then show what to write instead",
        width: 1600,
        height: 1000,
      },
      {
        type: "p",
        text: "People forget rules, so as much as possible gets checked automatically.",
      },
      {
        type: "list",
        items: [
          "Code that uses a made-up colour, or ignores the layout rules, gets rejected before review",
          "746 automatic tests, including every text and background pair in light and dark",
          "Works right to left from day one for Arabic, Hebrew and Persian, with numbers and addresses kept left to right",
          "Most things don't move, and anything that does respects people who've turned motion off",
        ],
      },
      { type: "h2", text: "What's in it" },
      {
        type: "list",
        items: [
          "Foundations: grid, spacing, roundness, type and colour",
          "Words: tone, capitals, button labels, errors, empty and loading states, numbers and time",
          "Parts: 60 live parts, from accordions to tooltips, including gauges and charts for monitoring",
          "Contributing: a checklist for new parts, and a way to report anything off-brand",
        ],
      },
      { type: "h2", text: "What changed" },
      {
        type: "list",
        items: [
          "One designer supporting several teams without having to be in all their meetings",
          "Unreadable text and off-brand colours get caught before review, rather than by customers",
          "Clarion and the provisioning portal now look like one company",
          "Still to measure: how much new work uses Picasso, and how often off-brand work gets reported",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "Build it with engineers. A lot of the best rules came from an engineer asking why they couldn't just do something",
          "If I have to look up what a name means, so will everyone else",
          "Check a number against the source before repeating it, including my own",
          "If a rule isn't checked automatically, people eventually stop following it",
        ],
      },
      { type: "h2", text: "Where it lives" },
      {
        type: "p",
        text: "The docs are at ir-picasso.vercel.app. Clarion and the provisioning portal are built on it. Next up: a command palette, a log viewer, a metrics view, and a way to check a prototype against the rules automatically.",
      },
    ],
  },
  {
    slug: "clarion",
    title: "Clarion",
    subtitle: "Telling call-centre agents, in plain words, whether they're ready for calls",
    date: "2026",
    duration: "April 2026 to November 2026",
    squad: "Ee, with IR's Clarion product and engineering team",
    role: "Sole product designer, designing and building in code",
    cover: {
      src: "/work/clarion/overview.webp",
      width: 1600,
      height: 1000,
      alt: "The Clarion overview: active computers, open alerts, an overall health score and a world map of computers by region",
    },
    summary:
      "In a call centre, a bad call often isn't the agent's fault. Their headset drops out or the Wi-Fi gets patchy, and the customer hears it before anyone else does. Clarion is a new product from Integrated Research that catches this early: a small app on each computer tells the agent whether they're ready for calls, and a dashboard shows IT which of a thousand computers needs help first. As IR's only product designer, I designed both and built them in React.",
    label: {
      origin: "Integrated Research, Sydney",
      producer: "Ee, the only designer, with the Clarion team",
      lot: "No. 04",
      process: "Designed in code, on Picasso",
      varietal: "Work software: a desktop helper and an IT dashboard",
      altitude: "Every agent's computer in a call centre",
      harvest: "2026",
      roast: "Working React product",
    },
    notes: ["Plain-language states", "See every computer", "Built on Picasso"],
    blend: { research: 20, systems: 20, ui: 35, code: 25 },
    recipe: [
      { k: "Dose", v: "One small desktop app and one dashboard" },
      { k: "Grind", v: "List every state the app can be in before drawing a screen" },
      { k: "Temperature", v: "Say what's wrong and what happens next, in words anyone can act on" },
      { k: "Time", v: "April to November 2026" },
      { k: "Yield", v: "A working product, built entirely from Picasso, in light and dark" },
    ],
    impact: [
      "Agents get one clear answer, ready for calls or not, with the reason in plain words",
      "The in-between states are designed too, like waiting for data or reconnecting",
      "IT sees which computers need help and why, without opening each one",
      "Each customer decides what counts as a warning, measure by measure",
      "Light and dark mode and every status colour come from Picasso, IR's shared design rules",
    ],
    body: [
      { type: "h2", text: "Catch call problems before the customer does" },
      {
        type: "p",
        text: "A headset drops out, the Wi-Fi gets patchy, or the calling app can't connect, and the customer hears it before anyone knows why. By the time the agent has logged a ticket and IT has gone looking, the call is long over.",
      },
      {
        type: "p",
        text: "Clarion keeps an eye on each agent's headset, network, computer and calling apps, like Teams, Zoom, Webex, Genesys Cloud and NICE CXone. It's for two people: the agent, who needs to know if they're ready for calls, and IT, who needs to know which of a thousand computers to help first.",
      },
      { type: "h2", text: "Agents know if they're ready for calls" },
      {
        type: "p",
        text: "The app lives in the system tray, the row of small icons by the clock. Most of the time it says one thing, \"You're ready for calls\", and stays out of the way.",
      },
      {
        type: "p",
        text: "When something goes wrong, that part turns amber or red and explains what happened in words an agent can act on. For example, it'll tell you your headphones disconnected and the call fell back to your laptop speakers, without any error codes.",
      },
      {
        type: "figure",
        src: "/work/clarion/widget-states.webp",
        alt: "Four Clarion states side by side: ready for calls, a weak Wi-Fi warning, headphones not working, and reconnecting with the last readings",
        caption: "Ready, weak Wi-Fi, headset not working, and reconnecting while keeping the last readings on screen",
        width: 2000,
        height: 598,
      },
      {
        type: "p",
        text: "Before drawing anything, I listed every state the app could be in. Working and broken were the obvious ones, but there was also checking the licence, not licensed, waiting for first data, failing to collect data and reconnecting, and each got its own design.",
      },
      {
        type: "p",
        text: "When the connection drops, the last readings stay on screen with the time they were taken, so the agent isn't left staring at a blank panel, or worse, an old green tick.",
      },
      {
        type: "p",
        text: "To show it to stakeholders and customers, I built a clickable demo of an agent's desktop in the middle of a video call. You can open Clarion from the tray, switch between agents and problems, and see exactly what each person would see.",
      },
      {
        type: "figure",
        src: "/work/clarion/widget-demo.webp",
        alt: "The Clarion demo: a pretend video call on an agent's desktop, with a panel for choosing an agent and making something go wrong",
        caption: "The live demo. Open Clarion from the tray, then make something go wrong",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "IT sees who needs help first" },
      {
        type: "p",
        text: "The IT side starts with the big picture: how many computers are active, how many alerts are open, and one overall health score. A map groups computers by region, so a problem in one office stands out from a problem everywhere.",
      },
      {
        type: "p",
        text: "Below that is a list of the computers that need attention, worst first, with the reason on each row, like lost data on the network, a slow connection, a broken audio driver or a calling app that can't be reached. Clicking one opens its details beside the list, so IT can sort it out without losing their place.",
      },
      {
        type: "figure",
        src: "/work/clarion/endpoint-detail.webp",
        alt: "Clarion's needs-attention list, with one computer open showing its call quality, delay, lost data and jitter",
        caption: "The list stays put while one computer's details open beside it",
        width: 1600,
        height: 1000,
      },
      { type: "h3", text: "Move between computers with the arrow keys" },
      {
        type: "p",
        text: "When something goes wrong at a site, IT usually works down the list one computer after another. Closing a panel, finding the next row and opening it again gets old by about the tenth computer.",
      },
      {
        type: "p",
        text: "So once a computer is open, the up and down arrow keys move to the previous or next one without closing the panel. A counter shows where you are, like 3 of 8, and the page link updates with each computer, so you can send a colleague exactly what you're looking at. Escape closes the panel. There are also buttons for the same moves, labelled for screen readers, so you don't need to know the shortcut.",
      },
      {
        type: "p",
        text: "You can try it below. Click a computer, then use the arrow keys. All the data in it is made up.",
      },
      { type: "clarionKeys" },
      {
        type: "figure",
        src: "/work/clarion/endpoints.webp",
        alt: "The Clarion list of every computer, filtered to those with alerts, showing status, location, network score and the latest alert",
        caption: "Every computer, filtered by alerts, location or status",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Each customer decides what counts as a problem" },
      {
        type: "p",
        text: "What counts as a warning in one call centre might be normal in another, so each customer sets their own limits for network quality, Wi-Fi signal, processor, memory and disk. Each one has a warning point and a critical point on a slider, with a note saying whether higher or lower is worse.",
      },
      {
        type: "figure",
        src: "/work/clarion/thresholds.webp",
        alt: "Clarion limit settings, with warning and critical points on sliders for network quality, Wi-Fi signal, processor, memory and disk",
        caption: "One rule per measure, for every computer unless one is set differently",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Built on Picasso, so dark mode came free" },
      {
        type: "p",
        text: "Clarion was the first product built on Picasso, IR's shared design rules, and the two grew up together. The status colours, health tiles, gauges and sliders all come from Picasso, and dark mode didn't need designing separately, because it comes from the same colours.",
      },
      {
        type: "figure",
        src: "/work/clarion/overview-dark.webp",
        alt: "The Clarion overview in dark mode",
        caption: "Dark mode, from the same colours",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "What I did" },
      {
        type: "list",
        items: [
          "Worked out the problem and the two people it's for: agents and IT",
          "Designed every state of the desktop app, including licence, data and connection states",
          "Designed the overview, the needs-attention list, the full computer list and the limit settings",
          "Wrote the words, so every problem comes with a plain reason",
          "Built it in React on Picasso, including the clickable demo",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "Working and broken are the easy states to design. Waiting, reconnecting and out of date are where people decide whether to trust it",
          "Building in code made the states feel real. Showing someone a demo where the headset drops out landed better than any static mock-up",
          "Building the product and the design system together meant the rules got tested on real screens straight away",
        ],
      },
      { type: "h2", text: "See it" },
      {
        type: "links",
        items: [
          { label: "The Clarion dashboard", href: "https://ir-clarion.vercel.app/" },
          { label: "Demo: open Clarion from the tray, then make something go wrong", href: "https://ir-clarion.vercel.app/widget#/demo" },
          { label: "Picasso, the design rules it's built on", href: "https://ir-picasso.vercel.app/" },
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
      "Iris is the platform under IR's new cloud products, starting with Clarion and then Vantage. Before a customer can use any of them, they need a tenancy, which is their own space on the platform: a sign-in page, a data region, the email domains that send people to it, a first admin, and the products and licences they've bought. I designed both sides of this. The provisioning portal is where IR's DevSecOps team sets customers up and looks after them, and Iris Admin is where a customer's own admins manage users, access, sign-in and billing. Both are working prototypes in code.",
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
    notes: ["One place for every product", "Access by group", "Where every value comes from"],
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
      { type: "h2", text: "Set up a customer once, for every product" },
      {
        type: "p",
        text: "Clarion was the first product on Iris, and Vantage, for high-value payments monitoring, was next. Every new customer needed the same groundwork before either product was any use, and that groundwork belonged to neither product. If each team built its own version, a customer with two products would be set up twice, and nobody at IR would have one view of them.",
      },
      {
        type: "p",
        text: "So I designed the portal to be shared across all of IR's cloud products, rather than a Clarion admin page. It has two audiences: IR's DevSecOps team, who create and look after tenancies, and each customer's own admins, who shouldn't have to ask IR every time they want to add a user.",
      },
      { type: "h2", text: "Create a customer in one step" },
      {
        type: "p",
        text: "Creating a tenancy does one job. It sets up the company, the data region, the email domains that send people to the right sign-in page, and the first client admin, who gets an invite and can then invite everyone else. Products get added afterwards, on the tenant's Products tab. Keeping the two apart means the tenancy exists, and can be checked, before anyone starts arguing about licences.",
      },
      {
        type: "figure",
        src: "/work/provisioning/new-tenant.webp",
        alt: "The provision new tenancy form: company name and account code, an optional client account contact, the AWS region, email domains and the first administrator",
        caption: "Creating a tenancy: the company, its region and email domains, and the first client admin. Products are added afterwards",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "See everything about a customer on one page" },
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
        text: "Changing a plan is deliberate. Licences, billing cycle and expiry are all in one form, and the page says clearly that nothing changes for the customer until you hit save.",
      },
      {
        type: "figure",
        src: "/work/provisioning/tenant-products.webp",
        alt: "A tenant's Products tab: the Clarion subscription with admin and widget licences, and the plan configuration form",
        caption: "Plan configuration: licences, renewal and the flags the plan writes, held until you save",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "See where every setting comes from" },
      {
        type: "p",
        text: "Feature flags, the switches that turn features on and off, can be set in three places: a global default for every tenant, an override for one tenant, or the customer's product plan. The tenant's flag list shows which one won for each flag and links to the right place to change it. A tenant override beats the global default, and plan values get changed on the Products tab.",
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
      { type: "h2", text: "Spot problems across all customers" },
      {
        type: "p",
        text: "DevSecOps also needs to see across customers. Product plans lists every live subscription, with anything that needs attention on the row, like being behind the latest version, a failed sync, licences nearly full or an expiry coming up. You can select plans and resync them, or move them to another version, in one go.",
      },
      {
        type: "figure",
        src: "/work/provisioning/plans.webp",
        alt: "The product plans list across tenants, with version, licences used, status, sync state and expiry, sorted by expiry",
        caption: "Every live subscription, sorted by expiry, with what needs attention on each row",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Customers manage their own people" },
      {
        type: "p",
        text: "On the other side, customer admins get Iris Admin. Accounts and sign-in belong to Iris rather than Clarion, so this console is branded Iris, with every product sitting under it. It opens on the tenancy, the products and how many licences are left.",
      },
      {
        type: "figure",
        src: "/work/provisioning/client-home.webp",
        alt: "Iris Admin home for Acme Contact Centre: tenant ID, data region, products, licences used and the customer's Clarion and Vantage subscriptions",
        caption: "Iris Admin's home: the tenancy, its products and the licences left",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Give access by group" },
      {
        type: "p",
        text: "Access works the same way across every Iris product. IR sets a fixed list of roles, three for running Iris itself and three for each product, and customers give those roles to groups, either for the whole tenant or for one product. A product role can be limited to certain locations, so a manager in Sydney only sees Sydney's data.",
      },
      { type: "diagram", name: "access" },
      {
        type: "p",
        text: "I kept both lists flat on purpose. When a company syncs its groups from its sign-in provider, only direct members come across, so nested groups would quietly lose people the day a customer turned that sync on. And rather than a tree of country, area and office, a group just lists the locations it covers. Access is checked on the server too, in lists, search, the map and exports, so hiding something on screen is only there to keep things tidy.",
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
        text: "A few safeguards hold it together. There's always at least one Tenant Admin, you can't give anyone more access than you have, you can't remove your own admin access, and emergency (break-glass) accounts are always Tenant Admin. Anyone given a role directly, instead of through a group, gets flagged as an exception.",
      },
      {
        type: "figure",
        src: "/work/provisioning/client-users.webp",
        alt: "Users and access: everyone who can sign in to Iris, their groups, tenant role and product roles, with one person flagged as having a direct role",
        caption: "Everyone who can sign in, with direct roles flagged as exceptions",
        width: 1600,
        height: 1000,
      },
      { type: "h2", text: "Turn on single sign-on safely" },
      {
        type: "p",
        text: "Most customers want their people signing in with the work account they already have. The setup page explains why in plain terms first: one less password, and access ends when someone leaves. A test sign-in runs before it's switched on, and admins keep an emergency way in. It works with Entra ID, Okta, Google Workspace, Ping and any provider that uses the standard sign-in protocols (SAML or OIDC), and the setup can be sent straight to the customer's IT team.",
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
    slug: "iris",
    title: "Iris AI chat",
    subtitle: "Finding out why operators couldn't trust an AI chat, and showing what it should do instead",
    date: "2026",
    duration: "October to November 2026",
    squad: "Ee, with Iris's product owner, a colleague on the Iris team and the product managers",
    role: "Product designer: testing, playback workshop and prototype",
    cover: {
      src: "/work/iris/numbers.webp",
      width: 1440,
      height: 1300,
      alt: "The Iris prototype beside a Prognosis phone systems page. Iris answers how many endpoints are down, shows the working, says where each number came from, and flags where its count differs from the page",
    },
    summary:
      "Iris is the AI chat inside Prognosis, IR's monitoring product, where operators who watch phone systems and payment switches can ask questions about what's on their screen. I was asked to work out how to make it better for clients, with no brief beyond that. So I used it the way an operator would and checked every answer against the page it was reading. The biggest problem turned out to be trust rather than missing features. I turned what I found into four plain questions, ran a workshop where the product managers ranked them, and built a clickable prototype of what better could look like.",
    label: {
      origin: "Integrated Research, Sydney",
      producer: "Ee, the only designer, with the Iris team",
      lot: "No. 09",
      process: "Tested like an operator, every claim checked",
      varietal: "AI chat inside a monitoring product",
      altitude: "Operators watching phone systems and payment switches",
      harvest: "2026",
      roast: "Problems ranked, prototype built, not yet in the product",
    },
    notes: ["Problems before features", "Every number checked", "Four plain questions"],
    blend: { research: 45, systems: 10, ui: 30, code: 15 },
    recipe: [
      { k: "Dose", v: "Two rounds of testing, a re-test, and 45 failures logged once each" },
      { k: "Grind", v: "Ask what an operator would ask, then check the answer against the page" },
      { k: "Temperature", v: "Say what we saw, how sure we are, and nothing we can't back up" },
      { k: "Time", v: "October to November 2026" },
      { k: "Yield", v: "Four ranked themes, a shared failure checklist and an eight-screen prototype" },
    ],
    impact: [
      "Four themes the team agreed on, each written as an operator's question, not a feature",
      "The product managers ranked them: trust first, then context, then help with Prognosis, then readability",
      "A shared checklist of 45 failures, each with the exact question, the answer and what the page showed",
      "A clickable prototype covering all four themes, so the team could try the fixes for themselves",
      "Every finding tagged as seen, inferred or assumed, so nobody acts on a guess",
    ],
    body: [
      { type: "h2", text: "The brief: make Iris better" },
      {
        type: "p",
        text: "Iris is IR's first AI product. It sits in a panel beside Prognosis, which call-centre and payments teams use to watch their phone systems and payment switches. You can ask it things like \"what needs my attention right now?\" and get an answer in plain words.",
      },
      {
        type: "p",
        text: "I was asked to look at how to make Iris better for clients. There was no brief beyond that. The product owner had a ticket with feedback, mostly asking for features: saved conversations, search, charts.",
      },
      {
        type: "decision",
        problem: "The ticket already had answers in it. If I read it first, I'd go looking for those answers.",
        chose: "I tested Iris myself first, and read the ticket afterwards to see where it agreed.",
        why: "Seeing where the product actually fails tells you why people are asking for those features in the first place.",
        instead: "Starting from the feature list and designing each request",
      },
      { type: "h2", text: "Testing Iris like an operator" },
      {
        type: "p",
        text: "A note on data: all testing happened in IR's demo environment, never on a customer's system. Every number, company and system name on this page and in the screenshots is dummy data made up for demos and testing. It doesn't reflect any real customer, and names in the screenshots are blurred anyway.",
      },
      {
        type: "p",
        text: "I spent several sessions in IR's demo environment acting as an operator. I asked the questions an operator would ask during a shift, then checked every answer against the dashboard Iris was meant to be reading. I took screenshots of everything.",
      },
      {
        type: "p",
        text: "Some of it worked well. With page sharing turned on, Iris read the page correctly, broke numbers down and was honest when pushed. But a pattern kept coming up:",
      },
      {
        type: "list",
        items: [
          "Iris only saw the page when a toggle was on. It was off by default and switched itself off every time you changed page",
          "Move pages, ask about \"this page\", and Iris answered about the page you'd just left",
          "The page showed 739 phones down. Asked how many weren't registered, Iris said 994, and didn't say where its number came from or why it was different",
          "Asked if a number was normal, it gave an industry range with no source. Asked to write a shift handover note, it called that guess the system's normal range",
          "A chart asked for 30 days covered about 10, on a scale where a tiny change looked like a crash",
          "Asked how to print the page, it said it knew nothing about the page's controls, with the Print button on screen. Asked how to set up an alert, it said that was outside what it could help with",
        ],
      },
      {
        type: "p",
        text: "The common thread was that Iris presented a guess the same way as a number it had read from the page. For someone about to act on an alarm, or hand over to the next shift, that's a real problem.",
      },
      { type: "h2", text: "Making sure the findings were real" },
      {
        type: "p",
        text: "The demo environment has live data that jumps around, so before playing anything back, I re-tested every finding in fresh conversations to check whether it was a real problem or just the data moving.",
      },
      {
        type: "p",
        text: "That changed the story. At first I thought Iris was contradicting the page. The re-test showed something more useful: Prognosis's own pages disagreed with each other, and Iris answered from its own data without saying which source it used or how old it was. An operator had no way of knowing which number to trust.",
      },
      {
        type: "decision",
        problem: "A finding that turns out to be wrong in front of the team undoes all the others.",
        chose: "Every claim in the playback was tagged: seen on screen, inferred from what Iris said, or assumed from how these systems usually work. Anything not seen got an asterisk.",
        why: "People could disagree about priorities, but nobody had to wonder whether a finding was real.",
      },
      { type: "h2", text: "Four problems to fix, in plain words" },
      {
        type: "p",
        text: "My first playback had six problem areas and twelve problems, which was too much for a room to take in. So I regrouped them around the question an operator is really asking:",
      },
      {
        type: "numbered",
        items: [
          "Context: does Iris know what I'm looking at?",
          "Trust: can I trust this answer?",
          "Readability: can I read it at a glance?",
          "Guidance: can Iris help me use Prognosis?",
        ],
      },
      {
        type: "p",
        text: "Each theme came with what we saw, one real example, and what needs to be true afterwards. Keyboard and screen-reader gaps didn't fit any theme, so I kept them separate instead of forcing them in. For example, the page-sharing toggle couldn't be reached with the Tab key, so a keyboard user had no way to turn on the setting that lets Iris see the page.",
      },
      {
        type: "decision",
        problem: "The ticket asked for saved conversations and charts, and it was tempting to write those up as problems with new names.",
        chose: "I kept the playback on what was wrong and why, and left how to fix it for later. Each feature request was traced back to the operator question it answered, and solution ideas went into a parking lot.",
        why: "Saved conversations fit under Context and charts under Readability. Nothing in the ticket touched Trust, which is the theme that decides whether people use Iris at all.",
      },
      { type: "h2", text: "Where Iris could beat other tools" },
      {
        type: "p",
        text: "I also looked at four other monitoring tools with AI chat: Grafana, Datadog, Dynatrace and New Relic. Most were good at context, knowing which page or alert you'd started from, and Datadog will act on a request rather than turning it away. None of them clearly showed where a number came from or how fresh it was, so trust looked like an opening for Iris rather than something to catch up on.",
      },
      { type: "h2", text: "Getting the team to agree on priorities" },
      {
        type: "p",
        text: "The product managers deciding priorities rarely used Iris, since they were focused on other parts of Prognosis. So the workshop couldn't depend on knowing the product.",
      },
      {
        type: "p",
        text: "I ran it as a one-hour session on a FigJam board with four zones, in order: 15 minutes walking through the four themes, 20 minutes ranking them, 15 minutes on where the votes split, and 10 minutes on what we still didn't know. The ground rules sat at the top: themes rather than features, one idea per sticky, no Iris experience needed, and a reminder that the findings came from a demo environment, so they were observations rather than measurements.",
      },
      {
        type: "figure",
        src: "/work/iris/workshop-board.webp",
        alt: "The Iris UX playback workshop board in FigJam: a Start here zone with the agenda and ground rules, then zones for the four themes, ranking, discussion and close, and a parking lot of solution ideas underneath",
        caption: "The whole board. Start here, then the four themes, ranking, discussion and close, with a parking lot below for solution ideas",
        width: 2400,
        height: 1331,
      },
      {
        type: "p",
        text: "Each theme had a card with what we saw, one real example from testing, and what needs to be true afterwards. That gave people enough to judge a theme without having used Iris.",
      },
      {
        type: "decision",
        problem: "If ranking needs Iris experience, the one person who knows it best sets the order.",
        chose: "Everyone ranked on two questions anyone can answer: how bad is it when it happens, and how often would an operator run into it? People voted silently with stamps, thumbs up for high impact and thumbs down for lower, and then we talked about where the votes split.",
        why: "The product managers know their customers, so they could judge what would hurt them without knowing Iris.",
      },
      {
        type: "figure",
        src: "/work/iris/workshop-ranking.webp",
        alt: "The ranking zone: four theme cards above a line with thumbs-up stamps, the same cards below the line with thumbs-down stamps, and a final order card reading Trust, Context, Guidance, Readability",
        caption: "The ranking. Trust drew the most high-impact votes and Readability the most lower-impact ones. The final order is on the right",
        width: 1940,
        height: 810,
      },
      {
        type: "p",
        text: "I'd suggested Context and Trust as high priority. The room put Trust first, then Context, then Guidance, then Readability. Trust got six high-impact votes and Context four. Readability got five lower-impact votes and finished below Guidance.",
      },
      {
        type: "p",
        text: "In the discussion, people added things I'd missed. Answers should show their sources, the way some AI search tools do, and they should be easy to export and share. An answer should also work both for someone who knows the system well and someone who doesn't, with just enough detail to act on.",
      },
      {
        type: "p",
        text: "Solution ideas weren't banned, just parked. Anything starting with \"we need\" went into a parking lot under the theme it would help, which kept the ranking about problems. We finished on what we still didn't know:",
      },
      {
        type: "list",
        items: [
          "Who uses Iris today, how often, and for what?",
          "What have clients actually said about it?",
          "Which data does Iris read, how fresh is it, and should it match the page?",
          "Is page sharing off by default on purpose?",
          "Should Iris answer questions about using Prognosis itself?",
          "Keyboard and screen-reader gaps: a fifth theme, or work for the design system?",
        ],
      },
      { type: "h2", text: "A prototype the team could try" },
      {
        type: "p",
        text: "Agreeing on the problems was only half the job. I built a clickable prototype in code that matches Prognosis's current look, with scripted answers and recreated demo data, so the team could try each fix. It has eight screens across the four themes, and each one links back to the failures it fixes.",
      },
      {
        type: "note",
        text: "All product screenshots use made-up demo data, not real customer data. Names are blurred.",
      },
      {
        type: "figure",
        src: "/work/iris/page-aware.webp",
        alt: "Prototype: the Iris panel opens with 'Iris can see: All PBXs', summarises the page, and answers what needs attention first with the numbers it read and where they came from",
        caption: "Context. Iris says what it can see, greets you with a summary of the page, and every answer says where it read the numbers",
        width: 1440,
        height: 1300,
      },
      {
        type: "figure",
        src: "/work/iris/numbers.webp",
        alt: "Prototype: an answer with the working shown, a 'Different from the page' callout explaining why the counts differ, and an editable assumption",
        caption: "Trust. Show the working, say when a number is different from the page and why, and list what was assumed so you can change it",
        width: 1440,
        height: 1300,
      },
      {
        type: "figure",
        src: "/work/iris/changing-page.webp",
        alt: "Prototype: after moving to the Alerts page, earlier answers are faded and marked as being about the previous page, with an offer to start a new chat",
        caption: "Context, again. Change page and the earlier answers are marked as being about the page you left",
        width: 1440,
        height: 1300,
      },
      {
        type: "figure",
        src: "/work/iris/chart.webp",
        alt: "Prototype: a call-quality chart on a full 1 to 5 scale with axis titles, and a note saying 30 days were asked for but only 10 are available",
        caption: "Readability. A full scale, labelled axes, and saying plainly when the data doesn't cover what you asked for",
        width: 1440,
        height: 1300,
      },
      {
        type: "figure",
        src: "/work/iris/guidance.webp",
        alt: "Prototype: asked where closed alerts are, Iris points to the Closed Alerts link with a Show me button, and each alert row has an Explain button",
        caption: "Guidance. A direct answer about using Prognosis, a 'Show me' that highlights the real control, and 'Explain' on every alert",
        width: 1440,
        height: 1300,
      },
      {
        type: "p",
        text: "Where we didn't know something yet, like exactly how Iris counts a device as down, the prototype says so in brackets rather than making it up, which is what I wanted Iris to do too.",
      },
      { type: "h2", text: "What the team kept" },
      {
        type: "list",
        items: [
          "A shared failure checklist: 45 failures under the four themes, each with the question, Iris's answer, what the page showed and how sure we are, so the team can re-test as fixes land",
          "Every solution idea linked to the failures it fixes, ready to score on effort and reward",
          "A check of which parts of the fixes could be built from Picasso, IR's design system. Iris's chat was built on a different component library, a choice worth making on purpose",
          "Open questions for the team: who uses Iris today, what clients have said, which data Iris reads, and whether page sharing is off by default on purpose",
        ],
      },
      { type: "h2", text: "What I did" },
      {
        type: "list",
        items: [
          "Tested Iris as an operator across phone systems, payments and alerts, and logged the evidence",
          "Re-tested every finding to separate real problems from demo data",
          "Turned the findings into four themes and wrote the playback deck and speaker notes",
          "Designed and ran the ranking workshop for product managers",
          "Built the clickable prototype and the shared failure checklist",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "With an AI tool, an answer that's usually right but always sounds sure can do more harm than one that admits what it doesn't know",
          "I'll keep reading feature requests after I've seen the problem for myself",
          "Check your own findings as hard as you check the product. My first read of the biggest problem was wrong",
          "People can rank a product's problems without knowing it well, as long as they have the right questions to judge by",
          "Still to measure: once fixes ship, whether operators act on Iris's answers without checking the dashboard first",
        ],
      },
    ],
  },
  {
    slug: "chameleon",
    title: "Chameleon",
    subtitle: "Design it once, and every bank wears it in its own colours",
    date: "June 2023",
    duration: "A year of planning and building, then ongoing support",
    squad: "2 product designers, 3 front-end engineers, 1 delivery manager",
    role: "Design lead for the system",
    cover: {
      src: "/work/chameleon/cover.webp",
      width: 1440,
      height: 1024,
      alt: "Chameleon parts shown in three bank brands",
    },
    summary:
      "mx51 makes the payment apps and dashboards that Australian banks and payment companies give to the businesses they work with, and every bank wants all of it in its own brand. Chameleon is the design system that made that manageable: a shared kit of colours, ready-made parts and rules, so we could design something once and have it show up in every bank's colours. It helped a small team keep up as the company grew quickly.",
    label: {
      origin: "mx51, Sydney",
      producer: "Ee, 2 designers, 3 engineers, 1 delivery manager",
      lot: "No. 02",
      process: "Design in a pretend bank, then swap the brand",
      varietal: "Shared design kit for many brands",
      altitude: "3 banks, 100+ point-of-sale partners",
      harvest: "June 2023, ongoing",
      roast: "In use",
    },
    notes: ["Consistency", "Half-day setup", "Accessible by default"],
    blend: { research: 15, systems: 55, ui: 20, code: 10 },
    recipe: [
      { k: "Dose", v: "2 designers, 3 front-end engineers" },
      { k: "Grind", v: "Colours first, then parts, then the how-to docs" },
      { k: "Temperature", v: "Bank-level accessibility, from start to finish" },
      { k: "Time", v: "12 months to build, then ongoing support" },
      { k: "Yield", v: "A new bank set up in half a day, down from two weeks" },
    ],
    impact: [
      "Setting up a new bank's brand went from two weeks to half a day",
      "One set of parts for every brand, so features ship once",
      "Accessibility standards that banks require (WCAG 2.1) met by default",
      "Far less back and forth between design and engineering on the basics",
    ],
    body: [
      { type: "h2", text: "Every new bank took two weeks" },
      {
        type: "p",
        text: "As mx51 signed big Australian banks and more than a hundred point-of-sale partners (the companies behind shop tills), the old way of working stopped holding up. Each product had grown its own look, every new bank meant rebuilding screens by hand in its colours, and accessibility was checked by hand at the end rather than built in.",
      },
      {
        type: "p",
        text: "So we designed everything once for a pretend bank called Gecko Bank, and then built a way to swap the whole thing into any real bank's brand.",
      },
      { type: "p", text: "The four problems we were solving:" },
      {
        type: "list",
        items: [
          "Products that looked different from each other",
          "Lots of effort to set up each new bank",
          "Accessibility that had to meet bank standards",
          "Slow, repetitive handovers between design and engineering",
        ],
      },
      { type: "process" },
      { type: "h2", text: "Design once, ship in every bank's brand" },
      {
        type: "p",
        text: "Chameleon became the one place design and engineering both work from at mx51. It holds the colours and spacing, a library of ready-made parts and docs on how to use them, and a bank's branding gets generated in minutes instead of being rebuilt by hand.",
      },
      {
        type: "list",
        items: [
          "Consistent: the same parts in every brand",
          "Faster: nobody designs or builds the same thing twice",
          "Accessible: the standards are built into every part",
          "Ready to grow: a new bank's look in minutes",
        ],
      },
      {
        type: "video",
        src: "https://www.loom.com/embed/8aa57d6a9ab040e99778e8a9438bbd3e?sid=e0a92cc1-9edb-41c1-81e8-e2d6bf26dfa5&hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true",
        title: "Chameleon design system explainer",
        caption: "The short explainer made for mx51 staff. It shows how we settled the colours first, so every product stayed in step",
      },
      { type: "h2", text: "What's inside" },
      {
        type: "p",
        text: "Chameleon is built on Material 3, Google's design system for Android. The terminals run Android, so every part in Figma has a matching part the engineers already know. It's organised from smallest to biggest:",
      },
      {
        type: "list",
        items: [
          "Basics: colour, type, spacing, shadows, icons and each bank's logo, plus layouts for every terminal screen size",
          "Parts: around 25 standard pieces like buttons, chips and pop-ups, made bigger for fingers on a terminal",
          "Payment pieces off-the-shelf kits don't have: the keypad, the transaction screen, pairing, holding an amount (like a hotel deposit) and reports",
          "Screens: home, menu, keypad, end-of-day and transaction templates that new features start from",
        ],
      },
      {
        type: "p",
        text: "Each bank has its own Figma file built from the same library, with its colours and logos swapped in. When Westpac's health claiming app needed things payments didn't, like showing which patients are on a claim, it got its own health library beside Chameleon instead of a copy of it.",
      },
      { type: "h2", text: "What changed" },
      {
        type: "p",
        text: "Setting up a new bank went from two weeks to half a day. Building got noticeably faster, so updates shipped sooner, and day-to-day conversations between design and engineering moved on from pixels to product decisions, because the basics were already agreed.",
      },
      {
        type: "p",
        text: "It also became the base for the work that followed. The merchant app ships to every bank through it, and the Westpac health app was built beside it.",
      },
      {
        type: "links",
        items: [
          { label: "The merchant app, built on Chameleon", href: "/work/merchant-experience-app" },
          { label: "Westpac health claiming, with its own health library", href: "/work/westpac-health-claiming" },
        ],
      },
    ],
  },
  {
    slug: "westpac-health-claiming",
    title: "Westpac Health: Claim Now",
    subtitle: "A new way to claim from your health fund at the front desk",
    date: "2023 to 2025",
    duration: "From the first research board to the first release",
    squad: "Ee with mx51 product, engineering and testing, and Westpac's product, program and service owners",
    role: "Lead product designer",
    cover: {
      src: "/work/westpac-health/cover.webp",
      width: 3200,
      height: 2000,
      alt: "Three Claim Now screens on Westpac navy: the home screen asking to tap or swipe a health card, a claim being reviewed for one patient and one item, and the patient signature screen",
    },
    summary:
      "At the dentist or physio, you often tap your health fund card at reception. The fund pays its share and you pay the rest, called the gap. In most practices that runs on HICAPS, which NAB owns. Westpac wanted to compete, so mx51 built Claim Now, a claiming app for a payment terminal, from scratch. I was the lead designer, from the first research to the first release.",
    label: {
      origin: "mx51 for Westpac, Sydney",
      producer: "Ee, lead designer, with mx51 and Westpac",
      lot: "No. 05",
      process: "Research, then workshops, then screens and parts",
      varietal: "Brand new product: health claims on a payment terminal",
      altitude: "Dentists, physios and GPs, up to 200 practitioners on one terminal",
      harvest: "2023 to 2025",
      roast: "First release, built and delivered",
    },
    notes: ["Brand new product", "Built for the front desk", "Designed for things going wrong"],
    blend: { research: 30, systems: 20, ui: 45, code: 5 },
    recipe: [
      { k: "Dose", v: "Two typical users, four journeys mapped, one map of the whole service and five workshops" },
      { k: "Grind", v: "Claim, estimate, cancel, pay the gap, refund, bonuses, medical codes and every receipt" },
      { k: "Temperature", v: "A patient at the desk, a queue behind them and a fund answering in real time" },
      { k: "Time", v: "2023 to 2025, through the first release" },
      { k: "Yield", v: "Claim Now, and a set of health parts built beside Chameleon" },
    ],
    impact: [
      "A brand new product, from a research board to a complete claiming app",
      "Claim and pay the gap in one go, so the patient settles up before leaving the desk",
      "One terminal shared by many practitioners, each with their own passcode or one for everyone",
      "Things going wrong designed as carefully as things going right: declines, timeouts and an offline queue",
      "Five workshops, several with Westpac, that turned open questions into clear rules",
    ],
    body: [
      { type: "h2", text: "Taking on HICAPS" },
      {
        type: "p",
        text: "HICAPS is the default. Reception staff know it, patients expect it, and switching means a practice has to change how it works.",
      },
      {
        type: "p",
        text: "Westpac's plan had three stages. First, a standalone app on the terminal. Then extras like Medicare and the practice's own branding. Then connecting to the software practices already use. Claim Now was stage one, and it had to be good enough for a practice to switch.",
      },
      { type: "h2", text: "Understanding the front desk" },
      {
        type: "p",
        text: "I started with research into two typical people, a GP and a patient, and what each of them was thinking and feeling. Then I mapped the journeys of four roles: the practitioner signing up, the patient getting care, staff at the desk, and Westpac running it all behind the scenes.",
      },
      {
        type: "p",
        text: "After that came a service blueprint, which maps everything that happens for one claim, in front of the patient and behind the counter, from check-in to the fund and back.",
      },
      { type: "diagram", name: "blueprint" },
      {
        type: "p",
        text: "It changed how we thought about the job. A claim happens at reception, with the patient watching, a queue building behind them, and a health fund deciding in real time.",
      },
      {
        type: "p",
        text: "The GP worried about anything that broke the practice's routine. The patient hated waiting and confusing bills. And HICAPS's weak spots were a complicated screen, poor links to other software and slow processing.",
      },
      {
        type: "p",
        text: "One line in our requirements summed it up: the patient only cares about getting their claim and getting out. That became the test for every screen, and it meant fewer taps for staff, because every tap is time the patient spends waiting.",
      },
      { type: "h2", text: "1. Claim and pay the gap in one go" },
      {
        type: "decision",
        problem: "A claim and the patient's gap payment are two separate transactions. One early idea let the practice send the claim now and collect the gap later.",
        instead: "Leaving claims as \"claimed but not paid\" for staff to chase",
        chose: "The claim goes straight into the gap payment, on the same terminal, in one go.",
        why: "Collecting later relies on the patient coming back. Westpac's product lead wanted everything done at the desk, and the research agreed.",
      },
      {
        type: "shots",
        dir: "/work/westpac-health/screens",
        items: [["claim-home.webp", "Home"], ["claim-patient.webp", "Patient"], ["claim-provider.webp", "Practitioner"], ["claim-item.webp", "Item"], ["claim-review.webp", "Review"], ["claim-signature.webp", "Signature"]],
        alt: "Six Claim Now screens in order: home, choose patient, choose practitioner, choose item, review claim and signature",
        caption: "Tap the card, check the patient, pick the practitioner and items, review, send to the fund, sign. The gap payment comes next, on the same terminal",
      },
      { type: "h2", text: "2. Fewer taps by remembering details" },
      {
        type: "p",
        text: "Most of the speed came from not asking staff for things the terminal already knew. Fees are remembered for each practitioner, so repeat items don't need typing again. Favourites sit above the full list. The date carries over to the next item. And when staff add another family member, the terminal picks the next patient number that isn't already on the claim.",
      },
      { type: "diagram", name: "patients" },
      { type: "h2", text: "3. Share one terminal between practitioners" },
      {
        type: "p",
        text: "A dental practice might have a dentist and a hygienist on one terminal. Each has their own provider number, and sometimes their money goes into different accounts, called merchant IDs. In a workshop with Westpac, we mapped every combination using a made-up practice called Smile Dental. We agreed the rules before anyone drew a screen.",
      },
      { type: "diagram", name: "mids" },
      {
        type: "decision",
        problem: "Settings, end-of-day totals and payments could apply to one account or all of them. Getting that wrong moves real money.",
        chose: "Pick who first, then what. Staff choose the practitioner or account before the action. \"All merchants\" is allowed for end-of-day totals, but not for changing settings.",
        why: "Changing settings for every account at once is too easy to do by accident. And if an account can't do refunds, the screen says so and gives the helpdesk number, instead of hiding the button.",
      },
      {
        type: "p",
        text: "Passcodes worked the same way. A practice can set one passcode for everyone. Anyone who sets their own leaves the group and looks after it themselves. We called the group \"All providers\", not \"Provider group\", because that's what staff would look for. A practitioner added later starts on their own, and joins the group by entering its passcode.",
      },
      { type: "diagram", name: "passcodes" },
      { type: "h2", text: "4. Recover when a claim fails" },
      {
        type: "p",
        text: "A claim relies on the terminal, the internet, HealthPoint (the network that talks to the funds) and the fund itself. Any of them can fail halfway, with a patient standing there.",
      },
      {
        type: "p",
        text: "So I ran a workshop to sort failures by cause before designing any of them: a full decline, a partial decline on some items, a technical fault that should cancel itself, and a timeout, which waits in a queue to be sent later.",
      },
      { type: "diagram", name: "failures" },
      {
        type: "shots",
        dir: "/work/westpac-health/screens",
        items: [["hpc-1.webp", "Sending to the fund"], ["hpc-2.webp", "Time out"], ["hpc-3.webp", "Back to home"]],
        alt: "Claim Now screens for a timeout: sending to the health fund, a timeout message, and the home screen afterwards",
        caption: "If HealthPoint doesn't answer, the claim is marked Unknown, not guessed, and staff are told what to do next",
      },
      { type: "h2", text: "Health parts built on the design system" },
      {
        type: "p",
        text: "Health needed things payments didn't: showing which patients are on a claim, long item lists with codes, and claims in several steps. So I built a set of health parts on Material 3, Google's design system, beside Chameleon, mx51's shared design kit, rather than copying it. Westpac's brand and accessibility came through the system, not screen by screen.",
      },
      { type: "h2", text: "Ten rounds of fixes during the build" },
      {
        type: "p",
        text: "Once engineering started, I worked alongside them through ten rounds of improvements. We took out a progress bar from the claim. We made typing amounts work like the payment app. Declined items now show why on the review screen. The date stays put between items. And the adjusted gap shows on screen and on the receipt.",
      },
      {
        type: "shots",
        dir: "/work/westpac-health/screens",
        items: [["flow-1.webp", "Home"], ["flow-2.webp", "Getting ready"], ["flow-3.webp", "Patient number"], ["flow-4.webp", "Choose practitioner"], ["flow-5.webp", "Choose item"], ["flow-6.webp", "Item details"]],
        alt: "The Claim Now claim as first designed: home, getting ready, patient number, choose practitioner, choose item and item details, with a red progress bar under each header",
        caption: "The claim as first designed. See the red progress bar under each header? It was one of the things we later took out",
      },
      { type: "h2", text: "What I did" },
      {
        type: "list",
        items: [
          "Did the research: typical users, how they feel, journey maps for four roles and the service blueprint",
          "Ran workshops with Westpac on what to build first, multiple accounts, passcodes and errors, and turned each into rules and screens",
          "Designed every claiming flow: claim, estimate, cancel, gap payment, refund, bonuses, medical codes, end-of-day and every receipt",
          "Built the health parts library",
          "Worked with mx51 engineering and testing, and Westpac's product team, through delivery",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "A new product starts with rules that don't exist yet. The workshops that settled them saved more time than any screen",
          "Regulations belong in the design from the start, rather than as a check at the end",
          "Think about the person watching the screen as well as the one tapping it",
          "How a product handles failure matters as much as the happy path. Showing \"Unknown\" was more honest than guessing",
        ],
      },
    ],
  },
  {
    slug: "merchant-experience-app",
    title: "Merchant experience app",
    subtitle: "Making the payment terminal easier for the businesses that use it all day, in every bank's colours",
    date: "2022 to 2025",
    duration: "Ongoing feature work across two teams",
    squad: "Ee with two product teams and Android engineers",
    role: "Lead designer across two teams",
    cover: {
      src: "/work/merchant-app/cover.webp",
      width: 1600,
      height: 1000,
      alt: "Three merchant app screens: the CBA-branded home screen, a confirm tip amount prompt, and the terminal settings menu",
    },
    summary:
      "When you pay at a café, the machine on the counter is running an app. The business uses it to take payments, close the day, run reports and set things up. At mx51, that app went out under every bank's brand. I led features for those businesses across two teams for almost four years: a new home screen, terminal reporting, terminal nicknames, secure mode, a point-of-sale concept, and CBA's new DX6000 terminal, along with tipping, receipts and offline payments. People used what we shipped about 60% more, and support requests about it fell by about 30%.",
    label: {
      origin: "mx51, Sydney",
      producer: "Ee, lead designer, with two teams",
      lot: "No. 06",
      process: "Designed once, dressed in each bank's brand",
      varietal: "App on Android payment terminals",
      altitude: "Every business on CBA, Westpac and other mx51 banks",
      harvest: "2022 to 2025",
      roast: "Shipped, in use",
    },
    notes: ["Tipping", "Receipts", "Fewer support calls"],
    blend: { research: 25, systems: 20, ui: 50, code: 5 },
    recipe: [
      { k: "Dose", v: "Two teams, one Android app, many bank brands" },
      { k: "Grind", v: "Find where businesses ask for help, then fix that screen first" },
      { k: "Temperature", v: "Busy service, a queue at the counter, small screens" },
      { k: "Time", v: "2022 to 2025" },
      { k: "Yield", v: "About 60% more use, about 30% fewer support requests" },
    ],
    impact: [
      "Businesses used the features we shipped about 60% more",
      "Support requests about them fell by about 30%",
      "Two standalone home screens, tested with 36 people in Maze before they were built",
      "Shift reports, sales reports and running totals on the terminal itself",
      "CBA's Essential Max rebuilt for a brand new terminal, the Ingenico DX6000",
      "Tipping, tip limits, receipt settings and offline payments redesigned for the terminal",
      "Words rewritten across the app, so businesses could sort things out without calling",
      "Designed once and shipped to every bank in its own brand, through Chameleon",
    ],
    body: [
      { type: "h2", text: "Designing for a payment terminal" },
      {
        type: "p",
        text: "mx51 doesn't sell to shops directly. Banks like CBA and Westpac offer mx51's system to their business customers, under their own brand. The merchant app is what those businesses touch every day. It runs on Android payment terminals, some with screens as small as 320 by 480 pixels.",
      },
      {
        type: "p",
        text: "That changes how you design. The person using it is usually serving someone, so every extra tap or confusing word costs time at the counter. Screens are fixed sizes, buttons need to be bigger than usual for quick fingers, and no screen can include a bank's colour or logo directly, because the same app ships to every bank.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["home.webp", "Home, CBA"], ["keypad.webp", "Purchase, Gecko"], ["payconfig.webp", "Payment settings"]],
        alt: "The home screen in CBA's brand, the purchase keypad in mx51's Gecko brand, and payment settings for cashout, split bill, surcharges and tipping",
        caption: "Same app, two brands: CBA's home screen, the Gecko keypad and payment settings",
      },
      { type: "h2", text: "Fix what people call support about" },
      {
        type: "p",
        text: "We had two teams and more requests than time, so I picked work by looking at where businesses were getting stuck. Interviews, testing, recordings of real sessions and support tickets kept pointing at the same three things: tipping, receipts and offline payments. They were features that already existed, but people couldn't find them or didn't trust them.",
      },
      { type: "chapter", id: "home-screen", title: "Take a payment the moment you pick it up", short: "Home screen" },
      {
        type: "p",
        text: "Most terminals run standalone, with no point of sale behind them. Their idle screen was a plain \"ready\" screen, and CBA and some businesses told us it was getting in the way. People also found it hard to tell whether a terminal was standalone or connected to a point of sale.",
      },
      {
        type: "p",
        text: "So we designed two home screens a business could choose between. Keypad view lets staff key in an amount the moment they pick up the terminal, add amounts together like a calculator ($10, then $2) and switch between a purchase and a split bill. Tile view brings a few common functions forward onto the home screen.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["home-keypad.webp", "Keypad view"], ["home-split.webp", "Split bill"], ["home-tiles.webp", "Tile view"]],
        alt: "Three standalone home screens: the keypad view with $10.00 entered, the keypad switched to split bill, and the tile view with purchase, split bill and refund",
        caption: "Keypad view, switched to split bill, and tile view. The business picks which one their terminal opens on",
      },
      {
        type: "p",
        text: "Before building it, we tested both in Maze with 36 people: 29 mx51 staff and 7 people from our bank partners. It was our first time using Maze, and it got real feedback in front of us early, from people we'd struggle to book a session with.",
      },
      {
        type: "decision",
        problem: "Only about 60% of testers found where to change the home screen. Many looked under operating mode instead.",
        instead: "Leaving it under its own heading in terminal settings",
        chose: "Moved the home screen setting under operating mode, where people were already looking.",
        why: "We'd put the setting where it made sense to us, rather than where people looked for it.",
      },
      {
        type: "decision",
        problem: "Over 85% of our partners' testers made a $10 plus $2 purchase on the keypad first time, but some weren't sure whether to press Next or Purchase.",
        chose: "Moved the Purchase button to the far left and gave it a selected state, so it reads as the transaction you're in, not a second button to press.",
        why: "Two buttons that both seem to mean \"go\" will slow down someone with a queue.",
      },
      {
        type: "p",
        text: "Not every result led to a change. For split bills, 71% of testers preferred tiles and 29% the keypad, and plenty entered the amount first and chose split bill after. We saw that as a preference rather than a problem, so we left both ways working. It did show that some people weren't sure what a split bill is, so the prompt was worth rewording from \"Enter split bill amount\" to \"Enter total amount\".",
      },
      { type: "chapter", id: "reporting", title: "See a shift's sales on the terminal", short: "Reporting" },
      {
        type: "p",
        text: "At the end of a shift, a manager wants to know what came through this terminal, not what the whole business did. Terminal reporting brought that onto the terminal itself, in one menu split into two jobs: sales and transaction monitoring, and shift reporting.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["rep-menu.webp", "Reporting menu"], ["rep-shift.webp", "Shift report"], ["rep-running.webp", "Running totals"]],
        alt: "The terminal reporting menu, a shift report with totals by card type, and running totals with time elapsed and print options",
        caption: "The reporting menu, a shift report broken down by card, and running totals with print only or print and reset",
      },
      {
        type: "p",
        text: "Shift reports run for any start and end time, including a shift that crosses midnight, and a business can save presets like \"Morning shift\" so they don't type the times every day. Running totals keep counting from whenever they were last reset, with the time elapsed on screen.",
      },
      {
        type: "p",
        text: "Most of the design was in the edges: no printer attached, no transactions in the shift, a shift that hasn't ended yet, and resets. Resetting running totals can't be undone, so it asks first: \"This will reset the current running total. Do you wish to proceed?\". We also put a clickable prototype in front of people in Maze before it went to build.",
      },
      { type: "chapter", id: "litepos", title: "Sell from a product list, no till needed", short: "LitePOS" },
      {
        type: "p",
        text: "Small businesses often don't have a point of sale at all, just the terminal. LitePOS was a concept for putting a simple one on the terminal: a product catalogue with favourites and photos, a cart with quantities, and paying for it all in one go or splitting it by item.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["lite-catalogue.webp", "Catalogue"], ["lite-cart.webp", "Cart"], ["lite-empty.webp", "Empty state"]],
        alt: "LitePOS screens: a product catalogue grid with a manual entry tile, a cart of 14 items totalling $126, and the empty state inviting the business to key in an amount or set up products",
        caption: "The catalogue, the cart, and the first-run screen: key in a sale now, or set up products when you're ready",
      },
      {
        type: "p",
        text: "The first screen mattered most. A business shouldn't have to build a catalogue before taking its first payment, so the empty state offers both: key in a sale amount to get started, or set up products for faster checkout. Manual entry stays as the first tile in the catalogue too, for anything that isn't in it.",
      },
      {
        type: "p",
        text: "Split by item covers the classic table of friends: pick what you had, pay, and the terminal shows what's left (\"$68.00 remaining after this payment\") until everything's paid. LitePOS stayed a concept, but it shaped how we thought about the home screen.",
      },
      { type: "chapter", id: "nicknames", title: "Tell your terminals apart", short: "Nicknames" },
      {
        type: "p",
        text: "A caf\u00e9 with two terminals has two identical machines and two receipts that look the same. A nickname fixes that: name each terminal in its settings, like \"Front counter\", and the name shows at the bottom of the home screen and at the top of the receipts it prints, including settlement and shift receipts.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["nick-settings.webp", "Set a nickname"], ["dx-tiles.webp", "On the home screen"], ["nick-receipt.webp", "On the receipt"]],
        alt: "Setting a terminal nickname in terminal settings, the nickname Front counter shown at the bottom of the home screen, and a settlement receipt headed Terminal Nickname Front Counter",
        caption: "Name it once in settings. It shows on the home screen and on every receipt the terminal prints",
      },
      {
        type: "p",
        text: "It sounds like a small feature, but it touched settings, the home screen, every printed report, and how a business could identify the terminal when talking to support.",
      },
      { type: "chapter", id: "secure-mode", title: "Lock a terminal so nobody changes it by accident", short: "Secure mode" },
      {
        type: "p",
        text: "Terminals sit on counters where customers and new staff can reach them. Secure mode locks a terminal down so it can take payments, but its settings, its connection to the point of sale and the device underneath can't be changed until it's unlocked.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        ratio: "320/480",
        items: [["secure-unlocked.webp", "Unlocked"], ["secure-locked.webp", "Locked"], ["secure-issue.webp", "Connection issue"]],
        alt: "Secure mode on a smaller terminal: the unlocked idle screen, a locked screen explaining the terminal must be unlocked to make changes, and a connection issue message",
        caption: "Unlocked, locked with a reason when someone tries to change something, and a connection problem shown without unlocking",
      },
      {
        type: "p",
        text: "Being locked doesn't stop it telling you things. If something goes wrong while the terminal is locked, like losing its connection to the point of sale, it still says so. And if someone tries to change a setting, it tells them why they can't: \"Terminal must be unlocked to make any changes\". The work also covered the lock and unlock flow, the idle screen, getting back to the Android launcher, the status bar and a revamp of network settings.",
      },
      { type: "chapter", id: "dx6000", title: "Bring CBA's features to a new terminal", short: "DX6000" },
      {
        type: "p",
        text: "In 2025, CBA launched Essential Max on the Ingenico DX6000, a terminal we hadn't designed for before. That meant reworking the app for a new screen and new hardware, then rebuilding the features CBA's businesses relied on. As always, we designed it in Gecko, mx51's own brand, and it shipped in CBA's.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["dx-keypad.webp", "Purchase"], ["dx-tiles.webp", "Home, tiles"]],
        alt: "Essential Max on the DX6000: the purchase keypad with $100 entered, and the tile home screen",
        caption: "The purchase keypad and the tile home screen, reworked for the DX6000, shown here in Gecko",
      },
      { type: "h2", text: "One app on many terminals" },
      {
        type: "p",
        text: "The DX6000 was one terminal among many. The same app ran on Verifone terminals too, and no two were quite alike. Screens went from 320 pixels wide to 480. Some had a printer and some didn't. Some were touch only, and some had a physical keypad people were used to pressing.",
      },
      {
        type: "p",
        text: "Each terminal maker also has its own SDK and its own payment app. The screens that read the card belong to that payment app, not to us. So a purchase is really a handoff: our app takes the amount, hands over to the terminal to read the card, then picks the result back up. Part of my job was making that handoff feel like one smooth flow.",
      },
      { type: "diagram", name: "terminals" },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        ratio: "320/432",
        items: [["p630-amount.webp", "Enter on keypad"], ["p630-menu.webp", "Numbered menu"]],
        alt: "The app on the smaller Verifone P630: a purchase screen asking for the amount on the keypad, and a menu with each row numbered for the physical keys",
        caption: "The same flows on the smaller P630, built around its physical keypad",
      },
      {
        type: "p",
        text: "We shipped in rounds: a split bill toggle, changing passcodes, terminal settings renamed and restructured, manual settlement and a pre-settlement enquiry. Then tipping, surcharges, cashout, limits, receipts in one place and settlement history. Along the way I took CBA through the flows, and the work fed a user guide for their customer pilot.",
      },
      { type: "h2", text: "Catch mistyped tips" },
      {
        type: "p",
        text: "Tipping is common in cafés and restaurants, and it happens in front of the customer. I redesigned the tipping flow and its settings. That included tip limits, so a business is protected from a mistyped tip without slowing down every normal one.",
      },
      {
        type: "decision",
        problem: "The setting was originally called \"exorbitant ceiling amount\". Most people wouldn't know what that means, or how it's different from the maximum tip.",
        chose: "Two plainly named settings: a tip amount that asks the staff member to double-check, and a maximum that blocks.",
        why: "A $300 tip on a $2,000 bill might be right, so it should ask, not block. The message says exactly what happened: \"A tip of $300 has been entered. Verify the amount is correct to proceed.\"",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["tipping.webp", "Tipping"], ["tipwarn.webp", "Confirm tip"], ["limits.webp", "Limits"]],
        alt: "Tip settings with a maximum tip and a tip amount warning, a confirm tip prompt, and limits with a section that can't be changed",
        caption: "Tip settings, the double-check when a tip looks too high, and limits the business can't change kept separate",
      },
      { type: "h2", text: "Fewer calls about receipts and offline payments" },
      {
        type: "p",
        text: "Receipt settings were a common reason to call support: what prints, when, and for whom. I reorganised them around what businesses actually wanted to change.",
      },
      {
        type: "p",
        text: "Stored advice is what happens when the terminal loses the internet. It holds payments and sends them later. Businesses needed to see what was waiting and what had gone through, so a dropped connection didn't turn into a panicked phone call.",
      },
      {
        type: "shots",
        dir: "/work/merchant-app/screens",
        items: [["menu.webp", "Settings"], ["rec1.webp", "Receipts"], ["rec2.webp", "Receipt message"]],
        alt: "The terminal settings menu, receipt printing choices, and a box to set a custom message at the bottom of the receipt",
        caption: "Everything about receipts in one place: what prints, and a custom message at the bottom",
      },
      { type: "h2", text: "Clearer words, fewer support calls" },
      {
        type: "p",
        text: "A lot of the drop in support requests came from better wording. I rewrote the messages, labels and errors in plain language, so each one says what happened and what to do next. On a small screen, fixing a sentence is often quicker than designing a new screen.",
      },
      { type: "h2", text: "Every bank gets each feature at once" },
      {
        type: "p",
        text: "Every screen was designed once, in Gecko, mx51's pretend bank brand. Chameleon, the design system I led, then swapped in each bank's colours and logos. So a new feature reached CBA, Westpac and the rest at the same time.",
      },
      { type: "h2", text: "What changed" },
      {
        type: "list",
        items: [
          "Businesses used the features we shipped about 60% more",
          "Support requests about them fell by about 30%",
          "Every bank got each improvement at the same time, through Chameleon",
        ],
      },
      { type: "h2", text: "What I learned" },
      {
        type: "list",
        items: [
          "Support tickets are some of the best research you can get. They show you which screen to fix first",
          "On a terminal, rewriting a sentence is often the fastest fix",
          "Designing for many brands at once forced us to separate how something works from how it looks",
        ],
      },
    ],
  },
  {
    slug: "xoda",
    title: "XODA",
    subtitle: "Making a health business platform simple, while the company changed its name",
    date: "February 2022",
    duration: "3 to 6 months",
    squad: "Madhavi and Teja (business analyst and tester), John Rahme (co-founder)",
    role: "Lead designer, first and only designer",
    cover: {
      src: "/work/xoda/landing.webp",
      width: 1440,
      height: 1024,
      alt: "XODA BIZ dashboard after the redesign",
    },
    summary:
      "XODA helps health and fitness businesses run everything in one place: bookings, money, marketing and staff. The company was changing its name from Zenbly to XODA to match that bigger idea. I was its first and only designer. I simplified the product, made prototypes that helped sales, set up a design system and got the whole company talking about design.",
    label: {
      origin: "Zenbly, becoming XODA, Sydney",
      producer: "Ee with Madhavi, Teja and John Rahme",
      lot: "No. 01",
      process: "Rename, simplify, prototype for sales",
      varietal: "First designer at a software start-up, web and mobile",
      altitude: "Health businesses and boutique fitness studios",
      harvest: "February 2022, 3 to 6 months",
      roast: "Shipped",
    },
    notes: ["Simplicity", "Faster setup", "Deals closed"],
    blend: { research: 20, systems: 25, ui: 40, code: 15 },
    recipe: [
      { k: "Dose", v: "1 designer, a business analyst, a tester and a co-founder" },
      { k: "Grind", v: "One job per screen, more breathing room" },
      { k: "Temperature", v: "A weekly design update to keep the whole company involved" },
      { k: "Time", v: "2 days for the sales prototype, 3 to 6 months overall" },
      { k: "Yield", v: "New customers set up about 80% faster, a client with four studios signed" },
    ],
    impact: [
      "New customers got set up about 80% faster after the redesign",
      "A design system that made new features quicker to roll out",
      "Prototypes that won deals before engineering built anything",
      "A weekly design update that brought the whole company into design decisions",
    ],
    body: [
      { type: "h2", text: "New customers set up 80% faster" },
      {
        type: "p",
        text: "The platform had been built by engineers without a designer, and it showed. Features were hard to find, and screens tried to do several jobs at once. I simplified the menus, moved everything onto the new design system, and gave each screen one job with room to breathe.",
      },
      {
        type: "list",
        items: [
          "Simpler menus, so features are easier to find",
          "Every screen rebuilt with the new design system",
          "One job per screen, with more space",
          "New customers set up about 80% faster",
        ],
      },
      {
        type: "figure",
        src: "/work/xoda/landing.webp",
        width: 1440,
        height: 1024,
        alt: "XODA BIZ dashboard after the redesign",
        caption: "The dashboard after the redesign: fewer things competing for attention",
      },
      { type: "h2", text: "A two-day prototype that won a client" },
      {
        type: "p",
        text: "Boutique fitness studios, many using a competitor called Mindbody, wanted bookings and payments on their own websites. I made a clickable version of that in two days, so sales could show it before it was built. It helped win a client with four sites.",
      },
      {
        type: "figure",
        src: "/work/xoda/lead.webp",
        width: 1440,
        height: 1118,
        alt: "Website booking prototype",
        caption: "Booking and paying, right inside a studio's own website",
      },
      {
        type: "figure",
        src: "/work/xoda/scheduling.webp",
        width: 1440,
        height: 1395,
        alt: "Prototype screens for the website booking",
      },
      { type: "h2", text: "A design system to build on" },
      {
        type: "p",
        text: "I started from an existing kit of parts by The Designership and made it XODA's own. Bright colours suited to health and wellness, all meeting the strictest accessibility level (AAA). Roobert for headings and Nunito for body text, friendly but still professional. And one shared set of colours and sizes in code, so the product stayed tidy as it grew.",
      },
      { type: "h2", text: "Bringing the whole company into design" },
      {
        type: "p",
        text: "I sent a weekly design update to the whole company, covering what was changing and why, and asked for feedback from people outside design. Teams talked to each other more, and people who weren't designers got a real say.",
      },
      { type: "h2", text: "What I took away" },
      {
        type: "numbered",
        items: [
          "Having a product manager to pair with is essential",
          "Short design sprints let us try and change things fast",
          "A design system speeds up everything that comes after it",
          "Regular notes and look-backs keep a small team on the same page",
        ],
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
