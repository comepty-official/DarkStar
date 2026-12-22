import 'dotenv/config';
import {
    Client,
    EmbedBuilder,
    Events,
    GatewayIntentBits,
    type Message,
} from 'discord.js';

const PREFIX = '!';
const BOT_UNIQUE_ID = 'DS-1584-9182';
const token = process.env.DISCORD_TOKEN?.trim();
const introChannelId = process.env.INTRO_CHANNEL_ID?.trim();

if (!token) {
    console.error(
        'Missing DISCORD_TOKEN in environment. Copy .env.example to .env and set your bot token.'
    );
    process.exit(1);
}

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

function buildWhoEmbed(tag: string) {
    return new EmbedBuilder()
        .setColor(0x8b5cf6)
        .setTitle('Who I Am — DarkStar')
        .setDescription(
            `Yo, I'm **${tag}** — the security and moderation bot for **Darkstar**. I watch server activity, keep raid controls ready, and back up your control center.`
        )
        .addFields(
            { name: 'Unique ID', value: `\`${BOT_UNIQUE_ID}\``, inline: true },
            { name: 'App ID', value: '`1584936762310918238`', inline: true },
            { name: 'Role', value: 'Moderation & Protection', inline: true }
        )
        .setFooter({ text: 'Darkstar · Try !ping, !status, or !who' })
        .setTimestamp();
}

client.once(Events.ClientReady, async (readyClient) => {
    console.log(`DarkStar test bot online as ${readyClient.user.tag}`);

    if (!introChannelId) return;

    const channel = await readyClient.channels.fetch(introChannelId).catch(() => null);
    if (channel?.isTextBased() && 'send' in channel) {
        await channel.send({ embeds: [buildWhoEmbed(readyClient.user.tag)] });
    }
});

client.on(Events.MessageCreate, async (message: Message) => {
    if (message.author.bot || !message.content.startsWith(PREFIX)) {
        return;
    }

    const command = message.content.slice(PREFIX.length).trim().split(/\s+/)[0]?.toLowerCase();

    if (command === 'ping') {
        await message.reply('Pong! DarkStar is online.');
        return;
    }

    if (command === 'who' || command === 'about') {
        const tag = client.user?.tag ?? 'DarkStar#1860';
        await message.reply({ embeds: [buildWhoEmbed(tag)] });
        return;
    }

    if (command === 'status') {
        const embed = new EmbedBuilder()
            .setColor(0x8b5cf6)
            .setTitle('DarkStar — Protection Overview')
            .addFields(
                { name: 'Security modules', value: '07', inline: true },
                { name: 'Configuration', value: 'Live', inline: true },
                { name: 'Moderation controls', value: 'Ready', inline: true },
                { name: 'Raid protection', value: 'Enabled', inline: true },
                { name: 'Verification', value: 'Configured', inline: true }
            )
            .setTimestamp();

        await message.reply({ embeds: [embed] });
    }
});

client.login(token).catch((err: unknown) => {
    console.error('Failed to log in to Discord:', err);
    process.exit(1);
});