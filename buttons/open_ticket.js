const { PermissionFlagsBits, ChannelType } = require("discord.js");

module.exports = {
    customId: "open_ticket",

    async execute(interaction) {

        const existing = interaction.guild.channels.cache.find(
            channel => channel.name === `ticket-${interaction.user.id}`
        );

        if (existing) {
            return interaction.reply({
                content: "❌ عندك تذكرة مفتوحة بالفعل.",
                ephemeral: true
            });
        }

        const channel = await interaction.guild.channels.create({
            name: `ticket-${interaction.user.id}`,
            type: ChannelType.GuildText,
            permissionOverwrites: [
                {
                    id: interaction.guild.id,
                    deny: [PermissionFlagsBits.ViewChannel],
                },
                {
                    id: interaction.user.id,
                    allow: [
                        PermissionFlagsBits.ViewChannel,
                        PermissionFlagsBits.SendMessages
                    ],
                },
            ],
        });

        const { ButtonBuilder, ButtonStyle, ActionRowBuilder } = require("discord.js");

const closeButton = new ButtonBuilder()
    .setCustomId("close_ticket")
    .setLabel("Close Ticket")
    .setEmoji("🔒")
    .setStyle(ButtonStyle.Danger);

const row = new ActionRowBuilder()
    .addComponents(closeButton);


await channel.send({
    content: `🎫 مرحباً <@${interaction.user.id}>\nاكتب مشكلتك هنا، ولإغلاق التذكرة اضغط الزر بالأسفل.`,
    components: [row]
});


await interaction.reply({
    content: `✅ تم فتح تذكرتك: ${channel}`,
    ephemeral: true
});
    }
};