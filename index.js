require("dotenv").config();

const fs = require("fs");
const path = require("path");

const {
    Client,
    Collection,
    GatewayIntentBits,
    ActivityType
} = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.commands = new Collection();
client.buttons = new Collection();
client.selectMenus = new Collection();

// =======================
// Load Select Menus
// =======================

const selectMenusPath = path.join(__dirname, "selectMenus");

if (fs.existsSync(selectMenusPath)) {

    const files = fs.readdirSync(selectMenusPath)
        .filter(f => f.endsWith(".js"));

    for (const file of files) {

        const menu = require(path.join(selectMenusPath, file));

        if (menu.customId && menu.execute) {

            client.selectMenus.set(menu.customId, menu);

            console.log(`📋 Loaded select menu: ${menu.customId}`);

        }

    }

}

// =======================
// Load Commands
// =======================

const commandsPath = path.join(__dirname, "commands");

if (fs.existsSync(commandsPath)) {

    const folders = fs.readdirSync(commandsPath);

    for (const folder of folders) {

        const folderPath = path.join(commandsPath, folder);

        if (!fs.statSync(folderPath).isDirectory())
            continue;

        const files = fs.readdirSync(folderPath)
            .filter(f => f.endsWith(".js"));

        for (const file of files) {

            const command = require(path.join(folderPath, file));

            if (command.data && command.execute) {

                client.commands.set(command.data.name, command);

                console.log(`📌 Loaded command: ${command.data.name}`);

            }

        }

    }

}

// =======================
// Load Buttons
// =======================

const buttonsPath = path.join(__dirname, "buttons");

if (fs.existsSync(buttonsPath)) {

    const files = fs.readdirSync(buttonsPath)
        .filter(f => f.endsWith(".js"));

    for (const file of files) {

        const button = require(path.join(buttonsPath, file));

        if (button.customId && button.execute) {

            client.buttons.set(button.customId, button);

            console.log(`🔘 Loaded button: ${button.customId}`);

        }

    }

}

// =======================
// Ready
// =======================

client.once("clientReady", async () => {

    console.log(`✅ Logged in as ${client.user.tag}`);

    await client.user.setPresence({
        status: "dnd",
        activities: [
            {
                name: "TB BOT",
                type: ActivityType.Playing
            }
        ]
    });

    console.log("🔴 Status: Do Not Disturb");

});

// =======================
// Interactions
// =======================

client.on("interactionCreate", async interaction => {

    // Select Menu

    if (interaction.isStringSelectMenu()) {

        const menu = client.selectMenus.get(interaction.customId);

        if (!menu) return;

        try {

            await menu.execute(interaction);

        } catch (error) {

            console.error(error);

            if (!interaction.replied && !interaction.deferred) {

                await interaction.reply({
                    content: "❌ حصل خطأ في القائمة",
                    ephemeral: true
                });

            }

        }

        return;

    }

    // Buttons

    if (interaction.isButton()) {

        const button = client.buttons.get(interaction.customId);

        if (!button) return;

        try {

            await button.execute(interaction);

        } catch (error) {

            console.error(error);

        }

        return;

    }

    // Slash Commands

    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) return;

    try {

        await command.execute(interaction);

    } catch (error) {

        console.error(error);

        try {

            if (interaction.replied || interaction.deferred) {

                await interaction.followUp({
                    content: "❌ حصل خطأ أثناء تنفيذ الأمر.",
                    ephemeral: true
                });

            } else {

                await interaction.reply({
                    content: "❌ حصل خطأ أثناء تنفيذ الأمر.",
                    ephemeral: true
                });

            }

        } catch {}

    }

});

client.login(process.env.TOKEN);