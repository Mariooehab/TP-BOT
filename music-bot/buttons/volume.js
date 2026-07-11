module.exports = {
    customId: "volume",

    async execute(interaction) {

        const queue = interaction.client.player.nodes.get(interaction.guild.id);

        if (!queue) {

            return interaction.reply({
                content: "❌ لا يوجد تشغيل.",
                ephemeral: true
            });

        }

        await interaction.reply({
            content: `🔊 مستوى الصوت الحالي: ${queue.node.volume}%`,
            ephemeral: true
        });

    }
};