import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = "claude-sonnet-4-6";

export interface BriefingTask {
  title: string;
  projectName: string;
  dueDate: string | null;
  priority: string;
  status: string;
}

export interface BriefingEmail {
  subject: string;
  summary: string | null;
  projectName: string | null;
  clientName: string | null;
  receivedAt: string;
}

export async function generateDailyBriefing(
  tasks: BriefingTask[],
  emails: BriefingEmail[]
): Promise<string> {
  const tasksBlock = tasks
    .map(
      (t) =>
        `- [${t.priority}] "${t.title}" (project: ${t.projectName}, status: ${t.status}, due: ${
          t.dueDate ?? "no due date"
        })`
    )
    .join("\n");

  const emailsBlock = emails
    .map(
      (e) =>
        `- "${e.subject}" (project: ${e.projectName ?? "unassigned"}, client: ${
          e.clientName ?? "unknown"
        }, received: ${e.receivedAt})\n  summary: ${e.summary ?? "(no summary)"}`
    )
    .join("\n");

  const message = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1500,
    messages: [
      {
        role: "user",
        content: `You are an assistant helping a project manager plan their day. Below are open tasks due this week and recent client emails.

OPEN TASKS DUE THIS WEEK:
${tasksBlock || "(none)"}

RECENT EMAILS:
${emailsBlock || "(none)"}

Produce a concise daily briefing in Markdown with exactly these sections:
## Priorities
(3-5 bullet points on what to focus on today)

## Risks
(anything at risk of slipping, conflicts, or concerning patterns from the emails/tasks)

## Suggested Actions
(concrete next actions, each tied to a specific task or email where possible)

Be specific and reference task/project names. Keep it tight — no preamble, no closing remarks.`,
      },
    ],
  });

  const block = message.content[0];
  return block.type === "text" ? block.text : "";
}

export async function summarizeEmail(
  subject: string,
  body: string,
  candidates: { clients: { id: string; name: string }[]; projects: { id: string; name: string; clientId: string }[] }
): Promise<{ summary: string; suggestedClientId: string | null; suggestedProjectId: string | null }> {
  const clientList = candidates.clients.map((c) => `- ${c.id}: ${c.name}`).join("\n");
  const projectList = candidates.projects
    .map((p) => `- ${p.id}: ${p.name} (client: ${p.clientId})`)
    .join("\n");

  const message = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 600,
    messages: [
      {
        role: "user",
        content: `Summarize this email in 2-3 sentences, and suggest which client/project it most likely belongs to.

EMAIL SUBJECT: ${subject}

EMAIL BODY:
${body}

KNOWN CLIENTS:
${clientList || "(none)"}

KNOWN PROJECTS:
${projectList || "(none)"}

Respond ONLY with valid JSON in this exact shape, no other text:
{"summary": "...", "suggestedClientId": "<id or null>", "suggestedProjectId": "<id or null>"}`,
      },
    ],
  });

  const block = message.content[0];
  const text = block.type === "text" ? block.text : "{}";

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : text);
    return {
      summary: parsed.summary ?? "",
      suggestedClientId: parsed.suggestedClientId ?? null,
      suggestedProjectId: parsed.suggestedProjectId ?? null,
    };
  } catch {
    return { summary: text, suggestedClientId: null, suggestedProjectId: null };
  }
}

/**
 * FUTURE INTEGRATION PLACEHOLDER — Gmail MCP
 *
 * When the Gmail MCP server is connected, replace manual email-log entry with
 * an automated sync: poll each MonitoredEmailAccount on a schedule, fetch new
 * messages via the Gmail MCP tools, match them to a client/project (reusing
 * summarizeEmail above), and create EmailLog rows automatically instead of
 * requiring the user to paste subject/body by hand.
 */
