import * as Sentry from "@sentry/nextjs";
import { google } from "googleapis";

export async function pingGoogleIndexingAPI(
  url: string,
  type: "URL_UPDATED" | "URL_DELETED" = "URL_UPDATED",
) {
  try {
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;

    if (!privateKey || !clientEmail) {
      Sentry.captureMessage("Missing Google API credentials.", "warning");

      return false;
    }

    const jwtClient = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/indexing"],
    });

    await jwtClient.authorize();

    await google.indexing("v3").urlNotifications.publish({
      auth: jwtClient,
      requestBody: { url, type },
    });

    return true;
  } catch (error) {
    Sentry.captureException(error, {
      extra: {
        url,
        type,
      },
    });

    return false;
  }
}
