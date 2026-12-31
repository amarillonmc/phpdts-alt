# 与 BUFFALO 的差异和复查方法

对照版本为 [phpdts f9b507c](buffalo.md)。本页记录改动及依据。原仓后来的修订不自动并入。

## 保留的规则

- **强制损耗。** [液压重拳等技能](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/ending_combat.func.php#L673-L678)能让武器直接损失效果值。防具耐久显示为 ∞ 时，若被 [armor_hurt](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmain.func.php#L2031-L2058) 扣除正数耐久，仍会在抵挡这次损耗后损坏。保留这个差异和防具部位的抽取顺序。见[攻防对照](../tests/reference/pressure.mjs)。

- **数值写回。** 在命令结束前就有规则会回读刚落库的结果。按 BUFFALO 数据表的符号位、整数范围和小数位数处理运算后的数值，保留负 RP，金钱下限仍是零。以空 `sql_mode` 的 MariaDB 实测为据。[数值对照](../tests/numbers.test.mjs)

- **灵俑。** 原版[代伤](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.func.php#L2396-L2417)要求至少 10 生命，一次由一名灵俑挡下最多自身生命的一半，四舍五入且不超过本次伤害。[突袭](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revcombat_extra.func.php#L484-L502)只要求存活，骰点低于 50 即可协战。保留这些门槛，额外核对双方没有隔着地区组或湾城视界。
- **佣兵计薪。** [原版工资](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revclubskills_extra.func.php>)按每名佣兵独立检查。检查时先临时加 1，达到默认门槛 25 才扣一份工资并清零。未发薪时这 1 点不会存回去。[出击](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revbattle.func.php#L169-L187>)在检查前加 10，调动在检查后加 2。反复搜索、走路或协战通常不会积累工资。经常调度佣兵的玩家可以据此安排出手顺序，默认保留。想改成按行动累计时，可在[竞技场设置](content.md#佣兵的工资)中切换，余数保留给下一次。

- **组队体力。** 原版要求当前体力[高于扣费金额](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/team.func.php#L11-L19)。在默认设置下，正好 200 体力不能建队，正好 100 不能加入。新服同步修正操作提示，保留成功后的扣费数额。
- **下注系数。** [原版公式](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/alive.php#L205-L258)在追加下注时按本金加权。即时报价保留五位小数，每笔下注写入原表时只保留四位小数。新服按同样精度落库并参与后续计算。[对照样本](../tests/reference/pools.mjs)中第一个账号应得 601 切糕。若把未取整的数值留到分奖环节，会误付 602。
- **终局奖池。** 普通房间在[计算奖金之前](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/system.func.php#L738-L762)进入休场。[保存休场状态](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/global.func.php#L421-L424)会清零参赛人数，随后战斗力系数的公式用 1 作分母。新服保留这一数值行为，胜者档案另存真实参赛人数。[实局用例](../tests/integration/wagers.mjs)中四名参赛者的战斗力均为 4,000，无人达到每分钟 60 次操作，首禁前结算。原奖池 948 × 1.25 × 1 × 1.2，最终得到 1,422。观众的投注计入本金，观众本人的战斗力不计入。
- **赞助总价。** [商品扣款](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/alive.php#L156-L182)先算原价与数量的乘积，再按兑换率四舍五入。仍按取整前的总价检查余额。原价 13、兑换率 2 的矿泉水，单份 7 切糕，两份合计 13 切糕。[下单与收货测试](../tests/integration/courier.mjs)

- **星辰之代价的抵税物。** [初始副武器](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/valid.php#L133>)是耐久无限的「拳头」。[候选筛选](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L1962-L1986>)优先从背包、副武器和饰品中抽取有效且未受保护的物品。「拳头」也符合条件，选中时可以交出它来保留重要物品。沿用此规则，抵税后清空副武器槽。[实测](../tests/integration/star-price.mjs)

- **击杀后支付与搜索。** 莱卡在计价时用强制对话打断拾取。原版[按普通指令处理对话](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/command.php#L300-L318>)，离开普通遗体界面。这会给同场玩家抢先拿取物品的机会。新服保留这一时机，支付后提示玩家回到原地重新搜索。特殊的 `pacorpse` 状态仍按原规则处理。
- **跨过多个星辰门槛。** [原版判定](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L1810-L1848>)以最高一档描述进度，拒付时退到本次跨过的最低一档。生命上限从 440 升至 5,333 会跨过 800、2,000、5,000，拒付退至 800。现在拒付按钮显示实际回退到的数值。

- **2011 房的连斗。** [旧配置](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/ACDTS_2011/cache/gamecfg_1.php)没有设置反挂机时限。原版进入连斗就会按 0 分钟执行[清退判断](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/system.func.php#L1050-L1079)。在 PHP 7.4 测试服，停在安全区、6 秒前刚操作的玩家也于第四轮禁区被判为挂机死亡，整局无人幸存。保留这个能改变胜负的时间窗口。若改用 2009 的 20 分钟，同一局会改判该玩家获胜。
- **五套怀旧房。** 以 [BUFFALO 主入场页](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/valid.php#L228-L343)实际执行的顺序为准。先应用房间配置，再结算头衔。原版从大厅创建 ACBRA 2009，选默认头衔入场，落库是 500 生命、800 体力、20 金钱和耐久 5 的二次元漫展背包。规则子目录中单独的入场程序不代表大厅的入口。2011 和两种 298 没有设置基础移动体力消耗。新服保留实际扣费结果，消耗值为空时直接显示移动和搜索结果。

- **《サイハテ》的遗物。** [原版循环](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/song.inc.php#L806-L872)排除 88 和 92 型单位，汇总同地区其余遗体的金钱。按查询返回的顺序，选出第一具有合格物品的遗体，只在这一具的装备和背包中比较效力。原查询没有指定排序。不同数据库中同一批角色的自然顺序可能不同。新服不迁入旧局存档。

- **秘钥材料出示的份数。** [原版元素分解](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/elementmix.calc.php#L49-L138)把随机配方线索写入笔记，但在副本上累计元素。调用方没有取回这个副本。拆解「海洋」「大地」「星空」等歌词卡片可以复原本局「破灭之诗」的投料顺序，线索上的份数不会直接入袋。现阶段仍需另备材料，普通道具和尸体的常规收益照旧。如果让线索也直接发放元素，同一批卡片就可以同时满足解谜和全部成本，交由作者决定。[测试](../tests/integration/elements.mjs)逐步检查三条线索、库存和成品。
- **控制台信道。** [原版控制台](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/console.func.php)只有成功检索与天气切换会扣除信道。增设禁区需要可用信道，成功后会提示占用一条，但实际不扣。解除禁区和生命探测在零信道时也能用。移植版保留这些判定。

- **送行中的加拿大鹅和猎人团。** [追加单位](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/system.func.php#L850-L938)先把[基础上限 5,000](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/addnpc_quest_1.php#L132-L133)复制为当前生命，再应用[送行模板](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/quest_sendo.func.php#L88-L95)给的上限 3,000。因此清除首轮两名团员、只留首领时，30 秒后鹅群各剩 4,850 生命。首领和团员的上限分别为 10,000 和 4,500，生成时的当前生命也都是 5,000。[正常开局的送行测试](../tests/integration/sendo-run.mjs)保留这个先后顺序，确保没有无意改变护送难度。

- **种火递送。** [指令入口](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/command.php#L315)会先检查待拾取栏。手上有物品时，种火继续保管找到的物品。后面的[掉落分支](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/command.php#L617)在这条路径上不会触发。腾出手后可以继续领取，数量和附加数据不变。

- **皇家蔷薇。** 第一次合成时随机抽取 1 个位置，此后的提示都对应同一份材料。抽取表有 15 个位置、14 种物品，红宝石方块占 2 个位置。材料齐全时，快捷合成列表照常列出猩红蔷薇。存档和录像保留抽到的物品编号，提示在显示时按当前译名重新遮字。

- **礼盒和奖池。** 同一物品多次出现的行各占一个抽取位置。4 套配置的 45 个池共 180 档、1,668 个位置，保留原有顺序。[对照测试](../tests/reference/gifts.mjs)同时检查抽中物品、返款、退回和随机序列。原始配置中引号内的换行作为行分隔符处理，导入时不能先统一替换掉换行符。

- **钻探结算。** 免费次数仅用于浅层单次。浅层多次按原价计费。深层五连按九折、十连按八折计算，十连在前九次都没有 SR 或 SSR 时补保底。首次获得 SSR 或培育出至少三代的种火，会另外结算成就 663。初始配置下，首次深层十连可能净扣 240 或 190 切糕。后者包含一次性奖励 50。
- **遗传。** 玩家界面选择的锁定部位取自亲代 A，首项免费，第二项按配置收费。育种消耗双亲。工坊持有的只是试穿副本，分享码包含外观部件，不包含遗传天赋。
- **成就 205。** 旧规则集的文案有“超过”和“至少”两种写法。[战斗记录](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.func.php#L2588)与[成就结算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/achievement.func.php#L1720)都用 `>= 1000000`。账号相册按 BUFFALO 显示。一次承受 999,999 点伤害没有奖励，恰好 1,000,000 点可获 1,919 切糕和头衔。刷新最高值不再发奖。
- **成就 69 与 208。** 69 沿用 IP 不同的判定，后两阶段须击破抽到 SSR 的玩家。末阶段还要求进场时间不早于对方，同一秒计入。208 只统计成套装备且所需件数大于一的套装，同套只计一次，按 1、3、5 套提升阶段。详见[账号进度和重启测试](../tests/integration/achievements.mjs)。
- **相册。** 卡面由成就编号和阶段选择 `resources/ui/album.json` 中的短说明，卡背保留独立风味文案。原来的截句逻辑依赖中文句号，在英语里会误切版本号或遗漏复合条件。
- **历史特例。** 歌唱中相同片段的等价关系、改名后仍可使用的原物能力、材料的额外资格、星号等级和分类，都要随对象身份或实例记录。不能从英文拼写推断。相关验收见[多语言约定](localization.md)。

- **自爆遗物。** [玩笑按钮](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.nachster_booster.php#L443-L514>)自爆后曾直接清空数据库里的物品数量和金钱，但[指令结尾](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/command.php#L1197>)又把角色资料完整写回。隔离 PHP 服以 777 金钱、按钮和八面体实测，死亡状态 50，金钱和两件道具仍在。新服保留这一最终状态与散落效果。若要让遗物彻底消失，需同步清空角色实例，这将改变其他玩家可拾取的物资。
- **可能重复的六连抽。** [原版骰子](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.dice.php#L178-L279)从投掷开始时的库存中抽六次，同一条记录可能被抽到多次，地图只扣一次。D20 只抽同区，D40 和满足条件的 D1000 可抽全图。可抽物品不超过六件时按骰子种类换为六枚小骰子。改为无放回抽取会改变清场后集中稀有物品的收益，现保留原判定。
- **梦境。** [原版睡眠](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/state.func.php#L1314-L1373)基础提示数最多 15。成功召唤 93 类 NPC 时，敌方线索的配额减少 1，物品线索却按原总数补齐。因此长时间睡眠可以读到 16 条。新服保留这一次额外提示与实际召唤。当某类候选不够本次抽取时，和原版一样不会改抽有放回的重复结果。
- **延咒。** [原版判定](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmain.func.php#L1869-L1894)最多尝试 12 次。抽到背包时，实际查看的格子由尝试序号决定。例如首次掷出 6，检查的是第 1 格。掷出 7 至 12 则按骰面检查对应装备。换成均匀选格会改变不同摆放顺序的风险，沿用原规则。
- **追击。** [先攻公式](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revbattle.calc.php#L91-L104)计算的距离加成没有计入先攻率。BUFFALO 的自然追击和连斗基础概率均为零。新服保留这套计算，特殊战斗强制追击仍按各自规则处理。
- **弓的自动搭箭。** [原版自动搭箭](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revbattle.func.php#L296-L372)在技能循环内执行，技能列表为空时需要手动搭箭。[装填函数](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item2.func.php#L966-L984)没有读到本应使用的投系熟练度。普通装填上限 1 支，有连射属性时上限 2 支。按注释补齐熟练度会使后者每 200 点加 1 支、最多 6 支，会影响高熟练度角色的单轮伤害与弹药消耗。新服保留实测上限。

## 明确错误

- **早期房的无名 NPC。** 2009 的 [NPC 子模板](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/ACBRA_2009/cache/npc_1.php#L244-L290)跳过下标 1。按原版的 `编号 % 子模板数` 选取，2、3、4、5、8 类分别有 4、50、3、2、2 名角色保留基础属性和空名。保留装备、掉落、数量及存档，只为战斗卡、日志和对应录像补“无名 NPC”。雾天隐藏仍优先。移动触发[静流出场](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/aievent.func.php#L29-L45)但缺少追加模板时，和原版一样取消生成，避免早期房凭空多出一名 15 类角色。见[整局检查](../tests/integration/history-run.mjs)和[数组合并测试](../tests/collections.test.mjs)。
- **早期版本的致伤提示。** ACBRA 2009、ACDTS 2011、298SP4 及其全随机版提供旧式 `infatt`，没有[新版致伤函数](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.func.php#L1523-L1543)读取的 `infatt_rev`。原 PHP 7.4 在这条路径仍会取随机数，缺失部位不会增加具体伤势，只出现缺词的提示。移植保留取值与伤害过程，略过没有伤处的空提示，避免翻译时报错。[八套配置对照](../tests/reference/wounds.mjs)

- **源流折跃信标。** 笼中鸟的商店为这件物品配置了无限耐久。[原版购买函数](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmain.func.php#L1439-L1461)直接把耐久与数量相乘。PHP 7 将 `∞` 按零计算，扣完款却得不到有效物品。新服保留无限耐久和商店来源，同一笔交易限购一件。超量请求在扣款前拒绝。有限次数物品仍按原版计算。见[笼中鸟实战](../tests/integration/raid-run.mjs)。

- **种火治疗数据。** [原版](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.other.php#L75-L105)先恢复体力再检查生命。临时生命已达到上限但体力不足时，原提示只说没有恢复生命。新服保留原数值，补上实际恢复的体力。其他数据道具仍按原版比较累计值，有限纯度的熟练度、生命上限和防御增益在本次累计正好碰到上限时已停止发放。
- **苦雨发动者的先制率。** [原版先制](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revbattle.calc.php#L177-L243)为雨势单独计算两次摇点，但没有引入当前时间。正常开局时两次上限都固定在 1。新服改用战场时钟，按同一雨势计算行动回复、先制和复活。第 420 秒两次摇点最多合计加 14 个百分点，第 421 秒最多加 6 个百分点。上限、其他加成和状态修正顺序保留。[对照测试](../tests/reference/skies.mjs)让未经修改的 PHP 分别以正常时间和当前时刻为零点执行同一组动作。两者在 90 组样本里先制率不同，新服与按实际经过秒数计算的一组相符。
- **光玉雨。** [苦雨技能说明](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/clubskills_1.php#L2159-L2166)和行动提示都说恢复生命与体力。[原版代码](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/search.func.php#L778-L795)把两笔都加到了生命。新服将第二笔写入体力，保留突破上限、四次摇点、雨势和到期判定。按原公式第 420 秒的骰面上限为 7，第 421 秒为 3。[双人用例](../tests/integration/orbs.mjs)中四次依次摇到 7、7、5、4 时，行动消耗另计，恢复 49 生命、20 体力。

- **置入物品与抡起尸体。** [原版置入](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revclubskills_extra.func.php#L846-L865)直接取最后一条搜寻记忆。现在按开菜单时的尸体和物品确认，检查同场、距离或远程资格，以及当前的技能费用。取消、目标消失或物品被替换都不消耗物品和怒气。抡起尸体也在执行时复核怒气。
- **空的陷阱梦境。** [原版雷区线索](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/state.func.php#L1320-L1329)在场上没有威力达到 600 的陷阱时仍可能抽中，导致“你梦见自己在被炸上了天”。新服保留这一格和它的洗牌顺序，渲染时略过空句，没有补抽。
- **黑箱拆解。** [原版搜索](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/search.func.php#L1276-L1296)在发现物品时记录地面来源。[丢弃时](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmain.func.php#L716-L721)这一记录没有清除。复测时玩家放弃了地上的水，随后购买 300 金钱的便当，被错误补贴 25 金钱并消耗一次次数。新服将来源限于本次发现，丢弃不结算。正式拾取或直接收进空格只结算一次。另将“战场清点”提示中的体力恢复值限制在实际增加的数值内。
- **遗体收纳账本与种火归属。** [原版遗体菜单](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/corpse.htm#L7-L30>)按角色附加数据判断种火能否招募、账本能否领取。[重新载入](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/game.php>)时读出的是原始字符串，刷新后会漏掉领取按钮。新服让网页和客户端共用[已解码的角色状态](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/battle.func.php#L99-L110>)。连斗时只剩账本的遗体仍可搜索和领取。见[四人清场测试](../tests/integration/raid-corpses.mjs)。
- **安全箱权限和分解新闻。** [原版菜单](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/battle.func.php#L87-L88)使用的可转移类型表可能只加载在其他函数中。新服按同一套有效类型显示和执行。网页与客户端共用可见选项，包含副武器。分解成功时按[实际操作](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/elementmix.func.php#L294)发布对应新闻，避免页面状态已切换而漏报。见[战利品测试](../tests/integration/loot.mjs)。
- **枪手技能二选一。** [原判定](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revclubskills_extra.func.php#L580-L597)用当前能否发动技能防止重复选择，等级不够或换下武器时仍可能接受另一次选择。新服按技能页的选项和已选状态判定。沿用 15 级、适用武器、弹药、怒气等实战条件，低等级仍可选定路线。
- **地图事件致命结算。** 原[事件函数](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/event.func.php#L641)先判死亡，[探索入口](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/search.func.php#L926)再调整伤害。剩 37 点生命且有五层背德时，25 点伤害变成 50，旧顺序会留下生命为零但死亡未结算的角色。新服在普通事件调整完伤害后判死一次，免死回调可以正常触发。坠机与丝带等直接指定死因的事件沿用各自保护，处理完即停止探索，不再触发第二次遭遇。
- **FLASH 遭遇同伴。** [公共搜索](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/search.func.php#L1008-L1015>)先把数据库原始行交给[遇敌筛选](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/FLASH/include/flash.combat.php#L47-L54>)，之后才读取完整角色。原始行里角色身份仍是 JSON 字符串，乔乔会被误认成敌人。新服按同一套规则读取两种格式。乔乔和友军不参与随机遭遇，初战敌人只在初战期出现，门后的首领只在开门后且存活时可遇。[搜索测试](../tests/integration/flash-recovery.mjs)
- **FLASH 只遗失技能时的找回任务。** [原版回溯](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/FLASH/include/flash.state.php#L157-L225)会保存技能和技能参数，但只用装备、道具和属性损失判断是否生成找回任务。若仅丢失已学技能，搬运工没有任务可交。新服也检查丢失的有效技能与下降的数值参数。领取仍按[原版恢复规则](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/FLASH/include/flash.actions.php#L518-L542)取技能参数较大值。技能已原级保留且没有其他损失时不产生任务。按钮爆炸报告按状态 30 和物品特征触发，译名不参与判断。

- **关门时登记候梯。** [原版排队](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/elevator.func.php#L107-L133)在关门的 5 秒中会把同层呼叫归入已经结束的停靠。若没有其他路线，清空旧停靠后乘客会永远处于受保护的等待中。此时保留一次同层开门，不改变车内选层优先级。无尽技能的选择还要求明确提交选项编号，漏填不会花掉一次馈赠。

- **特殊掉落名称。** [电梯楼层战利品](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/ELEVATOR/include/ruleset.func.php#L276)单独分配物品编号。“「Query failed」日志”按 `i03294` 的 `dbError` 特征整件出售得 120 现金，改译名不影响售价。原测试设备“RP回复设备”也保留为 `i03295`，未加入普通掉落或商店。
- **追猎和整备。** [击杀广播](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/state.func.php#L272)的姓名带身份前缀，[原辅助](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/wheelchair_action.func.php#L22)却去掉了新闻里的头衔再直接按姓名配对，真实击杀往往无法匹配。新服将本次公开广播的编号写入对应新闻，仍须在同一房间、同一秒、两分钟内的最近 100 条相关记录中同时找到二者。未配对时不提供位置。同名同秒的不同击杀各有自己的地点。
- **队伍和转让。** 队伍口令、搜寻识别及赠送的队名均按完整文本判等。数字开头的字符串不会因被视为数字而混同。交付时复核同一队、同一地区与地图组，只允许选择六个物品栏的有效格。网页和外部接口同样使用遭遇时可见的队友资料。
- **合成多解。** [原版结果选择](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmix.func.php#L27-L46>)再次查询材料后直接套用序号。材料被替换或菜单发生改变时，旧按钮可能消耗新材料。现在确认前复核角色、对局、材料属性和候选顺序。有多个结果时网页与[外部客户端](field-client.md)从同一份候选列表选择。自动寻物仍使用本次行动内核算的配方。
- **人生重来炮。** [原版](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.nachster_booster.php#L374-L408>)最大生命不超过 200 时，失败分支已经耗尽道具并将当前生命设为 1，之后仍重掷属性、扣除两项上限并传送。隔离 PHP 服最大生命 200 时会留下当前生命与上限都为 0、死亡状态仍为 0 的角色。新服在该失败分支结束，保留 1 点生命、上限和地点，不消耗成功分支的随机数。最大生命 201 则照常发射。[对照测试](../tests/reference/novelties.mjs)同时检查两种结果。
- **补给品和奖品附加参数。** 六类恢复品耗尽时连同本格的附加参数一起清除。无附加参数的奖品不沿用旧参数。妙妙箱的产物、力量和六张替换牌都从空参数开始。八面体变成糖果仍是同一件物品，转动和丢弃会保留它原有的参数。[调试箱](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.giftbox.php#L215-L221)仅拆开前五个分隔符，保留 JSON 对象内的逗号。此箱只在测试准备中放入，未增加任何投放。
- **米娜的扫描。** [原版](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr_extra.func.php#L183-L216)手持复现、武器归档和整包夺取都忽略物品的附加参数。新服连同参数复制武器或转移实际物品，并清空被夺格的原参数。归档仍从前五格抽取，整包夺取包含第六格，空位不覆盖米娜手中的物品。仍使用原版的骰点范围和各分支边界。
- **骰子换物。** [原版写入物品栏](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.dice.php#L198-L209)时只替换名称、类型、效耐和属性，原格子的附加参数会串给新物品。现在随物品一同写入本次抽中的参数，凭空生成的物品也不会沿用原参数。见[数据库测试](../tests/integration/dice.mjs)。
- **手动装箭。** [原版使用箭矢的入口](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.ammo.php#L98-L121)把未赋值的局部变量传给装填函数。现在直接更新持弓者，更换时把旧箭还给该角色。刚拾到的第 0 格物品要先收进包裹，避免换箭时覆盖。详见[原版对照](../tests/reference/arrows.mjs)。

- **丢弃最后一个背包。** [原版判定](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmain.func.php#L648-L666)把正在丢弃的背包也计作备用，导致袋内物品仍留在角色身上。现在先检查能否丢弃，若装备和其他五格均无可用背包，袋内物品随背包落在原地。保留物品各自的属性和参数。卸下背包不清空内容。查看容量时，分子表示已用格数。详见[存取与掉落测试](../tests/integration/backpack.mjs)。
- **代码片段。** [合并属性](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/club21.func.php#L353)改为按完整字符去重，两个表情符号可以同时保留。提交时重新核对格号、提取字段和材料类别，防止因已过期的选择献祭普通物品。保留合并顺序与加成叠乘。

- **笔记重复结算。** [原版命中查询](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item2.func.php#L473-L511)只按姓名与玩家类型取人，对已阵亡者也会执行击杀流程。新服按存活状态筛选。新写入的尝试仍然消耗一页，提示与相貌不符时相同，保留原死因、死亡时间、战果及新闻。同一请求因断网重发时直接返回已提交的结果。伪造版仍反噬使用者。详见[多账号测试](../tests/integration/rivals.mjs)。

- **状态栏数字。** [旧指令面板](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/command.htm#L63-L78)把报应点数、三项梦之数值及两个骰子数量都标记为存活人数。现在只有全局人数栏接收人数更新，其他数字随各自面板刷新。

- **「问心」的朱鹮专属台词。** [台词表](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/vanity_skills.func.php#L288-L317)只用 HOROU、ORIHIME 和 SAYA 作键，[出场配置](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/addnpc_1.php#L683-L750)带有型号，原本无法匹配。新服将三组台词绑定到出场角色编号。专属台词仍按原来的 65% 概率抽取，同名玩家不会触发这些台词。见[角色台词测试](../tests/integration/references.mjs)。

- **探雷器的最后一次使用。** [原版](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.trap.php#L86-L110)先清空背包格，再用指向该格的变量显示探雷器名称。新服保留消耗前的名称，排雷成功与落空都能看清使用的道具。筛选门槛、随机顺序和扣次数的时机不变。

- **不可跳过的选择。** [原命令入口](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/command.php#L149-L157)允许结束对话的命令直接通过。遇到带选项且不可跳过的剧情时，普通关闭指令现在会重显原选项。没有可选分支的对话仍可正常结束。例见[投影平台测试](../tests/integration/platforms.mjs)。
- **名人堂位置。** 电梯房的位置编号从 10000 起。原版胜者表的地区列过窄，归档会失去位置。新库扩大了这列的取值范围，保留实际位置编号。

- **佣兵协战。** [原版抽签](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revcombat_extra.func.php#L461-L482)只打乱了在场标记，丢失了对应的合同号。比如只雇了两个人，调走第一人后仍可能选中他，结果执行突袭时又因异地而取消。解雇第一人后第二人也可能无法再支援。新服按同样顺序和次数打乱合同号，沿用同一颗百分骰，按每人自己的协战率判定，并核实当前房间、地区组、地点、湾城视界和存活情况。[反击结算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revcombat.func.php#L369-L385)原来只读取先手一方的标记。现在玩家成功反击也可取得自己已摇中的协战，对手已有的独立支援仍保留。
- **出击费。** 原版[菜单](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revbattle.func.php#L327-L346)按十倍工资检查余额，[指令](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revbattle.func.php#L169-L189)却不复查。新服在实际出击前复核人选和余额。工资为 50 时，499 不能指派，500 可以。恰逢发薪仍按原版先结工资再扣出击费，余额下限为零。被动协战只检查工资，不扣出击费。
- **佣兵到场与离场。** [雇用处](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revclubskills_extra.func.php#L334>)传入的地点在第七个参数。[创建角色](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/system.func.php#L832>)只接收五个参数，可能把佣兵放到随机地区。现在按技能说明把地点和地区组写入第五个参数，佣兵和雇主同时同地。欠薪解雇后停止这名佣兵的后续写入，避免把已经清掉的协战资格或位置重新存回去。[指令测试](../tests/integration/skill-forms.mjs)
- **腹语与诈尸。** 在[声响选择](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/vanity_skills.func.php#L37-L41>)中选剧烈的爆炸声时，补足声响函数需要的爆炸标记。原有的随机失误仍可发出其他声音。两首歌通过曲目编号提交。[刷新遗体菜单](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/game.php#L166>)和技能后重绘沿用原有的查看状态。只有实际发现遗体才可触发诈尸，不会因换语言或刷新而消耗陷阱。[双人测试](../tests/integration/vanity.mjs)
- **技能的零号选项。** PHP 7 中某些文本和数值 0 宽松比较会判为相等。新服按每个技能给出的选项精确核对。合法的 `0`、符号和大小写有别的字母均可选，无效值保留原选择。

- **腹语与声响。** [投射音效](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/vanity_skills.func.php#L539-L556)传入了爆炸类别，但[写入条件](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game.func.php#L535-L566)还检查爆炸属性。现在只有投射爆炸声时补这个属性。指定音效仍有 10% 概率串频。模式声响表缺少某首歌曲时，显示这首歌在当前语言的标题。 [双人复核](../tests/integration/vanity.mjs)
- **野生解放。** [防御加成](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revattr.func.php#L946-L951)使用防守者的技能和倍率，原版日志却写了攻击者的名字。三种语言都改为显示防守者，并明确乘数。战斗数值不变。[双向交战测试](../tests/integration/duels.mjs)

- **Nouveau 辅助面板。** [原始模板](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/nouveau/game.htm#L74-L85)首次打开战场时漏掉了辅助面板，后续提交指令才会出现。现在四种外观都在首次进入时按已经学会的技能显示。
- **合成预览与投料。** [原版投料](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game20130526.js)在手动投料后选择快捷配方，会替换提交内容但仍显示先前扣去的库存。现在按选中配方重新计算余量，支持撤回最后一批和清空重选。上限预览改用与[实际结算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/elementmix.calc.php#L449-L461)相同的向上取整。数量必须是正整数且与元素一一对应，同一元素可以分批投入，库存按合计检查。这里显示的上限用于分配基础效耐，实际产物还要经过运势和品类修正。例如 20 级的基础上限为 580，选择 37% 后取 215。运势加成 10%、效果占比 77% 时，两个分量分别向上取整，得到效果 183 和耐久 55。页面最多选六批，直接提交超过六批仍会受到原有惩罚。
- **技能说明。** 将锁定条件放到效果说明下方，去掉鼠标悬停才可区分的叠字和占位按钮。预览中的控件禁用，解锁按钮仍可直接用键盘或触摸操作。
- **合成笔记。** 可以用回车或点按物品链接连续打开详情。同一局同一背包查看配方后会恢复已经勾选的槽位。短提示不拦截点击，长提示仍能滚动。
- **重开相遇菜单。** 刷新或切换语言、外观时，按当前角色保存的目标重新核对双方的存活、同场、队伍和可见条件，符合条件才重新显示面板。重开不会再次搜寻、自动搭箭或增加观测次数。[队友转让](../tests/browser/teammates.mjs)和[弓箭](../tests/integration/archery.mjs)都检查了换页后的状态。
- **Nouveau 战场。** 原模板在重新载入时总是显示角色资料。现在追击中刷新仍显示对手状态和技能，打开笔记时仍可使用配方。追击、笔记和雷达结果显示期间，暂时让其他窗口沿页面排列，离开后继续使用原有窗口布局。[浏览器回归](../tests/browser/encounter.mjs)覆盖追击中重载、交战、拾取与返回。
- **幸存者页面。** [原版商品框](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/gambling.htm#L12-L29)在选择时调用了游戏内才有的表单。现在只在本地预览，下单才提交。[原版状态汇总](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/alive.php#L200-L277)在首单后仍会提示没有赞助，先赞助再下注时可能漏掉玩家名。服务端从本回合的记录读取包裹状态、下注对象、支持者数和奖池，再一并刷新库存及余额。[界面测试](../tests/browser/survivors.mjs)
- **消息与新闻。** 两者的返回格式不同。界面分别处理，轮询不再携带未发送的草稿。被动重试同一条消息时复用请求标识。服务器以当前房间的队伍关系判定队伍频道收件人。[频道隔离测试](../tests/integration/chat.mjs)

- **齿轮启动时重新载入。** [原版渲染钩子](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L1398-L1404)只在有待选事件时恢复动态对话。启动齿轮不产生这类待选事件，队友或刷新页面的玩家会看到一页占位文字。现在由该玩家已保存的路线、队员和预算重建原有三页。重建时不推进行动。[浏览器检查](../tests/browser/story-state.mjs)
- **对话与遭遇同时出现。** 在[普通命令分派](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/command.php#L137-L178)里，追击可能盖掉对话回答，手中有物品时又会拦截选择。现在先处理有效的祝福或征税选项，握在手里的物品仍等玩家处置。[恢复遭遇画面](../packages/engine/contact.mjs)时核对两人的生死、地点、视界及队伍，服从远程职业和连斗规则，不再次装箭、侦察或投递。普通击杀触发征税时仍需重搜遗体，保留上文的争抢机会。
- **莱卡的强制对话。** [原版对话框](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/dialogue.htm#L30-L55)在不可跳过、没有分支也没有自定义结尾的页面上只剩翻页按钮。莱卡开场、电脑警告和公理齿轮启动现在可在末页确认。确认警告时不消耗行动或公理齿轮预算，保留手中物品和原菜单。祝福和征税仍须选择。
- **领到另一件同款物品后拒付。** [原版回收](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L2405-L2418>)按名字从背包的第一格向后扣。已有移动 PC 剩 8 次使用，又拿到一台剩 2 次的，拒付时第一台被扣成 6 次，第二台还留着。新服按物品编号、效力、特性、附加参数和槽位识别原有份数，先保留原物，再扣新增量。合并入同一叠时仍按此次新增数量扣除。[不同顺序及叠加测试](../tests/integration/star-price.mjs)
- **征税期间遗物被人取走。** [原版击杀](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L951-L972>)在[绑定物品消失之前](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/state.func.php#L585-L605>)保存 NPC 所有背包与装备栏，拒付时[整份恢复](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L2097-L2132>)。第二人先拿走钻石就会多出一颗。新服记录死亡自动改变的槽位。复活时只还原其后未被改动的死亡损失，所取物品仍在第二人手中。对方只打开拾取页而未取走时，旧页面在复活后无法拿到物品。[双人复现](../tests/integration/kill-price.mjs)
- **征税的无效选项。** [前置检查](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L1073-L1093)拒绝越界选项，但[收尾阶段](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/command.php#L1158-L1170)仍触发[征税结算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php#L1988-L2040)。提交不存在的第 91 号选项会增加拒付次数并回滚进度。本仓越界时保留候选项和进度。主动拒付或已选代价无法交付时，仍按原规则回滚。见[浏览器复现](../tests/browser/story-state.mjs)。

- **《鸡肉之歌》。** [玩家演唱分支](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/song.inc.php#L742-L745)有一条更新语句引用了不存在的 `wepes` 列，且歌手后续存档会覆盖换装。按[偶像演唱效果](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/aievent_minion.func.php#L716-L717)同步更新同区所有存活玩家的六个武器字段，包括歌手自己。武器类别为 WC，效力和耐久均为 55，属性为 z。测试中给角色装备相应卡片，不改掉落表和商店。
- **歌唱清除视野。** [阳光圣域](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/song.inc.php#L463-L490)和[《挪威的森林》](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/song.inc.php#L1360-L1369)会重置交战状态，同时清空角色顶层的 `smeo`，但这个字段不会写入角色表。现在对原查询选中的目标清除 `clbpara.smeo`，沿用原本对歌手、异地角色、死亡角色和特殊容器的筛选。其他技能状态保留。见[阳光圣域测试](../tests/integration/songs.mjs)和[多人演唱测试](../tests/integration/performances.mjs)。

- **玩家配方。** 素材可用物品名、`@i00600` 这类内置编号或 `@r123` 这类已审核投稿编号填写。两个投稿同名时，要选具体编号。保留成品名里的“锋利的”“电气”“毒性”和“-改”，它们不会授予属性。撤回并改名重审后，背包旧物和下级配方仍按同一投稿编号匹配。新投稿即使同名也不会取得旧编号。修正了[原先的作者检查](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/vnworld/vnmix.func.php#L68-L74)，无权编辑时真正中止请求。
- **隐藏配方。** [原版反查](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemplace.func.php#L23-L37)说明不显示隐藏配方，实际仅用材料查询时排除了隐藏项。用成品名反查可能直接看到房间抽出的答案。现在两个方向都只显示公开配方。物品链接使用稳定编号，玩家投稿以审核编号查找，撤回后旧链接失效。见[实局测试](../tests/integration/rose.mjs)和[后台测试](../tests/integration/office.mjs)。

- **维度窃盗的返还。** [原版抽取和返还](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/ending_combat.func.php#L786-L839)能选中空手与默认内衣。前者会影响 OMICRON 当前的攻击方式，两者都能消耗窃盗名额。保留战术效果和抽取顺序。击破时只返还真实物品。否则 WN、DN 会成为无法[正常丢弃](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmain.func.php#L679-L683)的背包占位物。玩家天赋自动收战利品也排除这两种类型，与[手动搜尸](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/itemmain.func.php#L1666-L1668)一致。[窃盗对照](../tests/reference/vault.mjs)和[多人存档](../tests/integration/dimension.mjs)分别验证抽取和返还。

- **虹彩涂装。** [原版结算](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.xharmer_mod.php#L1073-L1081)让基础攻击力至少保留 1 点。基础攻击力已为 1 时，扣费预览和改造战报均显示实际扣除 0 点。攻击力和体力上限的公式不变。见[改造测试](../tests/integration/armor.mjs)。

- **直接伤害。** 原版先显示伤害计算过程，再经护符、头衔、房间规则及范围分摊等环节调整。若末段数值有变化，会额外报告本击最终的直接伤害。结算为零时依然可能按原规则受伤，伤口、反伤和后续持续伤害分别处理。见[护符验证](../tests/integration/wards.mjs)。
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

[第 604 号签](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/fortune.func.php#L1589-L1590)原本把模板条件示例写成了 HTML 注释，浏览器会隐藏它。现在把示例作为代码显示，保留原本的内容。第 98、149、896 号签中的直引号按界面排版换成弯引号。数值与触发条件没有变化。

## 头衔和入场物品

[早期提示](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/titles_1.php#L149-L300)沿用过一些已更名或改过门槛的成就。例如，原文将「树形图」和 TERRA 写成「篝火的引导」第一、二阶段。[发奖代码](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/achievement.func.php#L204-L225)分别在合成 5 次、30 次时授予，对应第二、三阶段。「KEY男」实际要求在开局 300 秒内合成指定物品。

- 移植时将可以确定的 96 条提示指向实际授奖的成就及阶段，其中 BUFFALO 有 36 条，LAIKAADVENT、RAIDCAGEDBIRD、YELLOWKNIFE 各 20 条。各语言共享成就名称引用。隐藏成就、留白谜面和纪念奖励分别保留。见[提示对应关系](../tests/goals.test.ts)和[逐次入账](../tests/integration/achievements.mjs)。
- 头衔 90 和 91 直接从三种歌词卡片的道具编号中随机抽取。抽取数量及不重复规则保持不变。[合成检查](../tests/integration/entry-titles.mjs)让三名玩家分别带着奖励入场，补齐材料、切换语言后通过同一个实战指令合成「破灭之诗」。

## 历届胜者和局末新闻

原版胜者表只保存大类编号。新服保留编号和筛选方式，并在胜者快照里记下触发的具体分支。第三结局可显示伪·解禁或真·解禁，第七结局可显示伪·解离或真·解离。其他路线仍显示原大类。只保存分支代号，玩家切换语言后能按当前译名查看。快照排除了个人和队伍口令、IP 和技能内部状态。

新闻存档保留当时的数字、姓名、技能、道具和位置。各语言可以重排句子，譬如中文从阵亡者讲起，英文先写攻击者。玩家的遗言按原文显示。

## 用途相同的替换

- **电梯操作提示。** 异象锁门、车厢行驶和旧梦提问期间，[不可用的按钮](../packages/engine/lift.mjs)会显示等待原因。响应已有提案和主动发起提案按各自条件判断。乘客还没听完三题时可以回应别人的提案。碎片要在进入车厢后才能敲击。服务器仍执行原有检查。
- **电梯离场。** 原模板为已脱出和已结束两种状态提供了“查看电梯结算”字样，但对应按钮沿用了主房的禁用状态。现在两种状态都可以直接点击查看自己的行程记录。侧栏原有的链接与自动跳转继续保留。

- **商店。** [货架](../packages/engine/market.mjs)沿用原版的品类、定价、排序与批量规则。英文品名可以换行，单价和库存分开显示。原版 `ticket` 对应的类别栏为空，现显示“票券”。

- **结局文字。** [原版脚本](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/templates/default/ending_story.htm#L646)在没有对应段落的分支也访问了旧第七结局的装饰文字，导致浏览器报错。现在只处理实际存在的段落，仍保留两组共 33 段的随机字号或色彩。开场和结局在手机上也能看到页码，左右方向键只翻页，到达末页后仍需手动确认。
- **查看说明和操作快捷键。** 四种外观都可用鼠标悬停查看说明。触屏上轻点带说明的普通文字，或长按有说明的操作按钮约半秒，松开时不会触发操作。长列表可在提示框内滚动。键盘聚焦到带说明的按钮时也能查看，按 Esc 关闭。选取下拉选项、编辑文本、使用输入法或打开模态对话框期间，战场快捷键暂停。
- **英文台词与标点。** 原版通用输入过滤会去掉直撇号和反斜杠。新服将玩家台词作为文本保留，注册、资料编辑和入场使用同一种编码。例如 `I've left a gift <3` 在资料卡、战报、新闻和录像里仍可按原文阅读。其他玩家看到的台词不由系统翻译。账号名和玩法指令的校验另行处理。
- **切换外观和语言。** 当玩家通过页面选择器换语言或外观时，入场选项和战场中允许暂存的输入沿用到下一屏。战场仅在同一账号、本局同一操控角色和相符的状态下恢复。合成和整理材料、歌曲选择、技能点数量等使用槽位或稳定编号。元素合成保留按顺序投入的批次、比例和开关，等级、口袋状态或库存变动时放弃旧投料。物品变动后放弃原选择，队伍变动后放弃聊天草稿。浏览器只为这一次导航保留草稿，战场有效期 45 秒。队伍密码和隐藏输入的原始值不暂存，恢复不会重发操作。服务器重启、禁用浏览器存储或遇到必须优先处理的新事件时，按最新状态重绘。
- **像素字体。** 维持 8、10、12 像素三个原字号。仅将随原版提供、采用 OFL 许可的对应字库按字符范围拆分。英文与语言选择器、界面用字、其他字符按需加载。原字体作者与授权保留在发行包，分片字体内部名称为 Bay Bitmap。其他字体选择维持原样。

- **账号和地址。** 服务按连接和部署时指定的可信代理取得客户端地址。原版[登录](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/login.php#L96-L98)和注册的 IP 限制改为[地址和网段列表](content.md#注册名和登录地址)，两处共用，支持 IPv4、IPv6。旧站针对个别账号的固定 IP 不参与判断，转换时也删除该段逻辑。旧版入场赠予如要启用，由新服按用户编号单独设置。

- **专用客户端与个人 BOT。** [原来的个人指令](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/botservice.php#L82-L215)改为使用本人会话，按普通战场同一套规则结算。保留常用指令简写，旧逐行文本改为 JSON。商店用货架编号。地图只显示已公示顺序，雾中初遇按网页战场的身份、类型、编号和等级显示。修正客户端里对调的敌方姿态与应战策略。专用客户端的命令也会按录像开关录制，重发同一操作只录一次。详见[接入说明](field-client.md)。
- **主房 BOT。** Node 进程直接运行[原来的单步服务](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/bot/revbotservice.php#L86-L148)对应的规则。每次先跑房间计时，再补进一个 BOT 或从队列随机选一名行动。已经阵亡的 BOT 在轮到它时退出队列并判定补位。无需对外开放守护脚本或设置进程锁。角色类型、素材收集和制作判断沿用 BUFFALO。原版[手动校准](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/admin/gamecheck.php#L7-L16)按玩家类型重新统计入场与存活，和 BOT 刚生成时的增量统计口径不同。
- **邮件。** 收件箱和回收站列表改成自适应列数，允许正常向下滚动。删除、恢复和彻底删除前需要确认，改选会取消确认。保留原版恢复费用，每封 100 切糕。已领取附件随邮件一起恢复，不能再领一遍。
- **控制台查询。** 开始查询时才加载本局道具候选名称。通过 `/v1/terminal` 验证当前玩家的控制台权限，页面只获取一次候选表，输入完整名称也可以直接查询。实际检索仍经过原来的行动和信道检查。
- **任务面板。** 进入游戏和正常操作仍会处理未读记录。打开或刷新侧栏单独读取[当前角色的面板数据](../packages/engine/panel.mjs)，不会因为查询任务进度就把战报标成已读或增加一帧录像。分体指针失效时，查询返回主机体的数据，下次正式游戏操作再按原规则修正指针。

- **辅助导航。** 按本局实际可见的配方搜索，保留最多 30 条匹配结果。主房启用[结局路线](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/cache/mixitem_1.php)后，两条游戏解除钥匙配方自动转为隐藏，解离凭证的两条配方同样不参与公开搜索。玩家仍可以自行尝试合成。
- **道具改名。** 残响兵器保留玩家输入的名字和原有的提取限制。超臆想时空允许按当前语言猜名字，命中后使用目标编号判定，后续切换语言会显示相应译名。把一个物品改写为它自己仍消耗一次使用次数，原物参数保持原样。受限制的名字没有改成可选清单。改名之前的身份、最后一次输入的原文、语言及所用道具随物品记录，在转交时一起保留。仿制品的展柜限制仍有效。记录里的原文只做编码，不是加密，管理员应按玩家输入处理。
- **行动复盘。** 连续保留最近十二步。每步详情的上限仍为 240 个字符，按存档里的文字和标识计算。为避免切换语言后出现半句指令，截到道具、日期或整句事件中间会退回到它的开头并显示省略号。最终显示的文字长度会随译文改变。
- **蔷薇提示。** 简中、繁中仅显示“红”或“紅”，其余字用“＊”遮住。部分材料的英文名不含 Red，例如 Pink Daisy。英文保留第一个字母和单词间的空格，其他字符各显示一个“＊”。这是英文版的谜面设计，可以在 [clues.mjs](../packages/engine/clues.mjs) 中调整。修改对应的提示词条时请一并核对[改名测试](../tests/catalog.test.ts)。

- 账号与角色从空库开始。由新服务处理登录、会话和账号权限，旧服用户 ID 不移入。原先按昵称发放的特殊开局资格由运营者在 `resources/starting-grants.json` 映射新服 UID。默认无人获授。
- **城市图片。** 图片按需生成。改建时只在事务成功后使原图失效，服务器重启不会增加布局版本。进程最多缓存 64 MiB 城市图片。清理缓存后可从已保存的城市布局重新渲染。
- **城建请求。** 城建操作使用与战场相同的账号请求记录。未收到有效响应时，网页以相同的编号和内容重试一次。服务器已经入账的钻探或育成会直接返回该次结果。玩家明确发起的下一次操作有独立编号。
- 湾城没有外置头像服务时，原版自带确定性的 SVG 渲染器。新服沿用该算法与 SF1 编码，并在 `/studio/` 提供本地试衣与分享入口。不会将玩家的外观码发送至其他服务器。对照 [图像测试](../tests/reference/build.mjs) 和 [工坊测试](../tests/browser/studio.mjs)。
- **房间列表。** 打开或刷新时取当前列表、代币余额和开房资格。沿用 BUFFALO 开房价格和权限。按规则配置分为 7 种特殊模式和 5 种怀旧模式，建造模式归入特殊模式。标准房仍有单独入口。房主、局号或房间发生变化后，旧列表里的加入、退出、解散会提示刷新，避免误入同号新房或意外开房。[开房与转交测试](../tests/integration/lobby.mjs)
- **房号重用。** 玩家仍按房号找房。服务器给每次新建的房间分配一个内部编号，用于区分同号房间的生存录像和牌局。入场和战场草稿不会随房号转给新房。若房间已被替换，后台原先打开的角色修改、干预局势和解散操作需要刷新后重选。关房时现有生存录像自动封存，公开状态由玩家决定。未完成的卡牌对战仍保持私有。[关房重开测试](../tests/integration/room-archive.mjs)
- **战斗叙述。** 以当前操作角色为视角，伤害提示区分本次攻击造成的伤害和被对方击中的伤害。属性倍率显示为乘数，固定加减伤显示为点数。反击、暴击、技能及装备的数值仍由原有各阶段计算。击杀喊话和遗言按发送者原文展示，围绕它们的说明随观看者语言变化。
- **生存局录像。** [新播放器](../apps/web/Archive.vue)按当时的角色状态、消息、装备和可用操作保存各帧，允许直接跳转。双控、AI 分体同属一个账号的同一局，帧内标明当前角色。AN:OTHER 显示有效攻防和 REP。电梯房显示当时楼层、车厢状态、暴露预算及复活次数。FLASH 显示物资档位、复活计数和倒计时。结局道具使用后即使直接跳转，也保留实际触发的命令。读取结局时只录入本人可见的故事正文。电梯房只收录这次行程的个人成绩，名人堂和其他场次不进入这一帧。连续用不同语言打开同一结局或重启后再看，录像只增加一次片尾。切换语言可重读服务器上的录像。导出的文件保留导出时的语言。原客户端采集的整页 HTML 录像不迁入。
- **临时卡与残影。** [牌局奖励](<https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/fcg/social.php#L60-L130>)中的临时卡随日期及持有者所在牌房失效。使用临时卡的残影也按持有者当时的房间核对。原房间的服务重启不会让它提前消失，新开的同号房间不会继承它。
- **电梯录像。** 轮询只在行程状态改变时采集一帧，单纯倒计时不重复入档。录像记录当时可见的异象、答题选项、投票、馈赠以及玩家确认的选择。没有字典时仍只显示密文。重启后首次刷新可以记录一帧当前状态。
- **并行房间的录像。** 保留原版按全服名人堂分配结算局号的规则。若另一个房间先结束，占用了原定局号，结算时在同一笔事务中更新所有参赛者的录像列表局号，影片编号和帧序保持不变。
- **卡牌录像。** [牌桌](../packages/engine/card-guide.mjs)每场分别建档，只使用当时已下发给牌手的对战内容。能看到自己当时的手牌及费用、双方战况、场上帮手、场地和能量。对手手牌和牌库只显示张数，暗置陷阱不显示牌名。重复查同一画面不会增加帧数。整场对战有结果后才能公开。分享时请注意，观看者也能看到你的起手牌和后续手牌。账号的卡册、交易、选牌和城市管理面板不进入对局录像。
- **录像控制。** 进入 `/record.php`，可切换自动录像、导出、播放本地文件、公开、撤回或删除。自动录像默认开启，关闭后不会删除已有录像。未公开时只允许本人访问。撤回公开后无法再从服务端观看，已下载的文件仍保留在下载者的设备上。录像默认保存在 PostgreSQL，备份时一并保留。参见[存储与权限](../apps/server/replay.ts)。
- **定位与导出。** 公开后可以把当前画面的链接发给访客。譬如 `/record.php?r=录像编号&frame=4` 打开第 4 帧。收回公开后，链接不再授予访问权。新导出的 [JSON](../packages/protocol/replay-file.ts) 每 50 帧一页，按页建立读取索引，单页上限 64 MiB。早期 Node 测试版导出的单行或重新排版的文件仍能读取，整份上限 128 MiB。
- 外观可选通用、经典、Nouveau 和移动版。LULUXIA 不在本次要求内。

## 如何解读原版回归结果

[测试转换](../tools/port/regressions.mjs)和[执行器](../tools/port/check-regressions.mjs)以基线测试源文件为输入。测试环境提供临时表、虚拟文件、子请求与原框架全局量。报告中的 `ran` 表示入口执行完毕。67 个入口含 66 个行为测试和一个界面样例，另外 4 个辅助文件不独立计数。这不是 67 场从浏览器玩到结局的比赛。真实服务、浏览器、图像及分发包有各自独立的测试。

1. [商店测试第 289 行](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/tests/fcg_database_test.php#L285-L289)将 24 号商品的旧名喂给迁移逻辑，期待“阿卡夏的共犯”。[旧版升级语句](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/fcg/social.php#L14)和[初始商店](../resources/rules/BUFFALO/base/fcg_shop.json)都给出「共犯」。执行器核对实际商品名、初始条目和头衔 9105 的绑定。设 `DTS_OLD_EXPECTATIONS=1` 后运行 `node tools/port/check-regressions.mjs fcg_database` 可重现旧断言。新服不自动覆盖管理员改过的名称。
2. `title_mix_test.php` 和 `ending_routes_timeout_test.php` 单独运行时缺少 `vanity_skills.func.php`。执行器显式加载这一依赖。测试里的玩法断言保留。
3. [莱卡测试第 811 行](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/LAIKAADVENT/tests/laika_ruleset_test.php#L809-L811)检查按需加载的结局分镜，原断言搜索写死的英文标题。现在检查第 7 结局胜方标题是否引用 E08，另有[三语测试](../tests/integration/ending-stories.mjs)验证四个旧版本及莱卡房间在改名后仍使用该词条。
4. 旧奖励界面样例需要 `admin_activation`、`admin_reward_fields` 和 `admin_urlist` 三份原模板。它们仅在测试时编译到临时目录。新服的资源编辑、激活码和发奖功能由管理服务与网页组件处理。
5. 辅助数据库按当前表名前缀和字段识别查询。AN:OTHER 的旧新闻模拟器固定读取七列，测试编译时为它补上第八列 `deathcid`，以便按正式表结构接收消息。原版胜者、全灭和结局文案检查保留。模拟账号、命令子进程和内存数据库仅用于测试，不随两个部署包发布。
6. [BUILD 分享码测试](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/BUILD/tests/build_ruleset_test.php#L155-L159)把末两位改成 `AA`，再检查解码器是否拒绝。原码已有该后缀时测试输入不会发生变化。测试器只在这种情况下改用 `QA`。固定的 1,024 套样本里有 4 套原以 `AA` 结尾。PHP、服务端和浏览器工坊均接受原码，拒绝全部改动后的副本。
7. [维度返还测试](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/tests/ending_combat_test.php#L133-L142)把三次命中都计作背包里的实物。原输入和抽取顺序保留。先检查长剑、盔甲和空手都记在原主名下，归还后检查长剑和盔甲的效果、耐久、附加参数及两个实际占用格。空手仍为默认攻击方式，重复归还不能增加物品。设 `DTS_OLD_EXPECTATIONS=1` 后运行 `node tools/port/check-regressions.mjs ending_combat_test` 能重现原断言。这处差异会写进逐入口报告的 `deviations` 字段。
8. [BUILD 城市图片测试](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/BUILD/tests/build_ruleset_test.php#L208-L213)原先在首次读状态后立刻找图。新实现等布局提交后才按需渲染。夹具先确认缓存为空，从已保存的城市读出 3×3 格与两座初始建筑，执行首次图片请求使用的渲染器，核对返回字节与缓存一致，最后执行原有文件和 PNG 签名断言。[普通账号建城](../tests/integration/city-run.mjs)另验真实取图、重启、布局变动和重复请求。
