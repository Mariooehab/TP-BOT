const {
    SlashCommandBuilder,
    EmbedBuilder
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("userinfo")
        .setDescription("يعرض معلومات عن عضو")
        .addUserOption(option =>
            option
                .setName("member")
                .setDescription("اختر العضو")
                .setRequired(false)
        ),

    async execute(interaction) {

        const user = interaction.options.getUser("member") || interaction.user;
        const member = await interaction.guild.members.fetch(user.id);

        const embed = new EmbedBuilder()
            .setTitle("👤 معلومات العضو")
            .setThumbnail(user.displayAvatarURL({ dynamic: true }))
            .addFields(
                { name: "📝 الاسم", value: user.username, inline: true },
                { name: "🆔 ID", value: user.id, inline: true },
                { name: "🤖 بوت؟", value: user.bot ? "نعم" : "لا", inline: true },
                { name: "📅 إنشاء الحساب", value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>` },
                { name: "📥 الانضمام للسيرفر", value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>` }
            )
            .setColor("Blue");

        await interaction.reply({ embeds: [embed] });
    },
};