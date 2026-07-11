const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ban")
        .setDescription("حظر عضو من السيرفر")
        .addUserOption(option =>
            option
                .setName("member")
                .setDescription("العضو المراد حظره")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

    async execute(interaction) {

        const user = interaction.options.getUser("member");
        const member = await interaction.guild.members.fetch(user.id);

        if (!member.bannable) {
            return interaction.reply({
                content: "❌ لا أستطيع حظر هذا العضو.",
                ephemeral: true
            });
        }

        await member.ban();

        await interaction.reply(`🔨 تم حظر ${user.tag}`);
    },
};