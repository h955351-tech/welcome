const {
  Client, GatewayIntentBits, EmbedBuilder, Events,
} = require("discord.js");
const http = require('http');

// ✅ Keep-Alive Server (لمنع النوم على Render)
http.createServer((req, res) => res.end('ALshayeb Welcome Bot is alive!')).listen(process.env.PORT || 3000);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

const TOKEN              = process.env.DISCORD_TOKEN;
const WELCOME_CHANNEL_ID = "1402714740647530567"; // أيدي روم الترحيب

const OWNER_ID           = "1284537709515243582"; // أيدي صاحب السيرفر
const NAYEF_ID           = "1465136964041703435"; // أيدي نايم
const AJAM_ID            = "1265746767421374587"; // أيدي عجم

const FAST_CHANNEL_ID    = "1508337816587730995"; // أيدي روم الوصول السريع
const RULES_CHANNEL_ID   = "1482545524304248893"; // أيدي روم القوانين

// 🖼️ رابط صورة الترحيب
const WELCOME_IMAGE_URL  = "https://cdn.discordapp.com/attachments/1469055897194987712/1530784927593791558/aalshayeeb.png?ex=6a66d60f&is=6a65848f&hm=786638bec017b48bf6f1751fcd01ab056fc0dfb8d8e83342786d6d681d23dd06&"; 

client.once(Events.ClientReady, () => {
  console.log(`✅ ${client.user.tag} بوت الترحيب جاهز وشغال!`);
});

client.on(Events.GuildMemberAdd, async (member) => {
  try {
    const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
    if (!channel) return;

    const welcomeEmbed = new EmbedBuilder()
      .setColor("#0099ff")
      .setDescription(
        "𝑾𝑬𝑳𝑪𝑶𝑴𝑬 𝑻𝑶 AlShayeb Group : <@" + member.id + ">\n" +
        "**Owner ship :** <@" + OWNER_ID + ">\n" +
        "**Owner Group :** <@" + NAYEF_ID + "> + <@" + AJAM_ID + ">\n" +
        "انت العضو رقم : " + member.guild.memberCount + "\n" +
        "<#" + FAST_CHANNEL_ID + ">\n" +
        "<#" + RULES_CHANNEL_ID + ">"
      );

    if (WELCOME_IMAGE_URL) {
      welcomeEmbed.setImage(WELCOME_IMAGE_URL);
    }

    await channel.send({
      content: "@everyone",
      embeds: [welcomeEmbed]
    });

  } catch (error) {
    console.error("خطأ في إرسال رسالة الترحيب:", error);
  }
});

client.login(TOKEN);
