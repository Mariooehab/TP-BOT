const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits,
    ActionRowBuilder,
    StringSelectMenuBuilder
} = require("discord.js");


module.exports = {

    data: new SlashCommandBuilder()

        .setName("say")
        .setDescription("Send a message")

        .addStringOption(option =>
            option
                .setName("message")
                .setDescription("Message content")
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName("type")
                .setDescription("Message type")
                .addChoices(
                    {
                        name: "Normal",
                        value: "normal"
                    },
                    {
                        name: "Embed",
                        value: "embed"
                    }
                )
                .setRequired(true)
        )

        .addBooleanOption(option =>
            option
                .setName("reply")
                .setDescription("Reply to a message")
        )

        .addStringOption(option =>
            option
                .setName("title")
                .setDescription("Embed title")
        )

        .addStringOption(option =>
            option
                .setName("color")
                .setDescription("Embed color")
        )

        .addStringOption(option =>
            option
                .setName("image")
                .setDescription("Image URL")
        )

        .addStringOption(option =>
            option
                .setName("thumbnail")
                .setDescription("Thumbnail URL")
        )

        .addStringOption(option =>
            option
                .setName("footer")
                .setDescription("Footer text")
        )

        .setDefaultMemberPermissions(
            PermissionFlagsBits.ManageMessages
        ),



    async execute(interaction) {


        const text =
            interaction.options.getString("message");


        const type =
            interaction.options.getString("type");


        const reply =
            interaction.options.getBoolean("reply");



        let data = {

            content: text,

            allowedMentions:{
                parse:[
                    "users",
                    "roles"
                ]
            }

        };



        if(type === "embed"){


            const embed =
                new EmbedBuilder()
                .setDescription(text);



            const title =
                interaction.options.getString("title");


            const color =
                interaction.options.getString("color");


            const image =
                interaction.options.getString("image");


            const thumbnail =
                interaction.options.getString("thumbnail");


            const footer =
                interaction.options.getString("footer");



            if(title)
                embed.setTitle(title);


            if(color)
                embed.setColor(color);


            if(image)
                embed.setImage(image);


            if(thumbnail)
                embed.setThumbnail(thumbnail);


            if(footer)
                embed.setFooter({
                    text: footer
                });



            data = {

                embeds:[
                    embed
                ],

                allowedMentions:{
                    parse:[
                        "users",
                        "roles"
                    ]
                }

            };

        }




        // Reply Menu

        if(reply === true){


            try {


                const messages =
                    await interaction.channel.messages.fetch({
                        limit: 25
                    });



                const choices =
                    messages
                    .filter(msg => !msg.author.bot)
                    .map(msg => ({

                        label:
                        msg.author.username.substring(0,100),

                        description:
                        (
                            msg.content ||
                            "📷 صورة أو Embed"
                        ).substring(0,100),

                        value:
                        msg.id

                    }))
                    .slice(0,25);



                if(choices.length === 0){

                    return interaction.reply({

                        content:
                        "❌ مفيش رسائل للاختيار",

                        ephemeral:true

                    });

                }



                global.sayReply =
                global.sayReply || {};



                global.sayReply[interaction.user.id] =
                data;



                const menu =
                    new StringSelectMenuBuilder()

                    .setCustomId(
                        "say_reply_select"
                    )

                    .setPlaceholder(
                        "اختار الرسالة"
                    )

                    .addOptions(
                        choices
                    );



                const row =
                    new ActionRowBuilder()
                    .addComponents(menu);



                return interaction.reply({

                    content:
                    "اختر الرسالة التي تريد الرد عليها:",

                    components:[
                        row
                    ],

                    ephemeral:true

                });



            } catch(error){

                console.log(error);


                return interaction.reply({

                    content:
                    "❌ حصل خطأ أثناء جلب الرسائل",

                    ephemeral:true

                });

            }

        }




        // Normal Send


        await interaction.channel.send(data);



        await interaction.reply({

            content:
            "✅ تم إرسال الرسالة",

            ephemeral:true

        });


    }

};