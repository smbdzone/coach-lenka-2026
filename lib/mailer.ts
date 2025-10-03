// lib/mailer.ts
import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.ADMIN_EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendMail(to: string, subject: string, text: string) {
  return transporter.sendMail({
    from: `"Coach Linka" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
  });
}
