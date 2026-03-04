import { google } from "googleapis";

export async function pingGoogleIndexingAPI(
  url: string,
  type: "URL_UPDATED" | "URL_DELETED" = "URL_UPDATED",
) {
  try {
    // 1. Get credentials securely from Vercel environment
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;

    if (!privateKey || !clientEmail) {
      console.log("Missing Google API credentials.");

      return false;
    }

    // 2. Authenticate the Service Account
    // NEW WAY (Passes a single configuration object)
    const jwtClient = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/indexing"],
    });

    await jwtClient.authorize();

    // 3. Ping Google
    const response = await google.indexing("v3").urlNotifications.publish({
      auth: jwtClient,
      requestBody: { url, type },
    });

    console.log(`Successfully pinged Google for: ${url}`);

    return true;
  } catch (error: any) {
    console.log("Google Indexing API Error:", error.message);

    return false;
  }
}
