import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { NOTICE, renderTopic, reviewStatus, searchSections, type Topic } from './content.js';

const INSTRUCTIONS = [
  'HIPAA Guardian is a reference on HIPAA for developers building software that may handle health information.',
  'Consult it when a task involves patient or health data.',
  'Read the "applicability" topic to decide whether HIPAA applies, and the "secure-coding" topic before writing code that touches protected health information.',
  'The "regulatory-watch" topic lists recent and pending rule changes.',
  'Use search_guidance for specific questions.',
  'The guidance is general and is not legal advice. Each answer lists its sources and the date it was last checked against them; pass both on when you rely on it.',
].join(' ');

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const text = (value: string) => ({ content: [{ type: 'text' as const, text: value }] });

const userMessage = (value: string) => ({
  messages: [{ role: 'user' as const, content: { type: 'text' as const, text: value } }],
});

export function topicUri(id: string): string {
  return `hipaa://topics/${id}`;
}

/** Builds the server. It is separate from the transport so tests can run it in memory. */
export function createServer(topics: Topic[], version: string): McpServer {
  const byId = new Map(topics.map((topic) => [topic.id, topic]));
  const ids = topics.map((topic) => topic.id);
  const catalog = topics.map((topic) => `- \`${topic.id}\`: ${topic.summary}`).join('\n');
  const listing = topics
    .map((topic) => `- \`${topic.id}\`: ${topic.title}\n  ${topic.summary} (${reviewStatus(topic)})`)
    .join('\n');

  const requireTopic = (id: string): Topic => {
    const topic = byId.get(id);
    if (!topic) throw new Error(`Unknown topic "${id}". Known topics: ${ids.join(', ')}`);
    return topic;
  };

  const server = new McpServer(
    { name: 'hipaa-guardian-mcp', title: 'HIPAA Guardian', version },
    { instructions: INSTRUCTIONS },
  );

  // --- Tools ---

  server.registerTool(
    'list_topics',
    {
      title: 'List HIPAA guidance topics',
      description:
        'Lists every guidance topic with its id, a one-line summary and its review status. Call this to see what the server covers.',
      inputSchema: {},
      annotations: READ_ONLY,
    },
    async () => text(`# HIPAA Guardian topics\n\n${listing}\n\nRead a topic with get_guidance.`),
  );

  server.registerTool(
    'get_guidance',
    {
      title: 'Get HIPAA guidance on a topic',
      description: `Returns the full guidance for one topic as Markdown, followed by its sources and review status.\n\nTopics:\n${catalog}`,
      inputSchema: {
        topic: z.enum(ids).describe('The id of the topic to read.'),
      },
      annotations: READ_ONLY,
    },
    async ({ topic }) => text(renderTopic(requireTopic(topic))),
  );

  server.registerTool(
    'search_guidance',
    {
      title: 'Search HIPAA guidance',
      description:
        'Keyword search across all topics. Returns the best-matching sections with the topic each came from. Use it for a specific question, such as "push notifications" or "audit log retention", when no single topic is the obvious fit.',
      inputSchema: {
        query: z.string().trim().min(2).max(200).describe('Keywords to look for.'),
        limit: z.number().int().min(1).max(10).default(5).describe('Maximum number of sections to return.'),
      },
      annotations: READ_ONLY,
    },
    async ({ query, limit }) => {
      const hits = searchSections(topics, query, limit);
      if (hits.length === 0) {
        return text(`No sections matched "${query}".\n\nAvailable topics:\n${catalog}`);
      }
      const results = hits
        .map((hit) => {
          const status = reviewStatus(requireTopic(hit.topicId));
          return `### From \`${hit.topicId}\` (${hit.topicTitle}; ${status})\n\n${hit.text}`;
        })
        .join('\n\n---\n\n');
      return text(
        `${results}\n\n---\n\nRead a full topic, with its sources, using get_guidance.\n\n${NOTICE}`,
      );
    },
  );

  // --- Resources: the same topics, for clients that attach resources ---

  for (const topic of topics) {
    server.registerResource(
      topic.id,
      topicUri(topic.id),
      { title: topic.title, description: topic.summary, mimeType: 'text/markdown' },
      async (uri) => ({
        contents: [{ uri: uri.href, mimeType: 'text/markdown', text: renderTopic(topic) }],
      }),
    );
  }

  // --- Prompts ---

  server.registerPrompt(
    'hipaa_applicability_check',
    {
      title: 'Does HIPAA apply to this app?',
      description: 'Walks an application through the applicability test and states what is still uncertain.',
      argsSchema: {
        appDescription: z
          .string()
          .describe('What the application does, what data it handles, and who its customers are.'),
      },
    },
    async ({ appDescription }) =>
      userMessage(
        [
          'Work out whether the application described below is subject to HIPAA, using the guidance that follows.',
          'Answer each question in the test for this application, then state your conclusion.',
          'List the facts you assumed and the ones that would change the answer. Do not present the result as a legal determination.',
          `## Application\n\n${appDescription}`,
          `## Guidance\n\n${renderTopic(requireTopic('applicability'))}`,
        ].join('\n\n'),
      ),
  );

  server.registerPrompt(
    'hipaa_code_review',
    {
      title: 'Self-review code against the HIPAA secure coding checklist',
      description:
        'Reviews code point by point against the secure coding checklist. This is a self-review aid; it does not verify or certify compliance.',
      argsSchema: {
        focus: z
          .string()
          .optional()
          .describe('Optional: the files, feature or change to concentrate on.'),
      },
    },
    async ({ focus }) =>
      userMessage(
        [
          'Review the code in this conversation against the checklist below.',
          focus ? `Concentrate on: ${focus}` : undefined,
          'For each checklist item, answer "met", "not met", "not applicable" or "cannot tell", and point to the specific code that supports the answer.',
          'Do not mark an item "met" unless you can point to the code that meets it.',
          'Finish with the changes needed, most serious first.',
          'This is a self-review. It does not verify the code or make it compliant, so do not describe the result as a confirmation or certification.',
          `## Checklist\n\n${renderTopic(requireTopic('secure-coding'))}`,
        ]
          .filter((part) => part !== undefined)
          .join('\n\n'),
      ),
  );

  server.registerPrompt(
    'breach_response_walkthrough',
    {
      title: 'Walk through the breach response checklist',
      description: 'Steps through the breach response checklist for a suspected incident involving PHI.',
      argsSchema: {
        situation: z.string().optional().describe('Optional: what is known about the incident so far.'),
      },
    },
    async ({ situation }) =>
      userMessage(
        [
          'Walk me through the breach response checklist below, one phase at a time.',
          situation ? `## What is known so far\n\n${situation}` : undefined,
          'For each step, say what to do now, what to record, and what information is still missing.',
          'Deadlines depend on facts and on state law, so flag every point where legal counsel must decide.',
          `## Checklist\n\n${renderTopic(requireTopic('breach-response'))}`,
        ]
          .filter((part) => part !== undefined)
          .join('\n\n'),
      ),
  );

  return server;
}
