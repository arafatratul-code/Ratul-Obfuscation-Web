exports.handler = async (event) => {
  const respond = (statusCode, body) => ({
    statusCode,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    body: JSON.stringify(body)
  });

  if (event.httpMethod !== "GET") return respond(405, { ok: false, error: "Use GET" });

  const key = process.env.SETUP_KEY;
  const supplied = event.queryStringParameters?.key;
  if (!key || !supplied || supplied !== key) return respond(403, { ok: false, error: "Forbidden" });

  const token = process.env.BOT_TOKEN;
  const secret = process.env.WEBHOOK_SECRET;
  const appUrl = (process.env.WEB_APP_URL || "").replace(/\/+$/, "");
  if (!token || !secret || !appUrl) {
    return respond(500, { ok: false, error: "Set BOT_TOKEN, WEBHOOK_SECRET and WEB_APP_URL in Netlify first" });
  }

  const api = `https://api.telegram.org/bot${token}`;
  const call = async (method, body) => {
    const r = await fetch(`${api}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    return r.json();
  };

  const webhook = await call("setWebhook", {
    url: `${appUrl}/.netlify/functions/bot`,
    secret_token: secret,
    allowed_updates: ["message"]
  });
  if (!webhook.ok) return respond(502, { ok: false, step: "setWebhook", detail: webhook.description });

  const menu = await call("setChatMenuButton", {
    menu_button: { type: "web_app", text: "OPEN APP", web_app: { url: appUrl } }
  });
  if (!menu.ok) return respond(502, { ok: false, step: "setChatMenuButton", detail: menu.description });

  const commands = await call("setMyCommands", {
    commands: [
      { command: "start", description: "Open the encoder Mini App" },
      { command: "help", description: "How to use the bot" },
      { command: "howto", description: "Show usage instructions" }
    ]
  });
  if (!commands.ok) return respond(502, { ok: false, step: "setMyCommands", detail: commands.description });

  return respond(200, {
    ok: true,
    message: "Telegram webhook, Mini App menu button and commands configured."
  });
};
