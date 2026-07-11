module.exports = {
    customId: "resume",

    async execute(interaction) {

        const queue = interaction.client.player.nodes.get(interaction.guild.id);

        if (!queue) {
            return interaction.reply({
                content: "❌ لا يوجد شيء يعمل.",
                ephemeral: true
            });
        }

        queue.node.resume();

        await interaction.reply({
            content: "▶️ تم استكمال التشغيل.",
            ephemeral: true
        });
    }
};