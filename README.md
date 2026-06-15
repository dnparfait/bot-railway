# Discord Trade Bot — Railway 24/7

Bot Discord qui transfère les messages d'un salon vers ton app Lovable.

## 1. Préparer le dépôt

Ce dossier `bot/` est autonome. Pousse-le dans un repo GitHub dédié
(ou utilise la CLI Railway depuis ce dossier).

Copie aussi le fichier `discord-bot.mjs` à la racine du dossier :

```bash
cp ../scripts/discord-bot.mjs ./discord-bot.mjs
```

## 2. Déployer sur Railway

### Option A — via GitHub
1. Crée un nouveau projet sur https://railway.app
2. « Deploy from GitHub repo » → sélectionne ton repo
3. Railway détecte `package.json` et lance `npm start`

### Option B — via la CLI
```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

## 3. Variables d'environnement (Railway → Variables)

| Variable | Valeur |
|---|---|
| `DISCORD_BOT_TOKEN` | Token du bot (Discord Developer Portal) |
| `DISCORD_CHANNEL_ID` | ID du salon à surveiller |
| `LOVABLE_WEBHOOK_URL` | `https://group-trade-automator.lovable.app/api/public/discord-webhook` |
| `DISCORD_WEBHOOK_SECRET` | Le même secret que côté Lovable |
| `USER_ID` | Ton user_id Lovable Cloud |

## 4. Vérifier

Logs Railway → tu dois voir `Logged in as <BotName>#0000`.
Envoie un message dans le salon → il apparaît dans ton app.

## Coût
~5 $/mois (plan Hobby) pour un petit bot en continu.
