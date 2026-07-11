const { giveaways } = require("../utils/giveawayManager");

module.exports = {
  customId: 'join_giveaway',
  async execute(interaction){
    const g = giveaways.get(interaction.message.id);
    if(!g) return interaction.reply({content:'❌ Giveaway not found.',ephemeral:true});
    if(g.ended) return interaction.reply({content:'❌ انتهى الجيف أواي.',ephemeral:true});
    if(g.participants.has(interaction.user.id))
      return interaction.reply({content:'❌ أنت مشترك بالفعل.',ephemeral:true});
    g.participants.add(interaction.user.id);
    return interaction.reply({content:'✅ تم تسجيلك.',ephemeral:true});
  }
};
