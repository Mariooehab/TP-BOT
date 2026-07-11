require("dotenv").config();

const fs = require("fs");
const path = require("path");

const {
    Client,
    GatewayIntentBits,
    Collection
} = require("discord.js");

const {
    Player
} = require("discord-player");

const {
    DefaultExtractors
} = require("@discord-player/extractor");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages
    ]
});

// =====================
// Collections
// =====================

client.commands = new Collection();
client.buttons = new Collection();

// =====================
// Discord Player
// =====================

client.player = new Player(client);

(async () => {
    await client.player.extractors.loadMulti(DefaultExtractors);
})();

// =====================
// Commands
// =====================

const commandsPath = path.join(__dirname, "commands");

if (fs.existsSync(commandsPath)) {

    const commandFiles = fs.readdirSync(commandsPath)
        .filter(file => file.endsWith(".js"));

    for (const file of commandFiles) {

        const command = require(path.join(commandsPath, file));

        if (command.data && command.execute) {

            client.commands.set(command.data.name, command);

            console.log(`📌 Loaded Command: ${command.data.name}`);
        }
    }
}

// =====================
// Buttons
// =====================

const buttonsPath = path.join(__dirname, "buttons");

if (fs.existsSync(buttonsPath)) {

    const buttonFiles = fs.readdirSync(buttonsPath)
        .filter(file => file.endsWith(".js"));

    for (const file of buttonFiles) {

        const button = require(path.join(buttonsPath, file));

        if (button.customId && button.execute) {

            client.buttons.set(button.customId, button);

            console.log(`🔘 Loaded Button: ${button.customId}`);
        }
    }
}

// =====================
// Ready
// =====================

client.once("clientReady", () => {

    console.log(`🎵 Music Bot Online: ${client.user.tag}`);

});

// =====================
// Interactions
// =====================

client.on("interactionCreate", async interaction => {

    // ========= Buttons =========

    if (interaction.isButton()) {

        const button = client.buttons.get(interaction.customId);

        if (!button) return;

        try {

            await button.execute(interaction);

        } catch (err) {

            console.error(err);

            if (!interaction.replied && !interaction.deferred) {

                await interaction.reply({
                    content: "❌ حدث خطأ أثناء تنفيذ الزر.",
                    ephemeral: true
                });

            }

        }

        return;
    }

    // ========= Slash Commands =========

    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) return;

    try {

        await command.execute(interaction);

    } catch (err) {

        console.error(err);

        if (interaction.replied || interaction.deferred) {

            await interaction.followUp({
                content: "❌ حدث خطأ أثناء تنفيذ الأمر.",
                ephemeral: true
            });

        } else {

            await interaction.reply({
                content: "❌ حدث خطأ أثناء تنفيذ الأمر.",
                ephemeral: true
            });

        }

    }

});

// =====================
// Player Events
// =====================

client.player.events.on("playerStart", (queue, track) => {

    queue.metadata.send(
        `🎶 بدأ تشغيل **${track.title}**`
    );

});

client.player.events.on("emptyChannel", queue => {

    queue.delete();

});

client.player.events.on("disconnect", queue => {

    queue.delete();

});

client.player.events.on("error", (queue, error) => {

    console.log(error);

});

// =====================

client.login(process.env.MUSIC_TOKEN);