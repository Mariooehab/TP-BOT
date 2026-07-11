console.log("Giveaway command loaded");
const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { giveaways } = require("../utils/giveawayManager");
module.exports={
data:new SlashCommandBuilder()
.setName('giveaway')
.setDescription('Create giveaway')
.addStringOption(o=>o.setName('prize').setDescription('Prize').setRequired(true))
.addIntegerOption(o=>o.setName('minutes').setDescription('Minutes').setRequired(true))
.addIntegerOption(o=>o.setName('winners').setDescription('Winners').setRequired(true)),
async execute(interaction){
 const prize=interaction.options.getString('prize');
 const minutes=interaction.options.getInteger('minutes');
 const winners=interaction.options.getInteger('winners');
 const embed=new EmbedBuilder().setTitle('🎉 Giveaway')
 .setDescription(`الجائزة: **${prize}**\nالمدة: ${minutes} دقيقة\nالفائزين: ${winners}`);
 const row=new ActionRowBuilder().addComponents(
 new ButtonBuilder().setCustomId('join_giveaway').setLabel('🎉 مشاركة').setStyle(ButtonStyle.Success)
 );
 const msg=await interaction.reply({embeds:[embed],components:[row],fetchReply:true});
 giveaways.set(msg.id,{participants:new Set(),ended:false});
 setTimeout(async()=>{
   const g=giveaways.get(msg.id);
   if(!g) return;
   g.ended=true;
   const arr=[...g.participants];
   if(arr.length===0){ await interaction.followUp('❌ لا يوجد مشاركون.'); return;}
   const win=[];
   while(win.length<Math.min(winners,arr.length)){
      const i=Math.floor(Math.random()*arr.length);
      const u=arr.splice(i,1)[0];
      win.push(`<@${u}>`);
   }
   await interaction.followUp(`🎉 الفائز: ${win.join(', ')}\nالجائزة: **${prize}**`);
 },minutes*60000);
}
};