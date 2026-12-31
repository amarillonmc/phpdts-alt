# 本地化与文字玩法

[三语术语表](glossary.md)按语境记录候选译名。本页区分作者已确定的方向与尚可修改的英译示例。示例用来试读，不新增剧情、情报或玩法。

## 已定的语言原则

- 玩家能用简体中文（`zh-Hans`）、繁體中文（`zh-Hant`）或英语（`en`）独立游玩。英文用户无需会读、输入或检索中文，也无需查中文攻略。三种语言可同局，切换语言不改变玩法、线索和奖励。
- 虚构世界里人物说现代英语。中文叙述中已经有原名的人物和组织先核对现有定名。红暮直接使用 **Crimson**。角色语气按场景重写，不为中文称谓强加音译。
- 简繁分别维护。简繁自动转换可用于起稿，专名、双关、字形线索和游戏习惯用语单独校订。玩家昵称、留言、聊天和投稿署名保留原文。系统提供的提示不能依赖另一位玩家翻译。
- 笑点允许跨文化平移。保留说话者的口吻、嘲讽对象、提示强度和原有效果。涉及剧情伏笔、猜词或数字条件的部分，先确认线索还能被推出来。
- 服务端依据稳定标识、状态和明确规则结算。界面文本、译名、玩家显示名和中文原名都不能充当玩法开关。需要猜词或输入名称的指令在输入环节解析，再交给规则处理。

## E08 为什么暂拟 Decoupling

「解离」的要点在于**暂时把无关的部分分开，让需要的部分能单独起作用**。同一个概念，在结局分类、当事人的感受和事后叙述里用不同句法。建议先看以下三处读起来是否像同一个世界。

| 场景 | 简体中文 | 繁體中文 | English |
| --- | --- | --- | --- |
| 日常挑战，列出两个结局类别 | 达成锁定解除或幻境解离。 | 達成鎖定解除或幻境解離。 | Complete either the Lock Release or the Decoupling ending. |
| 战斗中的专注感，试读句 | 先把别的都放到一边。眼下只剩这场战斗。 | 先把其他事都擱在一旁。眼下只剩這場戰鬥。 | For now, tune everything else out. Just you and the fight. |
| 真线成就说明节选 | 将真实从幻境深处剥离。 | 將真實從幻境深處剝離。 | Draw what’s real out of the depths of the simulation. |

[日常挑战](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/daily_bingo.php#L8)、[成就 633](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/achievement_1.php#L125)和[真线演出](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/ending_routes_story.htm#L198-L207)提供了不同的语境。结局记录用 **Decoupling** 归类，伪线和真线的演出标题分别试用 **A Sandbox Dream** 和 **Reality Reclaimed**。标题里不提前揭露尚未公开的分支信息。

| 候选 | 适合的语境 | 代价 |
| --- | --- | --- |
| Decoupling | 系统记录、过程名。读作解除关联，允许之后重新连接 | 技术感偏强，日常台词里较生硬 |
| Isolation / isolate | 角色主动把某个目标单独分离出来 | 单独当结局名容易读成孤立或隔离 |
| Dissociation | 可留作检索 PHP 实现时的旧代码词 | 容易带出心理学联想，暂不采用为玩家侧通用译名 |

同样需要分开的还有「解禁」。[精神锁定解除](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/ending_routes_story.htm#L57-L66)结束一局，系统播报可写 *Mental lock released!*。[移动 PC 解禁](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L213)暂时开放地点，说明可写 *All zones are open until the next closure.* 两种语境分别引用 E02 和 E07。

## A15 让梗在后文也能接得上

[头衔与辅助技能](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L1527)里的「轮椅」取其“用辅助上手”的玩家用法。英语头衔试用 **Training Wheels**，普通功能菜单写 **Assists**。下面用[结局分流警报](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.ending.php#L26-L33)试读回扣这个梗的效果。

| 语言 | 试读 |
| --- | --- |
| 简体中文 | 「扶手还没松，就急着摸世界的底牌？先走这边吧。」你将转入【伪·解禁】路线。 |
| 繁體中文 | 「扶手都還沒放開，就急著探這世界的底牌？先走這邊吧。」你將轉入【偽·解禁】路線。 |
| English | “Still on training wheels and you want to see what the world’s hiding? This way for now.” Your route has changed to Standard Lock Release. |

[解离分流警报](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/dissociation.func.php#L55-L60)可沿用笑点，最后一句必须显示相应的解离分支。技能说明则要直接写清收益折算、分流条件及免费「复盘」的例外。笑点不能替代后果提示。

再看[随机命运文案 231 与 233](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/fortune.func.php#L822-L828)。231 的「小帅」是短视频解说腔，英文可以换成 *Here’s our hero, picking up a suspicious box at Tokiwadai Middle School. I’m sure this ends well.* 233 的笑声要保留数字与 AcFun 来历，不能全改成 *LOL*，否则会丢掉编号的呼应。原有 RP 变化仍由规则结算。

<a id="fragments"></a>

## C02 把猜词的乐趣保留下来

[涌血](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revclubskills_extra.func.php#L436-L460)扣减生命和体力上限，只揭示一个目标字段。以本次抽到「火焰」为例，两件[原版装备](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/mixitem_1.php#L18-L71)都允许玩家从名称推断线索。

| 时机 | 简体中文 | 繁體中文 | English |
| --- | --- | --- | --- |
| 技能提示 | 发现了字段「火焰」。 | 發現了關鍵詞「火焰」。 | You discovered the keyword “Flame”. |
| 玩家自己见到物品甲 | ☆火焰瓶☆ | ☆火焰瓶☆ | ☆Flame Bottle☆ |
| 玩家自己见到物品乙 | ★简易火焰放射器★ | ★簡易火焰放射器★ | ★Improvised Flamethrower★ |
| 成功提取后 | 你成功找到了字段「火焰」！ | 你成功找到了關鍵詞「火焰」！ | You found the keyword “Flame”! |

表中两件装备仅供审校对照。游戏中不因抽到字段而列出命中清单、未见物品或本局有效字段。若改译为 *Molotov Cocktail*，需给它安排同等可推理的本地化词面，例如在名称旁保留 *Flame Bottle*，并在三语中检查是否意外增加了提示。

**建议的实现与对照测试**

1. 资源中记录物品的候选字段 ID、顺序、重叠位置和原版长度代价。动态生成、合成及改名的物品也保留形成这些信息的来源。即使脱离任何语言包，仍能得到同一结果。
2. 按[本局字段池和扫描顺序](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/club21.func.php#L360-L470)匹配，保留重复项。区分「物品包含当前线索」与「本次实际抽出的片段」，避免重叠词改变任务判定。
3. 按[插入逻辑](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/club21.func.php#L317-L347)先算倍率，再按原版容量截断、去重。英文译名的字母数、繁体字形和表情符号的编码长度都不应影响强化值。
4. 固定[字段表](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/club21cfg.php#L75-L100)包含「电磁」「脉冲」，对[电磁脉冲IED](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/mapitem_1.php#L25)做对照。三语都应提取两个对应字段，倍率为 1.01 × 1.01 = 1.0201。此例是直接提取测试，与涌血当前可提示的等级分开。

## 其他容易因翻译而改变的操作

| 原版场景 | 移植约定与验收 |
| --- | --- |
| [合成](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmix.func.php#L154-L172)与[名称特判](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmix.func.php#L329-L348) | 材料资格、所需份数、强化、星级、真伪由结构化属性表达。钉棍棒可当棍棒用，两份相同材料仍需两份。 |
| [辅助导航](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/wheelchair_route.func.php#L7-L45) | 先按模式和公开条件筛选，再用当前语言的完整名称或部分名称搜索。英文字母不区分大小写。选择后保存配方 ID，切换语言不丢目标。输入完整的隐藏产物名也不能泄露配方。 |
| [普通改名与超臆想时空](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item2.func.php#L697-L915) | 普通改名保留原有提取限制。特殊改名仍让玩家自由输入、猜词。三语有效输入在该指令内解析为对应效果，保留原物身份、玩家原文及仿制标记，展柜不能把仿品当原件。隐藏答案不进入公开搜索或前端词库。 |
| [歌唱排序](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/song.inc.php#L341-L376) | 用片段实例校验提交集合，用等价关系判定可互换的位置。切换语言不重置顺序，不因两条译文碰巧相同而放宽答案。 |
| [遭遇界面](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/api.php#L859-L871) | 用遭遇状态和服务端给出的操作列表控制尸体、队友等选项。改标题不增减操作。 |
| [波及第三人的私人战报](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.func.php#L2732-L2737) | 保存接收者当时可见的事件和参数快照。按阅读者语言组织完整句子，保留当时身份、数值和可见范围。 |

## 交付前检查

- 在不看中文、不切语言的情况下，分别用繁中和英文从入场走到结局，覆盖搜索、线索、自由输入、首次失败提示和重试。
- 用三种语言同时进入一局，核对玩家本人、对手和第三人的信息范围。中途切语言后，背包、选择、当前线索、历史消息和胜负保持一致。
- 检查缺失译文、占位符、数值、单位、英文单复数、窄屏换行和触控。地图文字、带字图片、图鉴、帮助和教程也需能独立读懂。
- 术语定稿后，用所在场景复读关联按钮、提示、物品、任务、新闻和台词。发现同词异义时拆行，沿用原编号追踪之前的意见。
