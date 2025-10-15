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


export async function sendResetEmail(to: string, resetUrl: string) {
  const mailOptions = {
    from: `"Coach Lenka" <${process.env.ADMIN_EMAIL}>`,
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