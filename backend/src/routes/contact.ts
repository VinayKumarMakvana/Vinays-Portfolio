import { Router, Request, Response } from "express";
import { ContactMessage } from "../models/ContactMessage";

const router = Router();

function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post("/", async (req: Request, res: Response) => {
  try {
    const rawName = req.body?.name;
    const rawEmail = req.body?.email;
    const rawSubject = req.body?.subject;
    const rawMessage = req.body?.message;

    if (
      typeof rawName !== "string" ||
      typeof rawEmail !== "string" ||
      typeof rawMessage !== "string"
    ) {
      return res
        .status(400)
        .json({ error: "Name, email, and message must be valid text." });
    }

    const name = rawName.trim();
    const email = rawEmail.trim();
    const subject = typeof rawSubject === "string" ? rawSubject.trim() : "";
    const message = rawMessage.trim();

    if (name.length < 2 || name.length > 100) {
      return res
        .status(400)
        .json({ error: "Name must be between 2 and 100 characters." });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "Please provide a valid email." });
    }

    if (subject.length > 150 || message.length < 10 || message.length > 4000) {
      return res
        .status(400)
        .json({ error: "Message or subject length is out of allowed bounds." });
    }

    const newMessage = new ContactMessage({ name, email, subject, message });
    await newMessage.save();

    res.status(201).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error(
      "Contact form error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    res
      .status(500)
      .json({ error: "Failed to send message. Please try again later." });
  }
});

export default router;
