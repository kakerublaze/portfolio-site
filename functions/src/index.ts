import { defineSecret } from "firebase-functions/params";
import { onRequest } from "firebase-functions/v2/https";
import nodemailer from "nodemailer";

// Only the portfolio itself may call this endpoint.
const ALLOWED_ORIGINS = ["https://taher-dodia.web.app", "https://taher-dodia.firebaseapp.com", "http://localhost:3000"];
const cors = require("cors")({ origin: ALLOWED_ORIGINS, methods: ["POST"] });

const MAIL_USER = defineSecret("MAIL_USER");
const MAIL_PASS = defineSecret("MAIL_PASS");

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const LIMITS = { fullname: 100, email: 200, subject: 150, body: 5000 };

// ponytail: per-instance memory, resets on cold start. Use Firestore/Redis if real abuse shows up.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

// Strip CR/LF so user input can never inject mail headers.
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export const contact = onRequest(
  { secrets: [MAIL_USER, MAIL_PASS], maxInstances: 3 },
  async (req, res) => {
    return cors(req, res, async () => {
      if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
      }

      const { fullname, email, subject, body, website } = req.body || {};

      // Honeypot: real users never fill the hidden "website" field.
      if (website) return res.status(200).json({ success: true });

      const fields = { fullname, email, subject, body };
      for (const [k, v] of Object.entries(fields)) {
        if (typeof v !== "string" || !v.trim() || v.length > LIMITS[k as keyof typeof LIMITS]) {
          return res.status(400).json({ message: `Invalid ${k}` });
        }
      }
      if (!EMAIL_RE.test(email)) {
        return res.status(400).json({ message: "Invalid email" });
      }
      if (rateLimited(req.ip || "unknown")) {
        return res.status(429).json({ message: "Too many messages, try again later" });
      }

      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: MAIL_USER.value(), pass: MAIL_PASS.value() },
        });

        // Send as yourself (no spoofed From); the visitor goes in Reply-To.
        await transporter.sendMail({
          from: `"Portfolio contact" <${MAIL_USER.value()}>`,
          to: MAIL_USER.value(),
          replyTo: { name: oneLine(fullname), address: email.trim() },
          subject: `[Portfolio] ${oneLine(subject)}`,
          text: `From: ${oneLine(fullname)} <${email.trim()}>\n\n${body}`,
        });

        return res.status(200).json({ success: true });
      } catch (err) {
        console.error("Mail error:", err);
        return res.status(500).json({ message: "Email failed" });
      }
    });
  },
);
