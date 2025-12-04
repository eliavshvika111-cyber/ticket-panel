const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const commands = [
    new SlashCommandBuilder()
        .setName("ticketpanel")
        .setDescription("יוצר את פאנל הטיקטים בשרת")
];

const rest = new REST({ version: "10" }).setToken("TOKEN-HERE");

(async () => {
    try {
        await rest.put(
            Routes.applicationCommands("BOT-ID-HERE"),
            { body: commands }
        );
        console.log("Commands Loaded!");
    } catch (err) {
        console.error(err);
    }
})();