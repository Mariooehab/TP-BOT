module.exports = {
    customId: "stop",

    async execute(interaction) {

        const queue = interaction.client.player.nodes.get(interaction.guild.id);

        if (!queue) {
            return interaction.reply({
                content: "❌ لا توجد أغنية.",
                ephemeral: true
            });
        }

        queue.delete();

        await interaction.reply({
            content: "⏹️ تم إيقاف التشغيل.",
            ephemeral: true
        });
    }
};