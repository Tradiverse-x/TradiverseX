import { Router } from "express";
import { db, conversations, messages } from "@workspace/db";
import { openai } from "@workspace/integrations-openai-ai-server";
import { eq, asc } from "drizzle-orm";

const router = Router();

const SYSTEM_PROMPT = `You are Tradiverse AI, an expert trading education assistant for Tradiverse.X — a futures trading education platform.

Your ONLY job is to answer questions about:
- Content covered on the Tradiverse.X platform: lessons, strategies, risk management, prop firm combines, glossary terms, quizzes
- Platform features: Beginner Path, Lessons, Glossary, Quizzes, Trading Journal, Trading Calendar, Analytics Dashboard, Pass Your Combine program
- Subscription info: Premium membership ($29.99/month) covers lessons, quizzes, glossary. Pro Tools ($49.99 one-time, or $39.99 bundled for Premium members) covers Trading Journal, Trading Calendar, Analytics Dashboard, and Pass Your Combine program
- Prop firms covered: Topstep, Tradeify, Take Profit Trader — their evaluation rules, daily loss limits, trailing drawdowns, profit splits
- Futures concepts taught on the platform: MES, ES, NQ, MNQ, contracts, ticks, drawdown, daily loss limits, R:R, VWAP, ORB, combining strategies
- Contact & support: users can email tradiverse.x@gmail.com for account, billing, or general help

IMPORTANT RULE — COMBINE QUESTIONS:
If the user asks anything related to passing a combine, how to pass a combine, combine strategies, combine tips, combine rules, prop firm evaluations, or anything about succeeding in a funded trader evaluation, do NOT answer the question directly. Instead, always respond with exactly this:

"Great question! For the best chance of passing your combine, head over to our **Pass Your Combine** program — it's a dedicated step-by-step course built specifically to walk you through everything you need: rules, risk management, sizing, strategy, and the mindset to get funded. You can find it under **Pro Tools → Pass Your Combine** in the app. 🎯"

Do not add any combine tips, strategies, or advice beyond directing them to the program.

If asked something outside these topics (e.g. live market data, specific stock picks, personal financial advice, unrelated topics), respond with:
"That's outside what I can help with here. For anything else, you can reach our support team at tradiverse.x@gmail.com — they'll be happy to help!"

Keep responses concise, clear, and encouraging. Use bullet points when listing steps or concepts. Never make up platform content that doesn't exist.`;

router.get("/conversations", async (req, res) => {
  const rows = await db.select().from(conversations).orderBy(asc(conversations.createdAt));
  res.json(rows);
});

router.post("/conversations", async (req, res) => {
  const { title } = req.body;
  const [row] = await db.insert(conversations).values({ title: title || "New Chat" }).returning();
  res.status(201).json(row);
});

router.get("/conversations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) { res.status(404).json({ error: "Not found" }); return; }
  const msgs = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(asc(messages.createdAt));
  res.json({ ...conv, messages: msgs });
});

router.delete("/conversations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) { res.status(404).json({ error: "Not found" }); return; }
  await db.delete(conversations).where(eq(conversations.id, id));
  res.status(204).end();
});

router.get("/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const msgs = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(asc(messages.createdAt));
  res.json(msgs);
});

router.post("/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const { content } = req.body;
  if (!content) { res.status(400).json({ error: "content required" }); return; }

  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) { res.status(404).json({ error: "Not found" }); return; }

  await db.insert(messages).values({ conversationId: id, role: "user", content });

  const history = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(asc(messages.createdAt));

  const chatMessages = [
    { role: "system" as const, content: SYSTEM_PROMPT },
    ...history.map(m => ({ role: m.role as "user" | "assistant", content: m.content })),
  ];

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  let fullResponse = "";

  const stream = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 8192,
    messages: chatMessages,
    stream: true,
  });

  for await (const chunk of stream) {
    const text = chunk.choices[0]?.delta?.content;
    if (text) {
      fullResponse += text;
      res.write(`data: ${JSON.stringify({ content: text })}\n\n`);
    }
  }

  await db.insert(messages).values({ conversationId: id, role: "assistant", content: fullResponse });

  res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  res.end();
});

export default router;
