import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first");

export async function sendTelegramMessage(html: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN!;
  const chatId = process.env.TELEGRAM_CHAT_ID!;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: html,
      parse_mode: "HTML",
      disable_web_page_preview: false,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text();

    throw new Error(
      `Telegram API Error: ${res.status} ${res.statusText} - ${errorText}`,
    );
  }
}
