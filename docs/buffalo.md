# BUFFALO 正式基线

项目作者指定以下版本为本次移植的 BUFFALO 正式版。后续核对行为、内容或译文时均以这个提交为准。

| 项目 | 固定值 |
| --- | --- |
| 原仓 | [amarillonmc/phpdts](https://github.com/amarillonmc/phpdts/tree/f9b507c8e0b8f15c4abaec91c9982c7530642c29) |
| 选定时的分支 | `nouveau` |
| Git 提交 | [`f9b507c8e0b8f15c4abaec91c9982c7530642c29`](https://github.com/amarillonmc/phpdts/commit/f9b507c8e0b8f15c4abaec91c9982c7530642c29) |
| Git 根目录树 | `30ba9f639b6302a9f82b18af2d0ab92d5245f2fa` |
| 提交标题 | Harden request and admin security boundaries |

[更新记录](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/doc/buffalo/BUFFALO.md#L7) 自述截止 `f1ddae5`，可用来找功能。移植范围包含此后直至上表提交的修订，也包含公告没有重述的历史玩法。无需等待原仓另发标签，也不随分支前进自动增补。

在两个仓库相邻的工作区，可从本仓只读核对版本。第二条命令可直接查看固定版本中的文件，原仓可以继续开发。

```sh
git -C ../phpdts show -s --format="%H %T %s" f9b507c8e0b8f15c4abaec91c9982c7530642c29
git -C ../phpdts show f9b507c8e0b8f15c4abaec91c9982c7530642c29:gamedata/ruleset/ruleset_config.php
```

## 玩法覆盖

下表逐项列出常规规则和[全部 12 套注册规则集](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/ruleset/ruleset_config.php#L21-L394)。最后一列给出容易漏掉的验收样本，完整范围还包括每套规则的资源、互动、时序、结算、失败分支与特殊胜负条件。

| 规则 | 原版标识 | 重点核对 |
| --- | --- | --- |
| 常规大房间及普通房间 | 未指定规则集 | 四条新路线、传统胜负、旧解离彩蛋、两套任务进度、天赋种族、AI 分体与随从 |
| 莱卡的进击 | `LAIKAADVENT` | 星辰计价、拒付后果、悖论祝福、全队齿轮预算 |
| 暴走笼中鸟 | `RAIDCAGEDBIRD` | 战利品归属、个人撤离、充能中断、队伍封印胜利 |
| AN:OTHER | `ANOTHER` | 双控、非当前角色反击、队伍幸存与异常脱出 |
| 帧间电梯 | `ELEVATOR` | 共乘与投票、个人暴露、分批脱出、双向无尽 |
| 闪回 | `FLASH` | 乔乔助战、遗失包裹、回溯继承、普通与困难路线 |
| 种火收集游戏 | `FCG` | 独立牌桌、双方计时、永久与借用卡、远征、残影和牌手行为 |
| 重构湾城 | `BUILD` | 城市、离线产出、伴生小种火、赐福队列与大房间联动 |
| ACBRA 2009 | `ACBRA_2009` | 旧称号、初始资源、禁区节奏、视野栏差异 |
| ACDTS 2011 | `ACDTS_2011` | 旧被动、避让禁区、连斗时的例外 |
| ACDTS 298SP4 | `ACDTS_298SP4` | 旧配方、掉落、教头与英灵殿 |
| ACDTS298 ALL RANDOM | `ACDTS_298SP4_AR` | 移动落点、物品和 NPC 随机化、配方材料与随机产物 |
| YELLOWKNIFE | `YELLOWKNIFE` | 旧主线、执行官、表侧英灵殿及相应资源 |

房间编号、规则集、功能开关分别核对。0 号房也能指定规则集，普通小房间也可能启用新路线。保留各模式实际使用的资源优先级，尤其是[分版本配置](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/global.func.php#L221-L251)和[普通资源](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/resources.func.php#L8-L24)各自的回退路径。

## 跨模式与站点功能

- **对局内**覆盖移动、探索、遭遇、合成、装备、技能、属性、NPC、天气、陷阱、歌唱、钓鱼、组队、BOT、剧情、隐藏内容及互动演出。
- **账号内**覆盖积分与切糕、天赋、头衔、成就、每日挑战、展柜、纸娃娃、卡册、城市、激活码、邮件和入场赐福。新服的这些关联仍需完整保留。
- **站点内**覆盖房间管理、聊天、新闻、排行榜、战报与回放、下注与赞助、帮助与图鉴、投稿审核、后台资源编辑及 BOT 管理。
- **表现与操作**覆盖经典、Nouveau、移动端的全部可用信息和操作，以及新默认布局。语言可以独立切换。

## 如何判定移植一致

固定初始状态、操作顺序、时刻和各次随机判定结果，对照原版与移植版的状态变化、资源消耗、允许操作、可见信息、胜负与奖励归属。随机机制另核对候选集、概率、边界及抽取顺序。界面重排、自然语言表达允许变化。

| 原版对照样本 | 应观察到的行为 |
| --- | --- |
| [分体计数](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/tests/ending_routes_counts_test.php#L37-L46) | 新路线按本体计算参战和存活，死亡数仍包含分体和 NPC。旧规则保留相应统计口径。 |
| [规则隔离](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/gamedata/tests/ending_routes_isolation_test.php#L27-L81) | 0 号房、普通小房和各规则集切换时，新任务、配方、NPC、地图和头衔效果只在相应条件生效。 |
| [入场赐福](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/account_rewards.func.php#L302-L382) | 进入合格对局扣一份，入场失败保留，重试不扣下一份。 |
| [战斗倍率](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/revcombat.func.php#L711-L744) | 属性伤害连乘后取整，最终伤害逐项取整。初值 1、两次乘 1.5 时分别得到 2 和 3。 |
| [结局凭证](https://github.com/amarillonmc/phpdts/blob/f9b507c8e0b8f15c4abaec91c9982c7530642c29/include/game/item.ending.php#L47-L69) | 最终守望者退场后仍需由符合路线、位置与时限要求的角色使用凭证，胜负按实际结算规则归属。 |

原仓现有测试可作为行为样本。桩数据库测试不能代替真实并发、断线重连、三语混合对局与浏览器操作验证。若旧行为存在争议，按[移植约定](porting.md)记录并处理。
