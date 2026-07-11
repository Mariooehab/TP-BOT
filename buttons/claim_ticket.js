module.exports = {

    customId: "claim_ticket",

    async execute(interaction) {

        await interaction.reply({
            content: `👮 تم عمل Claim بواسطة ${interaction.user}`,
        });

    }
};