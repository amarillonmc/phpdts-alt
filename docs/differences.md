# 与 BUFFALO 的差异和复查方法

对照版本为 [phpdts f9b507c](buffalo.md)。本页记录改动及依据。原仓后来的修订不自动并入。

## 保留的规则

- **皇家蔷薇。** 第一次合成时随机抽取 1 个位置，此后的提示都对应同一份材料。抽取表有 15 个位置、14 种物品，红宝石方块占 2 个位置。材料齐全时，快捷合成列表照常列出猩红蔷薇。存档和录像保留抽到的物品编号，提示在显示时按当前译名重新遮字。

- **礼盒和奖池。** 同一物品多次出现的行各占一个抽取位置。4 套配置的 45 个池共 180 档、1,668 个位置，保留原有顺序。[对照测试](../tests/reference/gifts.mjs)同时检查抽中物品、返款、退回和随机序列。原始配置中引号内的换行作为行分隔符处理，导入时不能先统一替换掉换行符。

- **钻探结算。** 免费次数仅用于浅层单次。浅层多次按原价计费。深层五连按九折、十连按八折计算，十连在前九次都没有 SR 或 SSR 时补保底。首次获得 SSR 或培育出至少三代的种火，会另外结算成就 663。初始配置下，首次深层十连可能净扣 240 或 190 切糕。后者包含一次性奖励 50。
- **遗传。** 玩家界面选择的锁定部位取自亲代 A，首项免费，第二项按配置收费。育种消耗双亲。工坊持有的只是试穿副本，分享码包含外观部件，不包含遗传天赋。
- **成就 205。** 旧规则集的文案有“超过”和“至少”两种写法。[战斗记录](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.func.php#L2588)与[成就结算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/achievement.func.php#L1720)都用 `>= 1000000`。账号相册按 BUFFALO 显示。一次承受 999,999 点伤害没有奖励，恰好 1,000,000 点可获 1,919 切糕和头衔。刷新最高值不再发奖。
- **成就 69 与 208。** 69 沿用 IP 不同的判定，后两阶段须击破抽到 SSR 的玩家。末阶段还要求进场时间不早于对方，同一秒计入。208 只统计成套装备且所需件数大于一的套装，同套只计一次，按 1、3、5 套提升阶段。详见[账号进度和重启测试](../tests/integration/achievements.mjs)。
- **相册。** 卡面由成就编号和阶段选择 `resources/ui/album.json` 中的短说明，卡背保留独立风味文案。原来的截句逻辑依赖中文句号，在英语里会误切版本号或遗漏复合条件。
- **历史特例。** 歌唱中相同片段的等价关系、改名后仍可使用的原物能力、材料的额外资格、星号等级和分类，都要随对象身份或实例记录。不能从英文拼写推断。相关验收见[多语言约定](localization.md)。

## 明确错误

- **隐藏配方。** [原版反查](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemplace.func.php#L23-L37)说明不显示隐藏配方，实际仅用材料查询时排除了隐藏项。用成品名反查可能直接看到房间抽出的答案。现在两个方向都只显示公开配方。物品链接使用稳定编号，玩家投稿以审核编号查找，撤回后旧链接失效。见[实局测试](../tests/integration/rose.mjs)和[后台测试](../tests/integration/office.mjs)。

- **状态伤害提示。** [原函数](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.calc.php#L317-L324)按倍率乘算后，只判断是否大于 1，等于 1 时也提示伤害降低。现有烧伤状态再次受到普通火焰伤害，或麻痹时再次受到电击，基础倍率均为 1。三语战报改为提示伤害不变。伤害计算、状态、后续防御与随机数照旧。[对照测试](../tests/reference/combat.mjs)检查数值、战报和后续骰子。

| 场景和复现 | 原版依据 | 本仓行为和检查 |
| --- | --- | --- |
| 闪回手记的反弹和锁血 | [反弹条件](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.func.php#L2590-L2609)是单次最终伤害达到 1,000 时掷骰。20 时不反弹，1 时倍率 777.77。原手记“跨过”可能误导玩家。 | 三语说明写明阈值及反弹不一定发生。SAYA 的防御豁免要求高于 10,000，生命高于 200 时不能被一击打到 200 以下。保留种火技能豁免。[手记和战斗边界测试](../tests/integration/flash.mjs) |
| 莱卡的进击，破灭之诗 | [原规则](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L464-L480)把齿轮标题放在追加章节第一页，却检查末页是否含有该标题。反复装配对白会再追加三页。 | 在同一份对白上记住追加的起点，重新读取时更新同三页。开新对白时清除该记录。四条路线和单人、队伍都覆盖。[剧情与祝福测试](../tests/integration/laika.mjs) |
| 乱击、瞄准、根性、指像与来潮 | [技能表](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/clubskills_1.php)与[伤害结算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.func.php#L1132-L1140)对照。乱击长说明把怒气当成伤害百分比，瞄准漏掉百分号，根性升级显示底力，指像把名单写成未填的百分比。来潮省略了防守方豁免条件。 | 沿用结算。乱击长短说明都读伤害比例 25%、33%、50%，消耗依旧为 30、40、45 怒气。修正单位、反馈和说明，指像不会透露名单。[技能测试](../tests/integration/skills.mjs)逐级运行四套规则里的长短说明。 |
| 手册列出的模式、合成和录像 | [合成判定](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmix.func.php#L13-L55)和[同调条件](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmix.func.php#L204)已有实际约束。手册里部分数字和说明仍指较早版本。 | 按现有规则写明无有效配方时不扣材料，同调恰需一个调整素材。FCG 显示 5 卷 34 名对手，其中 28 名有困难模式。更新四种外观、录像分享和独立部署说明，保留原版三张示意图并补充三语图注。 |
| 多人短时间内向静流询问道具位置 | [聊天读取](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/aievent.func.php#L88-L105)按消息编号倒序查询，循环结束时却记住最旧的一条。下次行动可能重复回答已经处理的提问 | 记下本批最大编号，仍沿用公聊限制、读取上限、物品优先级及同地点去重。[三人对局测试](../tests/integration/locations.mjs)覆盖三种语言、11 个物品、同一物品多次提问、地图上没有该物品，以及静流出场前和死亡后。 |
| 湾城浅层钻探，查看五连、十连价格后实际支付 | [按钮的计算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/build/build.js#L423-L431)把深层折扣也用于浅层。[结算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/build/account.php#L724-L738)仅对深层打折 | 修正显示。初始价浅层五连 1,000、十连 2,000 算力，深层五连 135、十连 240 切糕。[浏览器检查](../tests/browser/build.mjs)逐语核对四个价签、免费单抽与深层实付。 |
| 提交合成配方后，显示扣款与余额不符 | [vn_postitem.php](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/vn_postitem.php#L144-L169)读余额用登录账号，写入时另用 `$cid`。单独请求时两者可能不一致 | 在服务端取登录账号的 UID，同时提交配方和账务。[集成检查](../tests/integration/office.mjs)让测试账号重复同一次投稿，核对 900 变 700、只有一份待审记录，以及通过审核后可以实际合成。 |

## 头衔和入场物品

[早期提示](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/titles_1.php#L149-L300)沿用过一些已更名或改过门槛的成就。例如，原文将「树形图」和 TERRA 写成「篝火的引导」第一、二阶段。[发奖代码](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/achievement.func.php#L204-L225)分别在合成 5 次、30 次时授予，对应第二、三阶段。「KEY男」实际要求在开局 300 秒内合成指定物品。

- 移植时将可以确定的 96 条提示指向实际授奖的成就及阶段，其中 BUFFALO 有 36 条，LAIKAADVENT、RAIDCAGEDBIRD、YELLOWKNIFE 各 20 条。各语言共享成就名称引用。隐藏成就、留白谜面和纪念奖励分别保留。见[提示对应关系](../tests/goals.test.ts)和[逐次入账](../tests/integration/achievements.mjs)。
- 头衔 90 和 91 直接从三种歌词卡片的道具编号中随机抽取。抽取数量及不重复规则保持不变。[合成检查](../tests/integration/entry-titles.mjs)让三名玩家分别带着奖励入场，补齐材料、切换语言后通过同一个实战指令合成「破灭之诗」。

## 历届胜者和局末新闻

原版胜者表只保存大类编号。新服保留编号和筛选方式，并在胜者快照里记下触发的具体分支。第三结局可显示伪·解禁或真·解禁，第七结局可显示伪·解离或真·解离。其他路线仍显示原大类。只保存分支代号，玩家切换语言后能按当前译名查看。快照排除了个人和队伍口令、IP 和技能内部状态。

新闻存档保留当时的数字、姓名、技能、道具和位置。各语言可以重排句子，譬如中文从阵亡者讲起，英文先写攻击者。玩家的遗言按原文显示。

## 用途相同的替换

- **蔷薇提示。** 简中、繁中仅显示“红”或“紅”，其余字用“＊”遮住。部分材料的英文名不含 Red，例如 Pink Daisy。英文保留第一个字母和单词间的空格，其他字符各显示一个“＊”。这是英文版的谜面设计，可以在 [clues.mjs](../packages/engine/clues.mjs) 中调整。修改对应的提示词条时请一并核对[改名测试](../tests/catalog.test.ts)。

- 账号与角色从空库开始。由新服务处理登录、会话和账号权限，旧服用户 ID 不移入。原先按昵称发放的特殊开局资格由运营者在 `resources/starting-grants.json` 映射新服 UID。默认无人获授。
- 湾城没有外置头像服务时，原版自带确定性的 SVG 渲染器。新服沿用该算法与 SF1 编码，并在 `/studio/` 提供本地试衣与分享入口。不会将玩家的外观码发送至其他服务器。对照 [图像测试](../tests/reference/build.mjs) 和 [工坊测试](../tests/browser/studio.mjs)。
- 录像按玩家可见结果记录，独立于玩家设备。旧客户端内存里的录制状态和旧格式录像不迁入。参见[录像实现](../apps/server/replay.ts)。
- 外观可选通用、经典、Nouveau 和移动版。LULUXIA 不在本次要求内。

## 如何解读原版回归结果

[测试转换](../tools/port/regressions.mjs)和[执行器](../tools/port/check-regressions.mjs)以基线测试源文件为输入。测试环境提供临时表、虚拟文件、子请求与原框架全局量。报告中的 `ran` 表示入口执行完毕。67 个入口含 66 个行为测试和一个界面样例，另外 4 个辅助文件不独立计数。这不是 67 场从浏览器玩到结局的比赛。真实服务、浏览器、图像及分发包有各自独立的测试。

1. [商店测试第 289 行](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/tests/fcg_database_test.php#L285-L289)将 24 号商品的旧名喂给迁移逻辑，期待“阿卡夏的共犯”。[旧版升级语句](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/fcg/social.php#L14)和[初始商店](../resources/rules/BUFFALO/base/fcg_shop.json)都给出「共犯」。执行器核对实际商品名、初始条目和头衔 9105 的绑定。设 `DTS_OLD_EXPECTATIONS=1` 后运行 `node tools/port/check-regressions.mjs fcg_database` 可重现旧断言。新服不自动覆盖管理员改过的名称。
2. `title_mix_test.php` 和 `ending_routes_timeout_test.php` 单独运行时缺少 `vanity_skills.func.php`。执行器显式加载这一依赖。测试里的玩法断言保留。
3. [莱卡测试第 811 行](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/tests/laika_ruleset_test.php#L809-L811)检查按需加载的结局分镜，原断言搜索写死的英文标题。现在检查第 7 结局胜方标题是否引用 E08，另有[三语测试](../tests/integration/ending-stories.mjs)验证四个旧版本及莱卡房间在改名后仍使用该词条。
4. 旧奖励界面样例需要 `admin_activation`、`admin_reward_fields` 和 `admin_urlist` 三份原模板。它们仅在测试时编译到临时目录。新服的资源编辑、激活码和发奖功能由管理服务与网页组件处理。
5. 辅助数据库按当前表名前缀和字段识别查询。模拟账号、命令子进程和内存数据库仅用于测试，不随两个部署包发布。
