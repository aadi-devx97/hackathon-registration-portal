
import "dotenv/config";
import { google } from "googleapis";

const {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI,
  GOOGLE_REFRESH_TOKEN,
} = process.env;

async function testGmail() {
  try {
    const oauth2Client = new google.auth.OAuth2(
      GOOGLE_CLIENT_ID,
      GOOGLE_CLIENT_SECRET,
      GOOGLE_REDIRECT_URI
    );

    oauth2Client.setCredentials({
      refresh_token: GOOGLE_REFRESH_TOKEN,
    });

    const gmail = google.gmail({
      version: "v1",
      auth: oauth2Client,
    });

    const recipient = "aadi.jain.x97@gmail.com";

    const emailLines = [
      `To: ${recipient}`,
      "Subject: HackathonHub Gmail API Test",
      "Content-Type: text/plain; charset=utf-8",
      "",
      "Hello! This is a test email from the HackathonHub backend.",
      "Gmail API integration is working if you received this message.",
    ];

    const rawEmail = Buffer.from(emailLines.join("\n"))
      .toString("base64url");

    const response = await gmail.users.messages.send({
      userId: "me",
      requestBody: {
        raw: rawEmail,
      },
    });

    console.log("Email sent successfully!");
    console.log("Gmail Message ID:", response.data.id);
  } catch (error) {
    console.error("Gmail API test failed:");
    console.error(error.message);
  }
}

testGmail();
