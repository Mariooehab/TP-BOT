const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

module.exports = {

    data: new SlashCommandBuilder()
        .setName("play")
        .setDescription("Play a song")
        .addStringOption(option =>
            option
                .setName("song")
                .setDescription("Song name or YouTube URL")
                .setRequired(true)
        ),

    async execute(interaction) {

        const song = interaction.options.getString("song");
        const voice = interaction.member.voice.channel;

        if (!voice) {
            return interaction.reply({
                content: "❌ يجب أن تدخل روم صوتي أولاً.",
                ephemeral: true
            });
        }

        await interaction.deferReply();

        try {

            await interaction.client.player.play(
                voice,
                song,
                {
                    nodeOptions: {
                        metadata: interaction.channel
                    }
                }
            );

           const queue =
interaction.client.player.nodes.get(interaction.guild.id);

            const track =
                queue.currentTrack;

            const embed = new EmbedBuilder()
                .setColor("#5865F2")
                .setTitle("🎵 Now Playing")
                .setDescription(`**${track.title}**`)
                .setThumbnail(track.thumbnail)
                .addFields(
                    {
                        name: "👤 Artist",
                        value: track.author,
                        inline: true
                    },
                    {
                        name: "⏱️ Duration",
                        value: track.duration,
                        inline: true
                    },
                    {
                        name: "🙋 Requested By",
                        value: `${interaction.user}`,
                        inline: true
                    },
                    {
                        name: "📺 Source",
                        value: track.url,
                        inline: false
                    }
                )
                .setFooter({
                    text: "TB Music"
                })
                .setTimestamp();

            const row = new ActionRowBuilder()
                .addComponents(

                    new ButtonBuilder()
                        .setCustomId("pause")
                        .setEmoji("⏸️")
                        .setStyle(ButtonStyle.Secondary),

                    new ButtonBuilder()
                        .setCustomId("resume")
                        .setEmoji("▶️")
                        .setStyle(ButtonStyle.Success),

                    new ButtonBuilder()
                        .setCustomId("skip")
                        .setEmoji("⏭️")
                        .setStyle(ButtonStyle.Primary),

                    new ButtonBuilder()
                        .setCustomId("loop")
                        .setEmoji("🔁")
                        .setStyle(ButtonStyle.Secondary),

                    new ButtonBuilder()
                        .setCustomId("stop")
                        .setEmoji("⏹️")
                        .setStyle(ButtonStyle.Danger)
                );

            await interaction.editReply({
                embeds: [embed],
                components: [row]
            });

        } catch (err) {

            console.error(err);

            await interaction.editReply({
                content: "❌ حدث خطأ أثناء تشغيل الأغنية."
            });

        }

    }

};