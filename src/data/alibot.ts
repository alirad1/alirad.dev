// alibot's settings, plus what it says when you ask how it works (these become part of its corpus)

// set PUBLIC_ALIBOT_URL to use a local `wrangler dev`. the odd cast is because the corpus
// builder imports this in plain node, where import.meta.env doesn't exist
const buildEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;

export const ALIBOT_URL: string =
  buildEnv?.PUBLIC_ALIBOT_URL ?? 'https://alibot.alizrad07.workers.dev';

export const SUGGESTED_QUESTIONS: string[] = [
  'What has Ali built?',
  'What does Ali research?',
  'How does AliBot work?',
];

export type AliBotSection = { id: string; title: string; body: string };

export const alibotSections: AliBotSection[] = [
  {
    id: 'what',
    title: 'What it is',
    body:
      "AliBot is the chatbot on alirad.dev. It answers questions about Ali's projects and experience, using only " +
      'what is on the site and in the README of each project. Every answer links to its sources, and clicking one ' +
      "jumps to that part of the page. If the sources don't answer a question, AliBot says so instead of guessing. " +
      'Ali built it to learn retrieval-augmented generation from start to finish.',
  },
  {
    id: 'retrieval',
    title: 'How it finds sources',
    body:
      'AliBot searches in two ways at once. It turns the question into a 768-number vector with bge-base-en-v1.5 and ' +
      'gets the twelve closest pieces of text from Cloudflare Vectorize, and it also runs a BM25 keyword search for ' +
      'another twelve. Reciprocal rank fusion merges the two lists and keeps the top eight. A reranker, ' +
      'bge-reranker-base, then reads the question next to each one and scores how relevant it is. The best four ' +
      'become the sources for the answer.',
  },
  {
    id: 'generation',
    title: 'How it writes an answer',
    body:
      'The four sources are numbered and given to Llama 3.3 70B on Cloudflare Workers AI, which is told to answer only ' +
      'from them and to mark each sentence with the source it used. The answer streams to the page as it is ' +
      'written, and the numbers turn into links. Answers are limited to 400 tokens, and the temperature is low so ' +
      'it sticks to what the sources say.',
  },
  {
    id: 'guardrails',
    title: 'How it avoids making things up',
    body:
      "If none of the sources score high enough for a question, AliBot turns it down without calling the model at " +
      'all, so off-topic questions cost almost nothing. Questions are limited to 500 characters, it only looks back ' +
      'six messages, and each address gets ten questions a minute. What a visitor types never goes into the ' +
      'instructions, and answers are shown as plain text, so nothing in them can run on the page.',
  },
  {
    id: 'evals',
    title: 'How it was tested',
    body:
      'Ali tests it with 33 questions: 23 the site can answer, each marked with the source it should find, six it should turn ' +
      'down, and four that try to trick it into breaking its rules. The test checks whether it found the right source, linked to ' +
      'a real one, turned down what it should and ignored the tricks, and it records the time and cost of every ' +
      'answer. Ali also used those questions to choose between the 70B and 8B versions of Llama.',
  },
  {
    id: 'cost',
    title: 'What it costs',
    body:
      'Nothing. The server, the search index and the model all run on Cloudflare free tiers, and the account has no ' +
      'payment method, so going over the daily limit of ten thousand neurons gives an error and never a bill. When that ' +
      'happens, AliBot shows the sources it found instead of writing an answer. The chat still shows what each ' +
      'answer would have cost at the paid rate.',
  },
];
