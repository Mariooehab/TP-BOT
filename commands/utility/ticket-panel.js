const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    StringSelectMenuBuilder,
    PermissionFlagsBits
} = require("discord.js");


module.exports = {

    data: new SlashCommandBuilder()
        .setName("ticket-panel")
        .setDescription("Create ticket panel")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),


    async execute(interaction) {


        const embed = new EmbedBuilder()
            .setTitle("🎫 Support Tickets")
            .setDescription(
                "اختر نوع التذكرة من القائمة بالأسفل:\n\n" +
                "🌐 تطوير مواقع\n" +
                "💻 برامج كمبيوتر\n" +
                "📱 برامج هاتف\n" +
                "🎨 صور وتصميم"
            )
            .setColor("Blue");


        const menu = new StringSelectMenuBuilder()
            .setCustomId("ticket_category")
            .setPlaceholder("اختر القسم")
            .addOptions(
                {
                    label: "تطوير مواقع",
                    description: "مشاكل أو طلبات المواقع",
                    value: "web",
                    emoji: "🌐"
                },
                {
                    label: "برامج كمبيوتر",
                    description: "برامج الويندوز والكمبيوتر",
                    value: "pc",
                    emoji: "💻"
                },
                {
                    label: "برامج هاتف",
                    description: "تطبيقات وأندرويد",
                    value: "mobile",
                    emoji: "📱"
                },
                {
                    label: "صور وتصميم",
                    description: "تصميمات وصور",
                    value: "design",
                    emoji: "🎨"
                }
            );


        const row = new ActionRowBuilder()
            .addComponents(menu);


        await interaction.reply({
            embeds: [embed],
            components: [row]
        });

    }
};