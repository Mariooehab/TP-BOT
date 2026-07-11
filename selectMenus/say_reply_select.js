const { } = require("discord.js");


module.exports = {

    customId: "say_reply_select",


    async execute(interaction) {


        try {


            await interaction.deferUpdate();



            const data =
                global.sayReply?.[interaction.user.id];



            if(!data){

                return interaction.followUp({

                    content:
                    "❌ انتهت صلاحية الريـبلاي",

                    ephemeral:true

                });

            }



            const messageId =
                interaction.values[0];



            const message =
                await interaction.channel.messages.fetch(messageId);



            await message.reply(data);



            delete global.sayReply[interaction.user.id];



            await interaction.editReply({

                content:
                "✅ تم عمل Reply بنجاح",

                components:[]

            });



        } catch(error){


            console.log("REPLY ERROR:");
            console.log(error);



            if(!interaction.replied && !interaction.deferred){

                await interaction.reply({

                    content:
                    "❌ حصل خطأ",

                    ephemeral:true

                });

            }

        }


    }

};