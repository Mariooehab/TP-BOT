const {
    SlashCommandBuilder,
    PermissionFlagsBits,
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("clear")
        .setDescription("حذف عدد من الرسائل")
        .addIntegerOption(option =>
            option
                .setName("amount")
                .setDescription("عدد الرسائل")
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(100)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

    async execute(interaction) {

        const amount = interaction.options.getInteger("amount");

        await interaction.channel.bulkDelete(amount, true);

        await interaction.reply({
            content: `✅ تم حذف **${amount}** رسالة.`,
            ephemeral: true
        });
    },
};
