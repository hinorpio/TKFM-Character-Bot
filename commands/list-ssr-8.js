const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, SelectMenuBuilder} = require("@discordjs/builders");
const util = require("../util");
const randomReply = require('../replyScript/randomReply.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName("list-ssr-8")
        .setDescription("list-ssr-8"),
    async execute(interaction, client) {
        try {
            if(util.checkRole(interaction, interaction.member._roles)){
                const embed = new EmbedBuilder()
                    .setColor(0xefaadd)
                    .setTitle("**SSR** 角色列表 (2026年新春 ~ 2026年萬聖)")
                    .setDescription("真是的, 你這個笨蛋, 腦子只記色色的事, 就記不著其他東西了嗎? 每次都只會麻煩本喵幫你找\n\n算了, 跟笨蛋說教還不如直接幫你找好了, 聽好了, 要本喵幫忙找人時, 就在下面選擇你要找的人, 例如要找巴爾的話, 就選擇「魔王 巴爾 ★★★」, 本喵就會把她的資料找給你看\n\n本喵這次講的那麼直白, 你這笨蛋可要記好了!")
                    
                const list = new ActionRowBuilder().setComponents(
                    new SelectMenuBuilder()
                        .setCustomId('ssr_8')
                        .setPlaceholder('選擇角色')
                        .setOptions([
                            {
                                "label": `花嫁 靜 ★★★ (限定)`,
                                "value": `b-shizuka`,
                                "description": `B.Shizuka 2026-01-07`,
                                "default": false,
                                "emoji": {
                                    name: "face_shizuka07",
                                    id: "1458458915665871061"
                                }
                            },
                            {
                                "label": `御前神使 兔姬 ★★★ (限定)`,
                                "value": `m-usagihime`,
                                "description": `M.Usagihime 2026-01-07`,
                                "default": false,
                                "emoji": {
                                    name: "face_uh05",
                                    id: "1458458929578119289"
                                }
                            },
                            {
                                "label": `花嫁 艾可 ★★★ (限定)`,
                                "value": `b-aiko`,
                                "description": `B.Aiko 2026-02-04`,
                                "default": false,
                                "emoji": {
                                    name: "face_ik13",
                                    id: "1468549314690416763"
                                }
                            },
                            {
                                "label": `花嫁 神田綾音 ★★★ (限定)`,
                                "value": `b-ayane`,
                                "description": `B.Ayane 2026-02-04`,
                                "default": false,
                                "emoji": {
                                    name: "face_ayane07",
                                    id: "1468549347561181287"
                                }
                            },
                            {
                                "label": `花嫁 蘭兒 ★★★ (限定)`,
                                "value": `b-lana`,
                                "description": `B.Lana 2026-02-04`,
                                "default": false,
                                "emoji": {
                                    name: "face_lana08",
                                    id: "1468549329693446167"
                                }
                            },
                            {
                                "label": `浪行魅狐 小泱 ★★★ (限定)`,
                                "value": `cos-yanko`,
                                "description": `Cos.Yanko 2026-03-11`,
                                "default": false,
                                "emoji": {
                                    name: "face_yanko01",
                                    id: "1481760975949402163"
                                }
                            },
                            {
                                "label": `冷豔鋒刃 毛毛 ★★★ (限定)`,
                                "value": `cos-momo`,
                                "description": `Cos.Momo 2026-03-11`,
                                "default": false,
                                "emoji": {
                                    name: "face_momo02",
                                    id: "1481760960258773032"
                                }
                            },
                            {
                                "label": `神諭宣告 菲歐菈 ★★★ (限定)`,
                                "value": `egypt-fiora`,
                                "description": `Egypt.Fiora 2026-04-08`,
                                "default": false,
                                "emoji": {
                                    name: "face_fiora06",
                                    id: "1491211933012070561"
                                }
                            },
                            {
                                "label": `強欲天使 聖米勒 ★★★ (限定)`,
                                "value": `egypt-milae`,
                                "description": `Egypt.Milae 2026-04-08`,
                                "default": false,
                                "emoji": {
                                    name: "face_hshs04",
                                    id: "1491211952134029422"
                                }
                            },
                            {
                                "label": `魔法少女 達芙妮 ★★★ (限定)`,
                                "value": `m-momDaphne`,
                                "description": `M.MomDaphne 2026-05-06`,
                                "default": false,
                                "emoji": {
                                    name: "face_daphne04",
                                    id: "1502057598629707897"
                                }
                            },
                            {
                                "label": `邪惡之星 娜莉 ★★★ (限定)`,
                                "value": `nali`,
                                "description": `Nali 2026-05-06`,
                                "default": false,
                                "emoji": {
                                    name: "face_nali01",
                                    id: "1502057615545340057"
                                }
                            },
                            {
                                "label": `龍宮之主 乙姬 ★★★ (限定)`,
                                "value": `otohime`,
                                "description": `Otohime 2026-06-03`,
                                "default": false,
                                "emoji": {
                                    name: "face_otohime01",
                                    id: "1511589501301030993"
                                }
                            },
                            {
                                "label": `夏日 布蘭妮 ★★★ (限定)`,
                                "value": `s-britney`,
                                "description": `S.Britney 2026-06-03`,
                                "default": false,
                                "emoji": {
                                    name: "face_britney06",
                                    id: "1511589494397210624"
                                }
                            },
                            {
                                "label": `夏日 星空奈奈美 ★★★ (限定)`,
                                "value": `s-nanami`,
                                "description": `S.Nanami 2026-06-03`,
                                "default": false,
                                "emoji": {
                                    name: "face_nanami04",
                                    id: "1511589498981449749"
                                }
                            },
                            {
                                "label": `魔導巨獸 莉可菈 ★★★ (限定)`,
                                "value": `legora`,
                                "description": `Legora 2026-06-03`,
                                "default": false,
                                "emoji": {
                                    name: "face_legora01",
                                    id: "1511589496519655525"
                                }
                            },
                            {
                                "label": `直播限定 黑白諾艾莉 ★★★ (限定)`,
                                "value": `se-noel`,
                                "description": `SE.Noel 2026-07-08`,
                                "default": false,
                                "emoji": {
                                    name: "face_noel06",
                                    id: "1524433154629435592"
                                }
                            },
                            {
                                "label": `精靈偶像 莉莉艾爾莎 ★★★ (限定)`,
                                "value": `lilyelsa`,
                                "description": `LilyElsa 2026-07-08`,
                                "default": false,
                                "emoji": {
                                    name: "face_lilyelsa01",
                                    id: "1524433123725676767"
                                }
                            },
                            {
                                "label": `月下狂狼 諾蕾蒂 ★★★ (限定)`,
                                "value": `w-noma`,
                                "description": `W.Noma 2026-08-05`,
                                "default": false,
                                "emoji": {
                                    name: "face_noma03",
                                    id: "1534460090172575795"
                                }
                            },
                            {
                                "label": `犬犬冒險者 希耶兒 ★★★ (限定)`,
                                "value": `ciel`,
                                "description": `Ciel 2026-08-05`,
                                "default": false,
                                "emoji": {
                                    name: "face_ciel01",
                                    id: "1534460108594221056"
                                }
                            },
                            {
                                "label": `傳說聖劍 卡利伯 ★★★ (限定)`,
                                "value": `calibur`,
                                "description": `Calibur 2026-09-09`,
                                "default": false,
                                "emoji": {
                                    name: "face_calibur01",
                                    id: "1547379039130624141"
                                }
                            },
                            {
                                "label": `終焉魔劍 薇塔 ★★★ (限定)`,
                                "value": `vita`,
                                "description": `Vita 2026-09-09`,
                                "default": false,
                                "emoji": {
                                    name: "face_vita01",
                                    id: "1547379089386504233"
                                }
                            },
                            {
                                "label": `浮世妖刀 藤花 ★★★ (限定)`,
                                "value": `fujihana`,
                                "description": `Fujihana 2026-09-09`,
                                "default": false,
                                "emoji": {
                                    name: "face_fujihana01",
                                    id: "1547379086924452010"
                                }
                            },
                            {
                                "label": `無邪小惡魔 巴爾 ★★★ (限定)`,
                                "value": `h-baal`,
                                "description": `H.Baal 2026-10-07`,
                                "default": false,
                                "emoji": {
                                    name: "face_baal13",
                                    id: "1557006806541144104"
                                }
                            },
                            {
                                "label": `不政確狼女 萊爾貝妲 ★★★ (限定)`,
                                "value": `h-bedard`,
                                "description": `H.Bedard 2026-10-07`,
                                "default": false,
                                "emoji": {
                                    name: "face_bedard02",
                                    id: "1557006823742242927"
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
