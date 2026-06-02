// status can be "online", "idle", "dnd", or "invisible" or "offline"
export default [
    {
        channelId: "1511469980456321129",
        serverId: "1017794289310375998",
        token: process.env.token1,
        selfDeaf: false,
        autoReconnect: {
            enabled: true,
            delay: 5, // ثواني
            maxRetries: 5,
        },
        presence: {
            status: "idle",
        },
        selfMute: true,
    },
];