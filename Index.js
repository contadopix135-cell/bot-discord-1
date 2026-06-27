const { Client, GatewayIntentBits } = require("discord.js");
const fs = require("fs");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

const prefix = "A.";

// Carregar dados
let almas = {};
if (fs.existsSync("almas.json")) {
  almas = JSON.parse(fs.readFileSync("almas.json"));
}

const cooldown = {};

client.on("ready", () => {
  console.log(`✅ Bot ligado como ${client.user.tag}`);
});

// Função para salvar
function salvar() {
  fs.writeFileSync("almas.json", JSON.stringify(almas, null, 2));
}

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  const user = message.author.id;

  if (!almas[user]) almas[user] = 0;

  // 🔥 ATM
  if (message.content === prefix + "atm") {
    message.reply(`🔥 | Você possui **${almas[user]} Almas** 🔥\n\nPegue seu daily e se divirta!`);
  }

  // 🎁 DAILY (20k a 50k)
  if (message.content === prefix + "daily") {
    const tempo = 24 * 60 * 60 * 1000;

    if (cooldown[user] && Date.now() - cooldown[user] < tempo) {
      const restante = tempo - (Date.now() - cooldown[user]);
      const horas = Math.floor(restante / (1000 * 60 * 60));
      const minutos = Math.floor((restante / (1000 * 60)) % 60);

      return message.reply(`⏳ | Espere ${horas}h ${minutos}m`);
    }

    // 💰 valor aleatório entre 20k e 50k
    const ganho = Math.floor(Math.random() * (50000 - 20000 + 1)) + 20000;

    almas[user] += ganho;
    cooldown[user] = Date.now();

    salvar();

    message.reply(`🎁 | Você recebeu **${ganho} Almas** 🔥`);
  }
});

client.login(process.env.TOKEN);
