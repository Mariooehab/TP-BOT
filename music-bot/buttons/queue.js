module.exports = {
    customId: "queue",

    async execute(interaction) {

        const queue = interaction.client.player.nodes.get(interaction.guild.id);

        if (!queue || queue.tracks.size === 0) {

            return interaction.reply({
                content: "📭 قائمة التشغيل فارغة.",
                ephemeral: true
            });

        }

        const songs = queue.tracks
            .toArray()
            .slice(0, 10)
            .map((song, i) => `${i + 1}. ${song.title}`)
            .join("\n");

        await interaction.reply({
            content: `📜 **Queue**\n${songs}`,
            ephemeral: true
        });

    }
};