const { Client, GatewayIntentBits, Partials, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ChannelType, PermissionsBitField } = require("discord.js");
const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

client.once("ready", () => {
    console.log(`STEAL CITY Bot Online!`);
});

// פקודה ליצירת הפאנל
client.on("interactionCreate", async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === "ticketpanel") {

        const embed = new EmbedBuilder()
            .setTitle("STEAL CITY | Ticket Panel")
            .setDescription("בחר את סוג הטיקט שברצונך לפתוח:")
            .setColor("#ff9900")
            .setThumbnail("https://i.imgur.com/xnYH6Yg.png"); // תחליף לתמונה שלך

        const menu = new StringSelectMenuBuilder()
            .setCustomId("ticket_select")
            .setPlaceholder("בחר סוג טיקט")
            .addOptions([
                {
                    label: "תלונה על שחקן",
                    value: "player_report",
                    emoji: "🧑‍⚖️"
                },
                {
                    label: "תלונה על הרחקה מפשע",
                    value: "crime_ban_report",
                    emoji: "🚫"
                },
                {
                    label: "שאלה",
                    value: "question",
                    emoji: "❓"
                }
            ]);

        const row = new ActionRowBuilder().addComponents(menu);

        await interaction.reply({ embeds: [embed], components: [row] });
    }
});

// פתיחת טיקט
client.on("interactionCreate", async interaction => {
    if (!interaction.isStringSelectMenu()) return;
    if (interaction.customId !== "ticket_select") return;

    const option = interaction.values[0];
    const user = interaction.user;

    let ticketName = "";
    if (option === "player_report") ticketName = `player-report-${user.username}`;
    if (option === "crime_ban_report") ticketName = `crime-ban-${user.username}`;
    if (option === "question") ticketName = `question-${user.username}`;

    const guild = interaction.guild;

    const channel = await guild.channels.create({
        name: ticketName,
        type: ChannelType.GuildText,
        permissionOverwrites: [
            {
                id: guild.id,
                deny: [PermissionsBitField.Flags.ViewChannel],
            },
            {
                id: user.id,
                allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages],
            }
        ],
    });

    const embed = new EmbedBuilder()
        .setTitle("הטיקט נפתח בהצלחה")
        .setDescription(`שלום ${user}, הנה הטיקט שלך:\n${channel}`)
        .setColor("#ffaa00");

    await interaction.reply({ embeds: [embed], ephemeral: true });

    await channel.send(`ברוך הבא לטיקט, ${user}! צוות STEAL CITY בדרך אליך.`);
});

// הפעלת הבוט
client.login("TOKEN-HERE");