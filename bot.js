const API = "https://api.telegram.org";
const send = async (method, data, token) => {
  const r = await fetch(`${API}/bot${token}/${method}`, {
    method: "POST", headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data)
  });
  return r.json();
};
exports.handler = async (event) => {
  const out = (statusCode, body) => ({statusCode, headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)});
  if (event.httpMethod !== "POST") return out(405,{ok:false,error:"Method not allowed"});
  const token = process.env.BOT_TOKEN, secret = process.env.WEBHOOK_SECRET, app = process.env.WEB_APP_URL;
  if (!token || !secret || !app) return out(500,{ok:false,error:"Missing server environment variables"});
  const got = event.headers["x-telegram-bot-api-secret-token"] || event.headers["X-Telegram-Bot-Api-Secret-Token"];
  if (got !== secret) return out(401,{ok:false,error:"Unauthorized"});
  let update;
  try { update = JSON.parse(event.body || "{}"); } catch { return out(400,{ok:false,error:"Invalid JSON"}); }
  const m = update.message;
  if (!m?.chat?.id || !m.text) return out(200,{ok:true,ignored:true});
  const tokenVal = token, chat_id = m.chat.id, cmd = m.text.trim().toLowerCase();
  const website = process.env.WEBSITE_URL || "https://ratul-encoder-pro-layer-v3.netlify.app/";
  const community = process.env.COMMUNITY_URL || "https://t.me/BDT_SP_COMMUNITY";
  const developer = process.env.DEVELOPER_URL || "https://t.me/ARAFAT_RATUL_99";
  const support = process.env.SUPPORT_URL || community;
  const reply_markup = {inline_keyboard:[
    [{text:"🚀 OPEN ENCODER MINI APP",web_app:{url:app}}],
    [{text:"🌐 WEBSITE",url:website},{text:"👥 TELEGRAM COMMUNITY",url:community}],
    [{text:"👨‍💻 DEVELOPER",url:developer},{text:"🆘 HELP / SUPPORT",url:support}]
  ]};
  let text;
  if (cmd === "/start" || cmd.startsWith("/start ")) {
    const name = m.from?.first_name || "there";
    text = `Welcome ${name} to RATUL ULTRA ENCODER!\\n\\nOpen the Mini App to access your existing encoder website and useful links.`;
  } else if (cmd === "/help" || cmd === "/howto") {
    text = "HOW TO USE\\n\\n1. Tap OPEN ENCODER MINI APP.\\n2. Tap OPEN ENCODER inside the Mini App.\\n3. Use the other buttons for website, community, developer and support.\\n\\nThis Mini App is a launcher for your existing website; it does not modify the encoder.";
  } else {
    text = "Send /start to open RATUL ULTRA ENCODER, or /help for instructions.";
  }
  const result = await send("sendMessage",{chat_id,text,reply_markup},tokenVal);
  if (!result.ok) console.error("Telegram sendMessage error",result);
  return out(200,{ok:true});
};
