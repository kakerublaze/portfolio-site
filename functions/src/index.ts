import { defineSecret } from "firebase-functions/params";
import { onRequest } from "firebase-functions/v2/https";
import nodemailer from "nodemailer";

// CORS (stable CommonJS import)
const cors = require("cors")({ origin: true });

// Secrets
const MAIL_USER = defineSecret("MAIL_USER");
const MAIL_PASS = defineSecret("MAIL_PASS");

export const contact = onRequest(
  { secrets: [MAIL_USER, MAIL_PASS] },
  async (req, res) => {
    return cors(req, res, async () => {
      if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
      }

      const { fullname, email, subject, body } = req.body;

      if (!fullname || !email || !subject || !body) {
        return res.status(400).json({ message: "Missing fields" });
      }

      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: MAIL_USER.value(),
            pass: MAIL_PASS.value(),
          },
        });

        await transporter.sendMail({
          from: `"${fullname}" <${email}>`,
          to: MAIL_USER.value(),
          subject,
          text: body,
        });

        return res.status(200).json({ success: true });
      } catch (err) {
        console.error("Mail error:", err);
        return res.status(500).json({ message: "Email failed" });
      }
    });
  },
);
