module.exports = {
    customId: "shuffle",

    async execute(interaction) {

        const queue = interaction.client.player.nodes.get(interaction.guild.id);

        if (!queue) {
            return interaction.reply({
                content: "❌ لا يوجد Queue.",
                ephemeral: true
            });
        }

        queue.tracks.shuffle();

        await interaction.reply({
            content: "🔀 تم خلط قائمة التشغيل.",
            ephemeral: true
        });
    }
};