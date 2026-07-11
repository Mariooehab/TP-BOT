const participants = new Set();

client.on("interactionCreate", async interaction => {

    if (!interaction.isButton()) return;

    if (interaction.customId === "join_giveaway") {

        participants.add(interaction.user.id);

        await interaction.reply({
            content: "✅ تم تسجيلك في الجيف أواي.",
            ephemeral: true
        });

    }

});