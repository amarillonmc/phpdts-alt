# BUFFALO 三语术语表 · 首轮审订

先审系统中容易混淆的词，再扩到各模式、卡面、道具和对白。[本地化说明](localization.md)有「解离」的台词对照、梗的平移和文字玩法样例。

每行一个用法。可直接改译文和状态，或按编号反馈，例如「E08 改为 …，其余 E 组通过」。编号仅供评审，增补时在组末续号。简中保留原版用词，繁中和英文可分别调整。下表的「作者」「沿用」只标注英文来源，繁中均可单独校订。

| 标记 | 含义 |
| --- | --- |
| 作者 | 作者已明确的英文名 |
| 沿用 | 已有设定或游戏界面中的英文用法 |
| 待选 | 建议作者先看，影响多处文案或线索 |
| 初稿 | 依当前语境拟译，可直接修改 |
| 定稿 | 两种译文都已确认后标记 |

**优先看**　[E 结局与解禁](#endings) · [A 账号与角色](#account) · [F 战场与视界](#field) · [C 码语行人](#code)

**其余分组**　[W 世界与人名](#world) · [B 战斗与熟练度](#battle) · [I 道具与操作](#items)

<a id="world"></a>

## W　世界与人名

既有人名沿用角色在现代英语中的名字。游戏内可核对 [BUILD 标题](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/build.htm#L6)、[FCG 标题](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/fcg.htm#L6)及[结局演出](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/ending_routes_story.htm#L13-L28)。

| 编号 | 简体中文 | 繁體中文 | English | 标记 | 语境与取舍 |
| --- | --- | --- | --- | --- | --- |
| W01 | 红暮 | 紅暮 | Crimson | 作者 | 人名。直接称呼也用 Crimson |
| W02 | 蓝凝 | 藍凝 | Azure | 沿用 | 与 Crimson 并称时保留两个原名 |
| W03 | 红杀 | 紅殺 | Crimson Swear | 沿用 | 组织名，和红暮本人区分 |
| W04 | 红杀八大教头 | 紅殺八大教頭 | The Eight Instructors of Crimson Swear | 初稿 | 单人称号用 Instructor |
| W05 | 湾城 | 灣城 | Bay City | 沿用 | BUILD 与结局共用地名 |
| W06 | 种火 | 種火 | Fireseed | 沿用 | 复数 Fireseeds，FCG 全称 Fireseed Collection Game |
| W07 | 虚拟幻境 | 虛擬幻境 | the simulation | 待选 | 对白里可自然地说 inside the simulation。若定为专名再统一大写 |
| W08 | 湾城投影 | 灣城投影 | Bay City Projection | 初稿 | 区分战场中的投影与 BUILD 的城市 |
| W09 | 代码洪流 | 代碼洪流 | Code Torrent | 初稿 | 常规地图地点 |
| W10 | 代码源流 | 代碼源流 | Code Source | 初稿 | RAID 专属地点，与洪流保持可辨区别 |

<a id="endings"></a>

## E　结局与解禁

对照[胜利类型](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/resources_1.php#L45-L46)、[四条路线](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L184-L203)、[临时解禁](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L213)、[结局道具](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.ending.php#L24-L69)和[成就名](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/achievement_1.php#L123-L125)。英文路线名用于记录和攻略，演出标题可另取。

| 编号 | 简体中文 | 繁體中文 | English | 标记 | 语境与取舍 |
| --- | --- | --- | --- | --- | --- |
| E01 | 最后幸存 | 最後倖存 | Last Survivor | 初稿 | 胜利类型 |
| E02 | 锁定解除 | 鎖定解除 | Lock Release | 待选 | END #3。玩家口中的结局「解禁」归到此条 |
| E03 | 精神锁定解除！ | 精神鎖定解除！ | Mental lock released! | 初稿 | 终局宣告，带挑战者编号和名字时也用完整句 |
| E04 | 伪·解禁 | 偽·解禁 | Standard Lock Release | 待选 | 正规的常规胜利，Standard 避免让人以为没通关 |
| E05 | 真·解禁 | 真·解禁 | True Lock Release | 初稿 | 与 E04 成对 |
| E06 | 冰炎合璧 | 冰炎合璧 | Ice and Fire as One | 初稿 | 真·解禁的演出与成就标题 |
| E07 | 解除禁区 | 解除禁區 | Lift Zone Restrictions | 待选 | 移动 PC 等临时开放地图的操作。也俗称「解禁」 |
| E08 | 幻境解离 | 幻境解離 | Decoupling | 待选 | END #7 的结局类别，含历史版本。语境不足时可试用 Simulation Decoupling |
| E09 | 伪·解离 | 偽·解離 | Decoupling (Sandbox) | 待选 | 沙盘演习，仍是完整胜利。用于已公开分支的场合 |
| E10 | 真·解离 | 真·解離 | True Decoupling | 待选 | 与 E09 成对。不要暗示玩家失去对现实的感知 |
| E11 | 沙盘一梦 | 沙盤一夢 | A Sandbox Dream | 初稿 | 伪·解离的演出与成就标题 |
| E12 | 真实解离 | 真實解離 | Reality Reclaimed | 待选 | 真·解离的演出与成就标题，呼应把「真实」夺回 |
| E13 | 游戏解除钥匙 | 遊戲解除鑰匙 | Lock Release Key | 初稿 | 两条路线同名，保留玩家当时能看到的区别 |
| E14 | 湾城通票 | 灣城通票 | Bay City Pass | 初稿 | 入城道具 |
| E15 | 解离凭证·幻境 | 解離憑證·幻境 | Decoupling Token (Simulation) | 初稿 | 用于对应分支，与入城通票区分 |
| E16 | 解离凭证·真实 | 解離憑證·真實 | Decoupling Token (Reality) | 初稿 | 与 E15 成对 |
| E17 | 七日送行 | 七日送行 | Seven Days of Farewells | 初稿 | 整组送行委托，与普通 QUEST 分开 |
| E18 | 温柔完成 | 溫柔完成 | Gentle Resolution | 初稿 | 委托的完成方式。统计可写 Gentle Resolutions |
| E19 | 撤离 | 撤離 | Extract | 初稿 | RAID 中带战利品离开。名词 Extraction，避开 E08 |
| E20 | 脱出 | 脫出 | Escape | 初稿 | 个人脱出或模式特定出口。战斗中逃跑另用 Flee |

<a id="account"></a>

## A　账号与角色

对照[账号数值](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/user_profile.htm#L17)、[旧界面用词](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/templates.lang.php#L54-L63)、[货币及入场](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L139-L161)、[轮椅辅助](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L1527)和[赐福队列](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/account_rewards.func.php#L302-L330)。

| 编号 | 简体中文 | 繁體中文 | English | 标记 | 语境与取舍 |
| --- | --- | --- | --- | --- | --- |
| A01 | 头衔 | 頭銜 | Title | 待选 | 账号持有，可佩戴入场，可能带技能或装备 |
| A02 | 称号 | 稱號 | Class | 待选 | 本局战斗流派。避免与 A01 都译成 Title |
| A03 | 内定称号 | 內定稱號 | Starting Class | 初稿 | 入场时选择，可选 None |
| A04 | 社团 | 社團 | Club | 待选 | 剧情和入社台词保留 Club。系统说明点明入社会获得对应 Class |
| A05 | 称号卡 | 稱號卡 | Class Card | 初稿 | 局内转入相应称号的卡 |
| A06 | 种族 | 種族 | Race | 初稿 | 入场选择，含人类与 AI |
| A07 | 天赋点 | 天賦點 | Talent Point | 初稿 | 账号养成。复数 Talent Points |
| A08 | 技能点 | 技能點 | Skill Point | 初稿 | 局内使用，和天赋点分开 |
| A09 | 积分／战斗力 | 積分／戰鬥力 | Battle Points | 待选 | 同一账号积分的两种旧称。局内「战力估算」另用 Estimated Power |
| A10 | 切糕 | 切糕 | Qiegao | 待选 | 账户货币，首次提示 Qiegao carries over between matches. 数量后不变形 |
| A11 | 金钱 | 金錢 | Cash | 初稿 | 局内使用，商店和战利品共用 |
| A12 | 入场赐福 | 入場賜福 | Entry Blessing | 初稿 | 说明中写明哪些对局会消耗一份 |
| A13 | 成就展柜 | 成就展櫃 | Trophy Showcase | 初稿 | 可陈列和查看收藏品 |
| A14 | 每日挑战盘 | 每日挑戰盤 | Daily Challenge Board | 初稿 | 九格与连线奖励 |
| A15 | 轮椅 | 輪椅 | Training Wheels | 待选 | 头衔的梗。功能入口用 Assists，剧情中的相关比喻随之调整 |
| A16 | 复盘 | 復盤 | Action Review | 初稿 | 无收益惩罚的辅助技能，区别于录像回放 Replay |
| A17 | 导航 | 導航 | Crafting Guide | 初稿 | 辅助寻找公开配方材料，区别于地图寻路 |
| A18 | 分体 | 分體 | Secondary Body | 初稿 | AI 的可控机体。切回主机用 Return to Main Body |

<a id="field"></a>

## F　战场与视界

对照[比赛阶段](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/resources_1.php#L37-L46)、[禁区与连斗](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L209-L217)、[视野栏](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L242-L243)和[视界](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L630-L652)。

| 编号 | 简体中文 | 繁體中文 | English | 标记 | 语境与取舍 |
| --- | --- | --- | --- | --- | --- |
| F01 | 大房间 | 大房間 | Main Room | 初稿 | 站点主战场，另开房间仍可能使用常规规则 |
| F02 | 规则集 | 規則集 | Ruleset | 初稿 | 当前房间采用的玩法与资源组合 |
| F03 | 异色房间 | 異色房間 | Special Modes | 待选 | 选房分类，创建按钮用 Create Special Room |
| F04 | 时光重现 | 時光重現 | Classic Modes | 待选 | 旧版玩法。界面偏好中的经典界面用 Classic Layout |
| F05 | 激活 | 參戰 | Enter Match | 待选 | 本局入场。激活码另用 Redemption Code |
| F06 | 开放激活 | 開放入場 | Entry Open | 初稿 | 当前可参战 |
| F07 | 停止激活 | 停止入場 | Entry Closed | 初稿 | 禁止新人入场，本局继续 |
| F08 | 禁区 | 禁區 | Forbidden Zone | 初稿 | 地图状态，和 F09 的预警分开 |
| F09 | 禁区预警 | 禁區預警 | Zone Warning | 初稿 | 预告下一轮禁区，地点尚未封闭 |
| F10 | 加禁 | 新增禁區 | Zone Closure | 待选 | 按轮次显示 First Closure、Second Closure 等 |
| F11 | 连斗 | 連鬥 | Free-for-All | 待选 | 阶段名，队伍解散、尸体清除。与攻击的连击分开 |
| F12 | 死斗 | 死鬥 | Deathmatch | 初稿 | 另一种比赛状态，NPC 退场 |
| F13 | 视界 | 視界 | Horizon | 待选 | 决定遭遇范围的观测层。按钮用 Switch Horizon |
| F14 | 标准视界 | 標準視界 | Standard Horizon | 初稿 | 普通观测层 |
| F15 | 灵子视界 | 靈子視界 | Spirit Horizon | 待选 | 种火等所在的观测层，需与灵系武器区分 |
| F16 | 模式ＥＸ | 模式ＥＸ | EX Mode | 初稿 | 特殊强制视界 |
| F17 | 视野栏 | 視野欄 | In Sight | 待选 | 当前地点已发现的物品、尸体等。离开后清空 |
| F18 | 时空锚定 | 時空錨定 | Spacetime Anchor | 初稿 | 倒计时可用 Anchor Time Left，指个人剩余时限 |

<a id="battle"></a>

## B　战斗与熟练度

对照[战斗属性和姿态](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L293-L306)、[应战策略](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L369-L370)、[六系和弓](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L446-L508)及[玩家面板](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/templates.lang.php#L112-L151)。

| 编号 | 简体中文 | 繁體中文 | English | 标记 | 语境与取舍 |
| --- | --- | --- | --- | --- | --- |
| B01 | 生命 | 生命 | Health | 初稿 | 保留 HP，上限用 Max HP |
| B02 | 体力 | 體力 | Stamina | 初稿 | 保留 SP，上限用 Max SP |
| B03 | 怒气 | 怒氣 | Rage | 初稿 | 发动重击或战技的资源 |
| B04 | 歌魂 | 歌魂 | Song Energy | 待选 | 歌唱资源，保留面板缩写 SS 的方案可选 Song Spirit |
| B05 | 报应点数 | 報應點數 | Retribution Points | 待选 | 保留 RP，避免误认成排名分 |
| B06 | 基础姿态 | 基礎姿態 | Stance | 初稿 | 主动行动使用 |
| B07 | 应战策略 | 應戰策略 | Defensive Tactics | 初稿 | 应对被袭、陷阱等情境 |
| B08 | 熟练度 | 熟練度 | Weapon Proficiency | 初稿 | 面板可用 Proficiency |
| B09 | 殴系 | 毆系 | Blunt | 初稿 | 包括徒手和钝器 |
| B10 | 斩系 | 斬系 | Blades | 初稿 | 锐器类 |
| B11 | 射系 | 射系 | Firearms | 待选 | 含重型枪械。物品归属按原版分类 |
| B12 | 投系 | 投系 | Throwing & Bows | 待选 | 弓使用投系熟练度，英文直接标出 |
| B13 | 爆系 | 爆系 | Explosives | 初稿 | 爆炸物武器系别 |
| B14 | 灵系 | 靈系 | Spirit Weapons | 初稿 | 与 F15 的观测层分开 |
| B15 | 反击 | 反擊 | Counterattack | 初稿 | 受袭后还击 |
| B16 | 反噬 | 反噬 | Backlash | 初稿 | 高伤害导致自身受损，与对手的反伤分开 |
| B17 | 反伤 | 反傷 | Damage Reflection | 初稿 | 对手效果反弹伤害 |
| B18 | 逃跑 | 逃跑 | Flee | 初稿 | 脱离本次遭遇，仍在局内 |

<a id="items"></a>

## I　道具与操作

对照[指令说明](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/help.htm#L254-L275)、[发现物品](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/itemfind.htm#L1-L18)、[合成](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmix.func.php#L338-L376)及[发现尸体](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/api.php#L859-L871)。

| 编号 | 简体中文 | 繁體中文 | English | 标记 | 语境与取舍 |
| --- | --- | --- | --- | --- | --- |
| I01 | 移动 | 移動 | Move | 初稿 | 选择地点前往 |
| I02 | 探索 | 探索 | Search | 待选 | 在原地搜索，可在教程中写 Search this area |
| I03 | 拾取 | 拾取 | Pick Up | 初稿 | 发现物品时的 Z 键 |
| I04 | 使用 | 使用 | Use | 初稿 | 发现物品时的 A 键，可直接使用 |
| I05 | 提炼 | 提煉 | Refine | 初稿 | 元素大师的 C 键，区别于字段提取 |
| I06 | 丢弃 | 丟棄 | Drop | 初稿 | 发现物品时的 X 键。灵魂绑定物品会消失 |
| I07 | 包裹 | 物品欄 | Inventory | 待选 | 常规携带槽，与额外的随身背包分开 |
| I08 | 随身背包 | 隨身背包 | Backpack | 初稿 | 装备提供的额外收纳 |
| I09 | 安全箱 | 保管箱 | Locker | 待选 | 可寄存，死亡后所有权有可能被夺走 |
| I10 | 合成 | 合成 | Craft | 初稿 | 按钮用动词，分类用 Crafting |
| I11 | 配方 | 配方 | Recipe | 初稿 | 公开配方 Public Recipe，隐藏内容受原有规则限制 |
| I12 | 耐久 | 耐久 | Durability | 初稿 | 同一旧字段用于堆叠或次数时按实际用途显示 Quantity 或 Uses |
| I13 | 附加属性 | 附加屬性 | Traits | 初稿 | 物品附带特性，和基础效果分开 |
| I14 | 灵魂绑定 | 靈魂綁定 | Soulbound | 初稿 | 物品特性。丢弃前保留原有风险提示 |
| I15 | 发现尸体 | 發現屍體 | Body Found | 初稿 | 遭遇状态，搜刮用 Loot |
| I16 | 睡眠 | 睡眠 | Sleep | 初稿 | 恢复体力 |
| I17 | 治疗 | 治療 | Heal | 初稿 | 恢复生命，包扎伤口另用 Bandage |
| I18 | 静养 | 靜養 | Recuperate | 初稿 | 持续恢复多种资源，也可能解除异常 |

<a id="code"></a>

## C　码语行人

对照[技能说明](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/clubskills_1.php#L2353-L2403)、[字段选择](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revclubskills_extra.func.php#L436-L460)、[提取和插入](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/club21.func.php#L317-L347)与[两件火焰装备](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/mixitem_1.php#L18-L71)。[三语操作样例](localization.md#fragments)说明线索该如何对应。

| 编号 | 简体中文 | 繁體中文 | English | 标记 | 语境与取舍 |
| --- | --- | --- | --- | --- | --- |
| C01 | 码语行人 | 碼語行人 | Codewalker | 待选 | 称号名，与代码片段的意象呼应 |
| C02 | 字段 | 關鍵詞 | Keyword | 待选 | 名称中可以被发现的词。英文帮助避免数据库术语 Field |
| C03 | 代码片段 | 程式碼片段 | Code Fragment | 初稿 | 可持有、消耗或插入的物品，和 C02 分开 |
| C04 | 涌血 | 湧血 | Blood Rush | 待选 | 揭示一个当前目标字段 |
| C05 | 斥血 | 斥血 | Blood Rejection | 待选 | 被动负担，与涌血的进度联动 |
| C06 | 驱血 | 驅血 | Bloodcraft | 待选 | 主动制造指定属性的代码片段 |
| C07 | 提取字段 | 提取關鍵詞 | Extract Keyword | 初稿 | 从装备名取字段，不同于制造指定属性的片段 |
| C08 | 插入代码片段 | 插入程式碼片段 | Insert Code Fragment | 初稿 | 操作目标为装备等符合条件的对象 |
| C09 | 火焰 | 火焰 | Flame | 初稿 | 线索用词，保持与 C10、C11 的可见对应 |
| C10 | ☆火焰瓶☆ | ☆火焰瓶☆ | ☆Flame Bottle☆ | 待选 | 保留 Flame 线索。若改为 Molotov Cocktail，需同步提供等价线索 |
| C11 | ★简易火焰放射器★ | ★簡易火焰放射器★ | ★Improvised Flamethrower★ | 初稿 | Flame 在复合词中仍可辨认 |
| C12 | 电磁脉冲IED | 電磁脈衝IED | Electromagnetic Pulse IED | 待选 | 涉及字段时展开缩写，窄屏可提供完整名称 |
| C13 | 电磁 | 電磁 | Electromagnetic | 初稿 | 对应 C12 的第一段 |
| C14 | 脉冲 | 脈衝 | Pulse | 初稿 | 对应 C12 的第二段 |
