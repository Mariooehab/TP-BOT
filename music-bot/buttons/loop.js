const { QueueRepeatMode } = require("discord-player");

module.exports = {
    customId: "loop",

    async execute(interaction) {

        const queue = interaction.client.player.nodes.get(interaction.guild.id);

        if (!queue) {
            return interaction.reply({
                content: "❌ لا توجد أغنية.",
                ephemeral: true
            });
        }

        if (queue.repeatMode === QueueRepeatMode.TRACK) {

            queue.setRepeatMode(QueueRepeatMode.OFF);

            return interaction.reply({
                content: "➡️ تم إلغاء اللوب.",
                ephemeral: true
            });
        }

        queue.setRepeatMode(QueueRepeatMode.TRACK);

        await interaction.reply({
            content: "🔁 تم تفعيل اللوب.",
            ephemeral: true
        });
    }
};