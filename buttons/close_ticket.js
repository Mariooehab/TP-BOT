module.exports = {
    customId: "close_ticket",

    async execute(interaction) {

        await interaction.reply({
            content: "🔒 سيتم إغلاق التذكرة خلال 5 ثواني...",
        });

        setTimeout(() => {
            interaction.channel.delete();
        }, 5000);

    }
};