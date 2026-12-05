import "dotenv/config";
import { google } from "googleapis";
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";

const {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI,
} = process.env;

if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REDIRECT_URI) {
  console.error("Missing Google OAuth environment variables.");
  process.exit(1);
}

const redirectUrl = new URL(GOOGLE_REDIRECT_URI);
const port = Number(redirectUrl.port || 80);
const callbackPath = redirectUrl.pathname;

const oauth2Client = new google.auth.OAuth2(
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI
);

const SCOPES = [
  "https://www.googleapis.com/auth/gmail.send",
];

const state = randomBytes(32).toString("hex");

const authorizationUrl = oauth2Client.generateAuthUrl({
  access_type: "offline",
  prompt: "consent",
  scope: SCOPES,
  state,
});

const server = createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url, GOOGLE_REDIRECT_URI);

    if (requestUrl.pathname !== callbackPath) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    const returnedState = requestUrl.searchParams.get("state");
    const code = requestUrl.searchParams.get("code");
    const error = requestUrl.searchParams.get("error");

    if (error) {
      res.writeHead(400, { "Content-Type": "text/html" });
      res.end("<h2>Google authorization was denied.</h2>");
      console.error("Authorization error:", error);
      server.close();
      return;
    }

    if (returnedState !== state || !code) {
      res.writeHead(400, { "Content-Type": "text/html" });
      res.end("<h2>Invalid OAuth callback.</h2>");
      server.close();
      return;
    }

    const { tokens } = await oauth2Client.getToken(code);

    if (!tokens.refresh_token) {
      throw new Error(
        "No refresh token received. Run the script again and approve consent."
      );
    }

    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <h2>HackathonHub Gmail authorization successful!</h2>
      <p>You can close this browser tab and return to VS Code.</p>
    `);

    console.log("\nGmail authorization successful!");
    console.log("\nAdd this variable to your backend .env:\n");
    console.log(`GOOGLE_REFRESH_TOKEN=${tokens.refresh_token}`);
    console.log("\nKeep this token private. Never commit it to GitHub.");

    server.close();
  } catch (error) {
    console.error("OAuth token generation failed:", error.message);

    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Token generation failed. Check your VS Code terminal.");

    server.close();
  }
});

server.listen(port, () => {
  console.log("\nOpen this authorization URL in your browser:\n");
  console.log(authorizationUrl);
  console.log(`\nWaiting for Google callback on port ${port}...`);
});
