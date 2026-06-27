const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

const prefix = "A.";

client.on("ready", () => {
  console.log(`✅ Bot ligado como ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  // COMANDO A.atm
  if (message.content === prefix + "atm") {
    message.reply("🪶 | Você possui **0 Almas**");
  }
});

client.login(process.env.TOKEN);
