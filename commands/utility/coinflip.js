const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("coinflip")
        .setDescription("اقلب عملة معدنية"),

    async execute(interaction) {
        const results = ["👑 ملك", "✍️ كتابة"];

        const randomResult = results[Math.floor(Math.random() * results.length)];

        await interaction.reply(`🪙 النتيجة: **${randomResult}**`);
    },
};