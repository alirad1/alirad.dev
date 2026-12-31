// the whole site as markdown, for chatbots and search tools that would rather read text
import {
  about, intro, projects, research, experience, involvement, EMAIL, GITHUB, LINKEDIN, REPO, type Entry, type Link,
} from '../data/site';

const links = (list: Link[] = []) => list.map((l) => `[${l.label}](${l.href})`).join(', ');
const entry = (e: Entry) =>
  [`### ${e.org}`, `${e.role}, ${e.when}`, e.desc, links(e.links)].filter(Boolean).join('\n\n');

const page = [
  '# Ali Rad',
  `> ${about}`,
  `In Ali's words: ${intro.body} ${intro.looking}`,
  '## Contact',
  [`- Email: ${EMAIL}`, `- [GitHub](${GITHUB})`, `- [LinkedIn](${LINKEDIN})`, '- [Website](https://alirad.dev/)', `- [Code for this site](${REPO})`].join('\n'),
  '## Projects',
  ...projects.map((p) =>
    [`### ${p.title}`, p.desc, `Built with ${p.stack}.`, links(p.links)].filter(Boolean).join('\n\n'),
  ),
  '## Research',
  ...research.map(entry),
  '## Experience',
  ...experience.map(entry),
  '## Involvement',
  ...involvement.map(entry),
].join('\n\n');

export const GET = () => new Response(page + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
