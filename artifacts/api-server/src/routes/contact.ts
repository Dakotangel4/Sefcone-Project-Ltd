import { Router, type IRouter } from "express";
import { SubmitContactBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { name, email, phone, service, message } = parsed.data;

  req.log.info(
    { name, email, phone, service },
    "New contact form submission from Sefcone website"
  );

  const autoReply = {
    success: true,
    message: `Thank you ${name}! We have received your enquiry and our team will contact you within 24 hours. For urgent matters, please call us at 0703 131 4689 or WhatsApp us directly.`,
  };

  res.status(201).json(autoReply);
});

export default router;
