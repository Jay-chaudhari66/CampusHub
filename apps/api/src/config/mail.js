import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

export async function verifyMailConnection() {
  await transporter.verify();

  console.log("Mail server connection successful");
}

export async function sendMail({
  to,
  subject,
  html,
  text,
}) {
  const result = await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject,
    text,
    html,
  });

  return result;
}

export default transporter;