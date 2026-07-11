module.exports = {
    customId: "pause",

    async execute(interaction) {

        const queue = interaction.client.player.nodes.get(interaction.guild.id);

        if (!queue || !queue.currentTrack) {
            return interaction.reply({
                content: "❌ لا يوجد شيء يعمل.",
                ephemeral: true
            });
        }

        queue.node.pause();

        await interaction.reply({
            content: "⏸️ تم إيقاف الأغنية مؤقتًا.",
            ephemeral: true
        });
    }
};