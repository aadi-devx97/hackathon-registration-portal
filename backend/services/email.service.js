import { google } from "googleapis";

const SENDER_EMAIL = process.env.EMAIL_FROM_ADDRESS;
const SENDER_NAME = process.env.EMAIL_FROM_NAME || "HackathonHub";

const requiredEnv = [
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
  "GOOGLE_REDIRECT_URI",
  "GOOGLE_REFRESH_TOKEN",
  "EMAIL_FROM_ADDRESS",
];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing required email configuration: ${key}`);
  }
}

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

oauth2Client.setCredentials({
  refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
});

const gmail = google.gmail({
  version: "v1",
  auth: oauth2Client,
});

const encodeSubject = (subject) =>
  `=?UTF-8?B?${Buffer.from(subject, "utf8").toString("base64")}?=`;

const sendEmail = async ({ to, subject, text, replyTo }) => {
  if (!to) {
    throw new Error("Recipient email address is missing.");
  }

  const headers = [
    `From: "${SENDER_NAME}" <${SENDER_EMAIL}>`,
    `To: ${to}`,
    `Subject: ${encodeSubject(subject)}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
  ];

  if (replyTo) {
    headers.push(`Reply-To: ${replyTo}`);
  }

  const body = Buffer.from(text, "utf8").toString("base64");

  const message = [
    ...headers,
    "",
    body,
  ].join("\r\n");

  const raw = Buffer.from(message, "utf8").toString("base64url");

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: { raw },
  });

  return response.data;
};

// Send account verification OTP
export const sendOtpEmail = async (email, otp) => {
  return sendEmail({
    to: email,
    subject: "Your HackathonHub Verification Code",
    text: `Hello,

Your HackathonHub verification code is: ${otp}

This code expires in 10 minutes.

If you did not request this code, please ignore this email.

Thank you,
HackathonHub`,
  });
};

// Send hackathon registration confirmation
export const sendRegistrationEmail = async (registration) => {
  return sendEmail({
    to: registration.email,
    subject: "HackathonHub Registration Confirmation",
    text: `Hello,

Your hackathon registration has been successfully submitted.

Registration Details:

Project Name: ${registration.projectName}
Domain: ${registration.domain}
Team Size: ${registration.teamSize}

Your registration details have been saved successfully.

Thank you for participating!

HackathonHub`,
  });
};

// Send contact form messages to the project owner's Gmail
export const sendContactEmail = async ({ name, email, message }) => {
  return sendEmail({
    to: SENDER_EMAIL,
    replyTo: email,
    subject: "New HackathonHub Contact Message",
    text: `A new message has been received through HackathonHub.

Name: ${name}
Email: ${email}

Message:
${message}`,
  });
};
