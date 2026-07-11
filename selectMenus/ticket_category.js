const {
    ChannelType,
    PermissionFlagsBits,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");


const categories = {
    web: "🌐 تطوير مواقع",
    pc: "💻 برامج كمبيوتر",
    mobile: "📱 برامج هاتف",
    design: "🎨 صور وتصميم"
};


module.exports = {
    customId: "ticket_category",

    async execute(interaction) {


        const type = interaction.values[0];

        const categoryName = categories[type];


        const existing = interaction.guild.channels.cache.find(
            c => c.name === `ticket-${interaction.user.id}`
        );


        if (existing) {
            return interaction.reply({
                content: "❌ عندك تذكرة مفتوحة بالفعل.",
                ephemeral: true
            });
        }



        const channel = await interaction.guild.channels.create({

            name: `ticket-${interaction.user.username}`,

            type: ChannelType.GuildText,


            permissionOverwrites: [

                {
                    id: interaction.guild.id,

                    deny: [
                        PermissionFlagsBits.ViewChannel
                    ]

                },


                {
                    id: interaction.user.id,

                    allow: [
                        PermissionFlagsBits.ViewChannel,
                        PermissionFlagsBits.SendMessages
                    ]

                }

            ]

        });



        const embed = new EmbedBuilder()

            .setTitle("🎫 Ticket Information")

            .setColor("Blue")

            .addFields(

                {
                    name: "👤 Opened By",
                    value: `${interaction.user}`,
                    inline: true
                },

                {
                    name: "📂 Department",
                    value: categoryName,
                    inline: true
                },

                {
                    name: "🕒 Created",
                    value: `<t:${Math.floor(Date.now()/1000)}:R>`,
                    inline: true
                },

                {
                    name: "👮 Claimed By",
                    value: "Nobody",
                    inline: true
                }

            )

            .setFooter({
                text: "Ticket System"
            });



        const claimButton = new ButtonBuilder()

            .setCustomId("claim_ticket")

            .setLabel("Claim")

            .setEmoji("👮")

            .setStyle(ButtonStyle.Success);



        const closeButton = new ButtonBuilder()

            .setCustomId("close_ticket")

            .setLabel("Close")

            .setEmoji("🔒")

            .setStyle(ButtonStyle.Danger);



        const row = new ActionRowBuilder()

            .addComponents(
                claimButton,
                closeButton
            );



        await channel.send({

            content: `${interaction.user}`,

            embeds: [embed],

            components: [row]

        });



        await interaction.reply({

            content: `✅ تم فتح تذكرتك: ${channel}`,

            ephemeral: true

        });


    }
};