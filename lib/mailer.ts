// lib/mailer.ts
// EMAIL_USER: Gmail account used for SMTP login and as the From address
// EMAIL_PASS: its app password
// ADMIN_NOTIFY_EMAIL: inbox for booking/contact/sign-up notifications (defaults to EMAIL_USER)
import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const FROM_ADDRESS = `"Coach Lenka" <${process.env.EMAIL_USER}>`;

export function getAdminNotifyEmail(): string {
  return (process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER) as string;
}

export async function sendMail(to: string, subject: string, text: string) {
  return transporter.sendMail({
    from: FROM_ADDRESS,
    to,
    subject,
    text,
  });
}


export async function sendResetEmail(to: string, resetUrl: string) {
  const mailOptions = {
    from: FROM_ADDRESS,
    to,
    subject: "Password Reset Request",
    html: `
      <div style="font-family:Arial,sans-serif;padding:20px;">
        <h2>Password Reset</h2>
        <p>You requested a password reset. Click the button below to reset your password:</p>
        <a href="${resetUrl}" style="background-color:#f15c36;color:white;padding:10px 15px;border-radius:5px;text-decoration:none;">Reset Password</a>
        <p>This link expires in 15 minutes.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
}
