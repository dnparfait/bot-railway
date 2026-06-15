// Discord bot — run this on your machine, Railway, fly.io, etc.
// Forwards every message of a target channel to your Lovable backend.
//
// 1. npm init -y && npm install discord.js
// 2. Set env vars: DISCORD_BOT_TOKEN, DISCORD_CHANNEL_ID, LOVABLE_WEBHOOK_URL,
//    DISCORD_WEBHOOK_SECRET, USER_ID
// 3. node discord-bot.mjs
//
// Get your USER_ID: after signing in to your dashboard, run in browser console:
//   (await (await fetch('https://YOUR-APP.lovable.app/api/...')).json())
// or query auth.users via the Lovable Cloud admin.

import { Client, GatewayIntentBits } from "discord.js";
import crypto from "node:crypto";

const {
  DISCORD_BOT_TOKEN,
  DISCORD_CHANNEL_ID,
  LOVABLE_WEBHOOK_URL,
  DISCORD_WEBHOOK_SECRET,
  USER_ID,
} = process.env;

for (const [k, v] of Object.entries({
  DISCORD_BOT_TOKEN, DISCORD_CHANNEL_ID, LOVABLE_WEBHOOK_URL, DISCORD_WEBHOOK_SECRET, USER_ID,
})) {
  if (!v) { console.error(`Missing env ${k}`); process.exit(1); }
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => console.log(`Logged in as ${client.user.tag}`));

client.on("messageCreate", async (msg) => {
  if (msg.channel.id !== DISCORD_CHANNEL_ID) return;
  if (msg.author.bot) return;

  const body = JSON.stringify({
    author: msg.author.username,
    channel_id: msg.channel.id,
    message_id: msg.id,
    content: msg.content,
  });
  const signature = crypto
    .createHmac("sha256", DISCORD_WEBHOOK_SECRET)
    .update(body)
    .digest("hex");

  try {
    const res = await fetch(LOVABLE_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Webhook-Signature": signature,
        "X-User-Id": USER_ID,
      },
      body,
    });
    console.log(`→ ${msg.author.username}: ${res.status}`);
  } catch (e) {
    console.error("forward error", e);
  }
});

client.login(DISCORD_BOT_TOKEN);
