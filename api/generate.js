// Vercel serverless function: the site on Vercel has no Express server,
// so the chat calls this at /api/generate.
import { generateReply } from "../server/service/gemini.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }
  const { status, body } = await generateReply(req.body || {});
  return res.status(status).json(body);
}
