export const DISCORD_LINKS = {
    botInvite:
        import.meta.env.VITE_DISCORD_BOT_INVITE_URL?.trim() ||
        'https://discord.com/oauth2/authorize?client_id=1584936762310918238&permissions=8&integration_type=0&scope=bot',
    supportServer:
        import.meta.env.VITE_DISCORD_SERVER_URL?.trim() ||
        'https://discord.gg/8aVp85cAq',
} as const;