const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, SelectMenuBuilder} = require("@discordjs/builders");
const util = require("../util");
const randomReply = require('../replyScript/randomReply.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName("list-ssr-9")
        .setDescription("list-ssr-9"),
    async execute(interaction, client) {
        try {
            if(util.checkRole(interaction, interaction.member._roles)){
                const embed = new EmbedBuilder()
                    .setColor(0xefaadd)
                    .setTitle("**SSR** 角色列表 (公國 ~ 現在)")
                    .setDescription("真是的, 你這個笨蛋, 腦子只記色色的事, 就記不著其他東西了嗎? 每次都只會麻煩本喵幫你找\n\n算了, 跟笨蛋說教還不如直接幫你找好了, 聽好了, 要本喵幫忙找人時, 就在下面選擇你要找的人, 例如要找巴爾的話, 就選擇「魔王 巴爾 ★★★」, 本喵就會把她的資料找給你看\n\n本喵這次講的那麼直白, 你這笨蛋可要記好了!")

                const list = new ActionRowBuilder().setComponents(
                    new SelectMenuBuilder()
                        .setCustomId('ssr_9')
                        .setPlaceholder('選擇角色')
                        .setOptions([
                            {
                                "label": `槍匠 阿拉米絲 ★★★ (限定)`,
                                "value": `aramis`,
                                "description": `Aramis 2026-11-04`,
                                "default": false,
                                "emoji": {
                                    name: "face_aramis01",
                                    id: "1567622098812403732"
                                }
                            },
                            {
                                "label": `科技委員 赫謝爾 ★★★ (限定)`,
                                "value": `herschel`,
                                "description": `Herschel 2026-11-04`,
                                "default": false,
                                "emoji": {
                                    name: "face_herschel01",
                                    id: "1567622113425232022"
                                }
                            },
                            {
                                "label": `聖誕俏魔王 凱薩 ★★★ (限定)`,
                                "value": `x-caesar`,
                                "description": `X.Caesar 2026-12-02`,
                                "default": false,
                                "emoji": {
                                    name: "face_caesar05",
                                    id: "1577639172624224296"
                                }
                            },
                            {
                                "label": `雪詠冬華 賽露西亞 ★★★ (限定)`,
                                "value": `x-salucia`,
                                "description": `X.Salucia 2026-12-02`,
                                "default": false,
                                "emoji": {
                                    name: "face_salucia10",
                                    id: "1577639167549112391"
                                }
                            },
                            {
                                "label": `聖夜綺想 莎琳娜 ★★★ (限定)`,
                                "value": `xx-salina`,
                                "description": `XX.Salina 2026-12-02`,
                                "default": false,
                                "emoji": {
                                    name: "face_salina02",
                                    id: "1577639165393244220"
                                }
                            },
                            {
                                "label": `性夜銀輝 白 ★★★ (限定)`,
                                "value": `x-shiro`,
                                "description": `X.Shiro 2026-12-02`,
                                "default": false,
                                "emoji": {
                                    name: "face_shiro03",
                                    id: "1577639169910636615"
                                }
                            },
                        ])
                )

                const nanascript = randomReply[Math.floor(Math.random() * randomReply.length)];
                const channel = await client.channels.fetch(interaction.channelId)

                await interaction.deferReply()

                await channel.send({
                    content: `<@!${interaction.user.id}> ${nanascript}`,
                    embeds: [embed],
                    components: [list],
                    ephemeral: false,
                });

                await interaction.deleteReply()
            }
        } catch (error) {
            util.appendToLogFile(error);
            util.showErrorReply(interaction, error)
        }
    }
}
