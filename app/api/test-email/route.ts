import { brevo } from "@/lib/mail/brevo";

export async function GET() {
  await brevo.transactionalEmails.sendTransacEmail({
    subject: "Test Email",
    textContent: "If you read this, your setup works.",
    sender: { name: "NE Career Hub", email: "jobs@necareerhub.in" },
    to: [{ email: "rushadmahmed@gmail.com" }],
  });

  return Response.json({ success: true });
}
