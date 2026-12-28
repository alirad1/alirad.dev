# alirad.dev

This is my personal site: [alirad.dev](https://alirad.dev). It has my projects, research,
the jobs and clubs I've been in, some photos, and a chatbot that answers questions about
all of it.

It's one page, built with [Astro](https://astro.build) and TypeScript. The CSS is written
by hand.

## Where things are

Everything the site says is in `src/data/site.ts`. To add a project or a club I add it to a
list there, and the page puts it in the right place. I did it that way so I never have to
touch the layout just to change some words, and so the chatbot can read the exact same text.

- `src/pages/index.astro` is the page itself
- `src/components/` has the parts that repeat, like a project or a list of clubs
- `src/styles/site.css` is the design, with the light and dark colors at the top
- `src/scripts/site.ts` runs dark mode, the phone menu and the photo arrows
- `src/assets/` has the photos, which get resized when the site builds

## AliBot

AliBot is the chatbot behind the "Ask AliBot" button. It looks up what I've written here and
in my project READMEs, answers only from that, and shows where each answer came from.

It runs on a Cloudflare Worker in [`alibot/`](alibot/), which has its own README about how it
works. The chat window is `src/components/AliBot.astro` and `src/scripts/alibot.ts`.
