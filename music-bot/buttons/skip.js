module.exports = {
    customId: "skip",

    async execute(interaction) {

        const queue = interaction.client.player.nodes.get(interaction.guild.id);

        if (!queue) {
            return interaction.reply({
                content: "❌ لا توجد أغنية.",
                ephemeral: true
            });
        }

        queue.node.skip();

        await interaction.reply({
            content: "⏭️ تم تخطي الأغنية.",
            ephemeral: true
        });
    }
};