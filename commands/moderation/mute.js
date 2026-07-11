const { 
    SlashCommandBuilder, 
    PermissionFlagsBits 
} = require("discord.js");

module.exports = {

    data: new SlashCommandBuilder()
        .setName("mute")
        .setDescription("Mute a member")
        .addUserOption(option =>
            option
                .setName("user")
                .setDescription("The user to mute")
                .setRequired(true)
        )
        .addIntegerOption(option =>
            option
                .setName("time")
                .setDescription("Mute time in minutes")
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName("reason")
                .setDescription("Reason for mute")
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),


    async execute(interaction) {

        const user = interaction.options.getUser("user");
        const time = interaction.options.getInteger("time");
        const reason = interaction.options.getString("reason") || "No reason";


        const member = await interaction.guild.members.fetch(user.id);


        if (!member.moderatable) {
            return interaction.reply({
                content: "❌ لا أستطيع عمل mute لهذا العضو.",
                ephemeral: true
            });
        }


        await member.timeout(
            time * 60 * 1000,
            reason
        );


        await interaction.reply({
            content:
            `🔇 تم عمل mute لـ ${user}\n⏱️ المدة: ${time} دقيقة\n📝 السبب: ${reason}`
        });

    }
};