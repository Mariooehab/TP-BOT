const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("kick")
        .setDescription("طرد عضو من السيرفر")
        .addUserOption(option =>
            option
                .setName("member")
                .setDescription("العضو المراد طرده")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

    async execute(interaction) {

        const user = interaction.options.getUser("member");
        const member = await interaction.guild.members.fetch(user.id);

        if (!member.kickable) {
            return interaction.reply({
                content: "❌ لا أستطيع طرد هذا العضو.",
                ephemeral: true
            });
        }

        await member.kick();

        await interaction.reply(`✅ تم طرد ${user.tag}`);
    },
};