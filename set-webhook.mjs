import process from "node:process";
const token=process.env.BOT_TOKEN, site=process.env.SITE_URL, secret=process.env.WEBHOOK_SECRET;
if(!token||!site||!secret){console.error("Set BOT_TOKEN, SITE_URL and WEBHOOK_SECRET first.");process.exit(1);}
const base=site.replace(/\/+$/,""), api=`https://api.telegram.org/bot${token}`;
async function call(method,body){
 const r=await fetch(`${api}/${method}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
 const data=await r.json();if(!data.ok){console.error(method,data);process.exit(1);}console.log(method+": OK");
}
await call("setWebhook",{url:`${base}/.netlify/functions/bot`,secret_token:secret,allowed_updates:["message"]});
await call("setChatMenuButton",{menu_button:{type:"web_app",text:"OPEN APP",web_app:{url:base}}});
await call("setMyCommands",{commands:[{command:"start",description:"Open the encoder Mini App"},{command:"help",description:"How to use the bot"},{command:"howto",description:"Show usage instructions"}]});
console.log("Webhook and Mini App menu configured.");
