const {
    SlashCommandBuilder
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



    async execute(interaction){


        const song =
        interaction.options.getString("song");


        const voice =
        interaction.member.voice.channel;



        if(!voice){

            return interaction.reply({

                content:"❌ ادخل روم صوتي الأول",

                ephemeral:true

            });

        }



        await interaction.deferReply();



        try{


            await interaction.client.player.play(

                voice,

                song,

                {

                    nodeOptions:{

                        metadata: interaction.channel,

                        leaveOnEnd:false,

                        leaveOnEmpty:true,

                        leaveOnEmptyCooldown:30000

                    }

                }

            );



            await interaction.editReply({

                content:
                `🎵 جاري تشغيل: **${song}**`

            });



        }catch(error){


            console.log(error);


            await interaction.editReply({

                content:
                "❌ حصل خطأ أثناء تشغيل الأغنية"

            });

        }


    }

};