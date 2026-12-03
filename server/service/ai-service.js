import dotenv from "dotenv";
dotenv.config({ path: "./deployment/.env" });

import { generateReply } from "./gemini.js";

export const AIMailService = async (req, res) => {
  const { status, body } = await generateReply(req.body || {});
  res.status(status).json(body);
};

export const mailService = async(req, res) => {
    try {
      const { message, toEmail } = req.body;
      const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
          user: process.env.MY_EMAIL,
          pass: process.env.MY_APP_PASSWORD, // Gmail App password
        },
      });

      const mailOptions = {
        from: process.env.MY_EMAIL,
        to: toEmail,
        subject: `Message for ${role}`,
        text: message,
      };

      await transporter.sendMail(mailOptions);
      res.status(200).json({ success: true, message: 'Mail Sent'});
        
    } catch(err) {
      console.error(err);
      res.status(500).json({ success: false, error: err.message });
    }
}