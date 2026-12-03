import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RESUME_PATH = path.join(__dirname, "data", "resume.txt");

// "gemini-flash-latest" always points at Google's current Flash model, so the
// chat keeps working when an older model (like gemini-2.0-flash) is retired.
const DEFAULT_MODEL = "gemini-flash-latest";
const ROLES = ["recruiter", "friend", "manager"];

let resumeCache = null;
const getResume = () => {
  if (resumeCache === null) resumeCache = fs.readFileSync(RESUME_PATH, "utf8");
  return resumeCache;
};

// Returns { status, body } so both the Express server and the Vercel
// function can send the same response.
export const generateReply = async ({ role, question } = {}) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Chat: GEMINI_API_KEY is not set");
    return { status: 500, body: { success: false, error: "Chat is not configured." } };
  }

  const text = typeof question === "string" ? question.trim().slice(0, 1000) : "";
  if (!text) {
    return { status: 400, body: { success: false, error: "Please type a message." } };
  }
  const safeRole = ROLES.includes(role) ? role : "recruiter";

  const prompt = `Assume you are Bhargavi not Gemini and also answer in concise , now you are talking to  a ${safeRole}. Here is about me ${getResume()} chat with the ${safeRole} and answer if only they ask about me if not chat generally only one message. Message: ${text}`;

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }] }),
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("Gemini error:", response.status, data?.error?.message || data);
      return { status: 502, body: { success: false, error: "The chat is unavailable right now." } };
    }

    // generateContent returns an object (not an array): data.candidates[0]...
    const message = data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!message) {
      console.error("Gemini returned no text:", JSON.stringify(data).slice(0, 500));
      return { status: 502, body: { success: false, error: "I couldn't come up with a reply. Please try again." } };
    }

    return { status: 200, body: { success: true, content: message } };
  } catch (err) {
    console.error("Gemini request failed:", err.message);
    return { status: 502, body: { success: false, error: "The chat is unavailable right now." } };
  }
};
