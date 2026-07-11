const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("avatar")
        .setDescription("يعرض صورة بروفايل عضو")
        .addUserOption(option =>
            option
                .setName("member")
                .setDescription("اختر العضو")
                .setRequired(false)
        ),

    async execute(interaction) {
        const member = interaction.options.getUser("member") || interaction.user;

        await interaction.reply(member.displayAvatarURL({
            size: 1024,
            extension: "png"
        }));
    },
};