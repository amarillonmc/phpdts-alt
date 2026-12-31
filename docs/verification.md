# 复查 BUFFALO 移植

这里的命令供开发和验收使用。开服请看[部署说明](../deploy/INSTALL.md)。测试在仓库根目录执行，使用 Node.js 26、项目锁定的 pnpm 版本和 `pnpm install --frozen-lockfile` 安装的依赖。测试过程会启动本机进程，请在开发机上运行。

## 从最小检查开始

```sh
node tools/verify.mjs
```

默认运行类型检查、单元测试和内存中的对局测试，覆盖物品输入、时间、脚本、规则资源、三语提示、职业与技能、卡牌、合成、寻物、结局和特殊房间。无需 PHP、PostgreSQL 或原仓。可组合以下参数。若只传了一个参数，只运行对应的一组。

| 参数 | 检查内容 | 另需准备 |
| --- | --- | --- |
| `--core` | 上述默认检查 | 无 |
| `--source` | 固定源码的断言、PHP 与 Node.js 同输入对照、城市像素和纸娃娃 SVG | 相邻的 phpdts 仓库、Git、tar、PHP 7.4 CLI |
| `--database` | 新库启动，实际回合、入场、编辑、发布、结算和重启 | 测试用 PostgreSQL |
| `--browser` | 浏览器登录、入场、帮助、城市、卡牌、图册、工坊、房间、后台和离线译名表 | 测试库和 Chromium 系浏览器 |
| `--packages` | 校验两个归档，分别解压、配置、开服、登录、关闭和重启 | 测试库、两个已生成的归档及对应摘要 |
| `--all` | 依次运行以上五组 | 上述全部条件 |

每步显示名称与用时。失败时命令返回非零退出码。`.work/report/verify-*.json` 记录已执行步骤。先设置环境变量 `DTS_CASE` 可以对步骤名做正则筛选，如 `database/(fishing|gifts)$`。没有匹配项会报错。`DTS_VERBOSE=1` 会显示补充结果。

`DTS_CASE=core/references` 检查[规则、资源和界面中的静态引用](../tools/locale/references.mjs)。逐一查找三语词条和事件，包括作为 JSON 键使用的角色编号和战斗视角变体。打包前会运行同样的引用检查。测试还对[问心台词](../tests/integration/references.mjs)的每位具名角色遍历 1 至 100 点，确认前 65 点进入专属池、每条词句可实际抽到、显示名相同的玩家不会进入专属池。

开发时可以用 `node tools/coverage.mjs --core --database --source --browser` 定位未运行的规则。这个命令仅在测试进程加载模块时插入计数，不改游戏文件，不记录角色名、操作参数、战报或账号。每次运行在 `.work/report/rules-*/summary.json` 列出本次没有执行的模块、规则函数和事件。不同文件中的同名实现分别计数。只声明函数不算执行。计数不能说明条件分支都正确，保留的旧逻辑和由新服务接管的函数也可能没有调用。部署包用独立的 `--packages` 验证。

## 用原版复核

固定提交为 `f9b507c8e0b8f15c4abaec91c9982c7530642c29`。`DTS_SOURCE` 可改为含该提交的本地仓库路径，`DTS_PHP` 可指定 PHP 7.4 CLI 路径。需要 mbstring 等原版所用的扩展。这个选项用 `git archive` 在 `.work/base` 生成只读参照副本并单独编译旧模板。不会读取旧服的登录凭证，也不会运行旧服安装器或连接旧服数据库。模板只在测试副本下生成。

```sh
node tools/verify.mjs --source
```

- `.work/report/rule-comparison.json` 对照当前规则表与固定输入重新生成的 234 张表。按字段比较，保留数组和字典的顺序。手工修改的平衡值也会列出，检查不会覆盖本地编辑。
- `.work/report/all.json` 记录原版测试的逐入口结果。导入 67 个可执行入口和 4 份辅助文件。入口中包含输出样例的脚本，不等同于 67 条独立断言。缺失依赖、断言调整及原版测试差异见[差异说明](differences.md)。
- [物品与文字机制](../tests/reference/objects.mjs)检查编号映射、改造、碎片、曲序、电梯任务和掉落选择。[合成](../tests/reference/recipes.mjs)比较普通、同调、超量与多解选择。[元素](../tests/reference/elements.mjs)比较成本、拆解、属性、命名和后续随机结果。
- [福袋](../tests/reference/gifts.mjs)按原顺序逐项比对，保留重复项。以同一骰点和同一种子开箱，比较奖品五个字段、消耗、奖励、重开惩罚、上架、新闻以及下一次随机数。发放给背包的步骤由数据库套件另行测试。
- [弹药和药品](../tests/reference/supplies.mjs)含装弹 6,720 组、强化 2,052 组、治疗 420 组。核对弹种和弹匣容量、六系熟练度、递减与副作用、满值、无限次数、清醒药剂对噩梦的处理，以及使用后道具、状态、下一次随机数和每日挑战触发记录。用简中比对原句，并检查三语渲染和英文残留。扩容效果由两端注入相同倍率，经验强化样本不跨升级线。
- [签文](../tests/reference/fortune.mjs)在普通、接近上限、满值三种角色状态下，对照两组签文的全部 128 和 1,024 个有效编号及边界值。检查数值、签文、下一次随机结果和三语实际可见文字。原版第 604 号签示例的显示差异见[移植差异](differences.md)。
- [垂钓](../tests/reference/fishing.mjs)控制时间、水域、鱼竿、装备、种族、视界、天气、种火数和可用尸体，比较开始、结算、收竿、属性变化与鱼篓。每次随机比较都继续读取下一次随机值，避免遗漏会改变后续事件的差异。
- [新闻](../tests/reference/news.mjs)向两个解析器提供相同的日期、新闻行、名号和提示接口。比较简体中文可见文字、阵亡者与击杀者、位置、数字和遗言，同时校验三语标签闭合和英文残留。含 153 种键、171 条样本。实际物品提示和头衔再由对局测试覆盖。
- [抽样与休息](../tests/reference/sleep.mjs)使用相同顺序的地图物资、NPC 与陷阱，PHP 与 Node.js 分别运行 1,704 组随机选键及 5,088 组休息。对照异常状态、体力、生命、怒气、重伤、召唤内容、有效线索、顺序及下一掷。空陷阱的无效句子单独计数。
- `DTS_CASE=source/pressure` 运行[首领伤害与命中对照](../tests/reference/pressure.mjs)。19 组各 512 个场景，按同一组输入调用 21,546 次伤害和命中处理。涵盖液压、锁技、随机弹种、啃咬、伤势、战意、护符、诅咒、生擒和伤害上限。比较每一击的伤害、连击后双方全部字段、简体中文战报正文和下一次随机数。测试固定目标生命值，以便反复命中同一阈值。普通战斗和角色死亡另在实局检验。
- `DTS_CASE=source/vault` 用[两个运行环境](../tests/reference/vault.mjs)比较 2,048 个维度窃盗场景。3,768 次投影的原物、失主、装备及下一掷一致。原版 965 个场景在返还时额外写入 1,389 个空装备。另测玩家天赋 640 次，排除空手、默认内衣与任务物品。
- `DTS_CASE=database/dimension` 让[四名玩家](../tests/integration/dimension.mjs)分别与 OMICRON 交战，按实例编号追踪六件物品。检查每人最多三件、总共六件、击破者与异地失主的空位、背包溢出和已死原主的掉落位置。同时标记同组、异组和已死的三人，战后只能与同组异地活人换位。重启三次，重发致命一击也只能领取一次。
- `DTS_CASE=database/armor` 运行[X 系列改造](../tests/integration/armor.mjs)。41 次成功改造、46 次拒绝。比较预览、结算和存档，覆盖基础攻击力为 1、2、6、171 的虹彩涂装。`DTS_CASE=browser/modify` 用[真实单选和提交](../tests/browser/modify.mjs)操作七次改造，另验证一次直接返回。英文 320 像素宽度须能读完两种契约及代价，手指可以点击整行，默认选中返回。
- `DTS_CASE=browser/fatal` 在[独立实局](../tests/browser/fatal.mjs)移动本局生成的唯一高伤阔剑地雷，单独控制发现和躲避两次掷骰。点击搜索后检查地雷消耗、死因、四条建议和重载，覆盖三种语言和四套外观。经典版连续缩放，副面板随右侧可用空间停靠，不能遮住操作区。
- [命中后的连锁效果](../tests/reference/impact.mjs)把同样的角色和掷骰起点交给 PHP 与 Node.js，核对双方完整状态、简体战报文字和下一掷。覆盖 2,048 组混沌效果、2,184 组渗透、延咒和冰心组合、1,024 组单独延咒、512 组拉姆破坏装备、1,536 组先攻和追击。另有 3,072 组警戒区、校准压制与报应点测试，包含双方都有必定先制的情况。为使追击、连斗及脱离都有样本，测试单独设置四项概率，不改开服配置。
- [战斗](../tests/reference/combat.mjs)对照普通与固定伤害、射程和反击率、连击、耐久、属性、异常状态、头衔、行动后状态和下一次随机数。9 种攻击方式交叉组合，覆盖 8 种姿态、5 种策略及其他状态，合计 9,720 行。另在两套战斗函数中比较 16 档战报及各端点。使用相同的可重复骰子流，实际比赛由服务器随机生成。
- [城市与纸娃娃](../tests/reference/build.mjs)解码两端输出，比较城市像素和人物 SVG。PNG 压缩率不影响像素判断。另用相同的 1,024 套外观检查原版 PHP、游戏和网页工坊的 SF1 往返结果，逐一确认损坏的副本不能导入。

这些是可重复的样本，不能代替所有玩家组合和超长局的实服试跑。

## PostgreSQL 和浏览器

在 `.work/verify-db.json` 填写测试实例的连接信息。示例如下。请换成自己专用于测试的角色和密码。该文件已排除出版本管理。

```json
{
  "host": "127.0.0.1",
  "port": 5432,
  "database": "postgres",
  "user": "buffalo_tester",
  "password": "replace-with-test-password"
}
```

测试角色需要有创建数据库的权限。测试器只用配置中的连接创建和删除自己刚建的 `buffalo_verify_` 随机库。每个测试使用独立空库，与正式服的 `private` 配置分开。后台改文件测试使用单独的临时副本。浏览器套件会重新导出 `artifacts/translations.html` 和 `artifacts/translations.json`，修订稿请另存。

Windows PowerShell 可以直接使用已安装的 Edge。

```powershell
$env:DTS_TEST_PG_FILE = '.work/verify-db.json'
$env:DTS_BROWSER = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
node tools/verify.mjs --database --browser
```

Linux 也可指定本机 Chromium 可执行文件。若已装好 Playwright 对应的 Chromium，可以省略 `DTS_BROWSER`。

```sh
DTS_TEST_PG_FILE=.work/verify-db.json DTS_BROWSER=/usr/bin/chromium node tools/verify.mjs --database --browser
```

### 存档和录像

- `DTS_CASE=database/drain` 在[隔离库](../tests/integration/drain.mjs)中临时锁住过期操作记录表。等到房间时钟正在清理过期记录时请求关服，再释放锁，核实过期会话已清理。重开后在登录还没返回时连续请求两次关服，检查已接收的请求完成且会话落库。
- `DTS_CASE=database/store` 检查[数据库恢复](../tests/integration/store.mjs)。覆盖单协调进程互斥、并发更新、复合主键变更（含仅改大小写）、事务回滚、房间重置、12000 件物品写入与删除其中 1200 件。关闭后重新打开两次，核对内容和自增序列。
- [数值回归](../tests/numbers.test.mjs)按 [MariaDB 对照值](../tests/reference/number-cells.json)逐一检查 43 组输入在 10 种存储类型下的写回结果。单元测试不需要安装 MariaDB。
- `DTS_CASE=database/clients` 检查[专用客户端](../tests/integration/clients.mjs)三语状态、录像、同编号重试、雾天初遇和追击、天眼 6 与 7 级、实际对战与职业折扣。用 `DTS_CASE=browser/field` 运行[真实 HTTP 会话](../tests/browser/field.mjs)，经三个入口重发同一操作，只增加一帧。
- `DTS_CASE=database/platforms` 检查[投影平台](../tests/integration/platforms.mjs)的强制选择、拒绝与接受、满包重试、三台机体、不同地图下的时限和切回时的成长保留。
- `DTS_CASE=database/room-archive` 覆盖[同号房间重建](../tests/integration/room-archive.mjs)。同一个账号在同房号、同局号、同入场秒数和同角色编号下仍得到两份独立录像。验证两类草稿、关房封存、重启恢复、旧局公开和新局保密。后台使用旧房间的页面提交解散、调天气和批量击杀时均应提示冲突。
- `DTS_CASE=database/replay` 运行[四账号测试](../tests/integration/replay.mjs)，检查设备切换、冷却、同一条录像中的双控角色、三语帧、特殊房间的显示值、去重、结局前后权限、重启和彻底删除。
- 结局录像在各自实战中核对。`database/duel-flow` 覆盖遗言、日期和击杀者，`database/replay` 覆盖本次电梯退场，`database/flash-endings` 检查五条闪回故事，`database/another-run` 检查三名玩家的胜负记录。`database/raid-run` 与 `database/axiom-run` 从零余额开局，重启后读取同一段录像，确认换语言不会追加重复结局。
- `DTS_CASE=database/card-replay` 用[两名玩家](../tests/integration/card-replay.mjs)互邀、分别查阅自己的手牌、弃牌、认输、公开和重启，再开练习赛。检查双方胜负相反，定时查询不重复录制，公开内容不含隐藏手牌或牌库顺序。
- `DTS_CASE=browser/archive` 在[浏览器](../tests/browser/archive.mjs)录制超过 50 帧，跨过分页边界，测试键盘跳帧、播放速度、关闭录制、导出与重新导入。`browser/cards` 比对练习与远征的卡图。`browser/ELEVATOR-rule` 固定一次规则事件和一次发现物品，验证乘客主动下梯、丢弃手中物品和返回电梯口。

- [本地录像文件测试](../tests/replay-file.test.ts)覆盖跨页读取、旧文件、非法帧和中止导出。`browser/cards` 另用访客打开已分享的第 4 帧，再由作者撤回，确认刷新原链接不再返回录像。

### 玩家投稿

- `DTS_CASE=database/choices` 实际合成[三件同调和四件超量结果](../tests/integration/choices.mjs)。检查物品种类、数量、同名实例变化、跨账号、重启、重复提交、越界选择以及外部客户端返回的编号。
- `DTS_CASE=database/recipe-chain` 运行[同名配方](../tests/integration/recipe-chain.mjs)。先分别审核两个同名成品，再指定其中一件用于下级配方。重名输入、编号失效和误用另一件同名道具都不能完成合成。作者撤回后改名重新过审，重启服务器，再用修改前的背包合成。
- `DTS_CASE=database/office` 运行[后台审核](../tests/integration/office.mjs)。核对提交开销、编辑权限、审批状态、重启恢复、重掷属性与下一局投放。

- `DTS_CASE=browser/community` 在[投稿页](../tests/browser/community.mjs)检查四个外观、三个语言版本的六类页面，展开费用明细，验证提交失败后重试、材料回填和属性增删。试算物品和 NPC 造物后提交，对照预估、服务端试算和实际扣款。

### 账号、衣橱和邮件

- `DTS_CASE=database/daily` 用[真实账号](../tests/integration/daily.mjs)检查并发领盘、六小时换盘、首线叠加、实际治愈后再计数、跨重启重试、清尸数量与每日头衔。
- `DTS_CASE=database/talents` 用[三个账号](../tests/integration/talents.mjs)检查 16 棵树共 96 个节点。用两次并发购买检查同一旧版本只扣款一次，再验证 80 点上限、五次洗点、成就所得、存活时禁止洗点，以及重启后头衔、种族、专属技能和当前投入的不同效果。
- `DTS_CASE=browser/welcome` 从[无账号的英文游客](../tests/browser/welcome.mjs)开始，检查新服尚无历史对局的提示。注册页覆盖四种外观、三种语言和 320、393、768、1440 像素宽度。先更改并重置头像，再输错两次确认密码中的一次，更正后回车提交，退出并重新登录。检查撇号、引号、反斜杠、尖括号及 `&` 在个人资料和入场页的显示。另见 [duel-flow](../tests/integration/duel-flow.mjs) 的决斗、新闻和录像复查。
- `DTS_CASE=browser/account` 在[个人页](../tests/browser/account.mjs)使用五个选项卡，检查天赋分组、购点、纸娃娃两次染色、经典显示开关和激活码。打开长收件箱，分别验证单封和批量领取、反选、恢复费用、取消确认、彻底删除，以及恢复后的附件状态。

### 主房自动行动

- `DTS_CASE=database/bots` 在[隔离库](../tests/integration/bots.mjs)以模拟秒驱动四种 BOT，重启后继续运行。测试把阵亡补位率分别设成 100 和 0，核对同一秒重复计时和重启不会重复生成角色。设置 `DTS_BOT_STEPS=880` 可在重启后多走 880 次时钟，再进行边界检查。初始掉落按当局生成，每次的击破和掉落未必相同。

### 复查解禁与解离

用 `DTS_CASE=^database/(regular-run|rainbow-run)$` 从普通账号报名开始跑[主房的两种结果](../tests/integration/regular-run.mjs)。两场各用一个空库，实时时钟换成按操作推进的测试时钟，保留后台检查。只指定时间和两条随机流的种子，不调玩家属性、首领血量、背包和物品分布。

- 角色连续碰到 140 次学园赏金事件，每次 573，按原价买两本书和最终战术。这个随机序列用来复验流程，不能据此估算正常通关用时或胜率。使用地图上的电脑解除封锁，击败 7,500 生命的红暮，取得挑战者之印。从池边拾取六座胸像，经过三次合成得到五枚催泪弹，重启后召唤执行官。
- `regular-run` 的破虹判定掷出 20，躲开弹幕。依次从第六、一、一格取得三张社员证。SAYA 首次受击时停在 200 生命，重启后重新搜索，第二次出手才击倒。核对制式钥匙、伪·解禁、胜者、成就、奖励及三语录像。221 条操作加上入场和结局共 223 帧。重试同一请求不重复结算，同编号改为搜索会被拒绝。
- `rainbow-run` 的第一次执行官战被反弹 5,844 点伤害，双方同归于尽。重启后检查死亡时间、凶手和死亡分镜，201 条操作共 203 帧。角色已死亡，比赛还在进行，录像保持私有。

用 `DTS_CASE=^database/union-run$` 从空库复查[真·解禁](../tests/integration/union-run.mjs)。第一局打开烟花，使用获得的歌单，等禁区结算后才有资格在第二局选择头衔 123。第二局转职、买书练熟练度、升级技能、击败红暮并发出挑战。检查白凰的四层护符在重启后仍生效，绯刹伏击落空后冷却 45 秒，再次袭击命中后显形 120 秒。检查两只羊不会计入八教头。终战前重铸武器并锁定耐久，蓝凝的两次受伤上限各为 4,999,999，红暮前九次每受 10,000 点伤害就撤离，第十次倒下。从两具尸体各取得一把冰炎钥匙，合成、重启、使用，再次提交。两局共 162 条指令，第二局独立生成 161 帧。检查三语胜者和结局、成就、奖励及回放中超过上限的伤害如何结算。

用 `DTS_CASE=^database/sendo-(phantom|real)$` 从空库复查[七封请柬和两座湾城](../tests/integration/sendo-run.mjs)。沿用两局取得头衔的开局。第二局购买请柬、三枚电池和捐赠装备，确认捐赠前后库存。带灯依次到达四个检查点，每到一处再探索一次。完成临别对话，把恶霸压制到 1 点生命后用捕绳生擒，再用侦探眼镜找出猎手。核对入城时卸下外部装备、按熟练度换发武器和 4,500 秒锚定时间。

- `sendo-phantom` 提前击倒首领、击退六名袭击者，其余五项温柔送行。进入幻境后四次主动退让让 Kiko 离岗，击败另外三名伙伴，削弱两名守望者的能力。取得善之印和恶之印后合成幻境凭证。145 条指令，第二局录像 144 帧。
- `sendo-real` 在三波共六名猎人退场后才击倒首领，三只鹅仍存活。次轮开始第 2 秒进入驻守点，中途重启，击退五名袭击者并坚持到第 180 秒，完成七项温柔送行。真实湾城的复古结界临时封锁技能，重铸林无月掉落的贯穿型长枪后，用普通射击击倒神奈备命和残留的思念。核对每次追加的时空锚定、Dark Force 从 1,800 到 30,000,000 生命的变身、旧教头和血翎的 45 秒显形。OMICRON 第一次预取时，重掷值是 23,509,907，裂隙保存 33,501,617，目标损失 0 点生命。重启后再次核对，再从双柱取得命运之钥和维度之钥。213 条指令，第二局录像 212 帧。

两条路线都由测试时钟和固定随机序列驱动，包含正常战斗的反噬、死亡门槛和时间消耗。检查两种凭证的消耗、成就、奖励、请求重试、三语胜者和结局录像。本组测试用于复现特定结局，不用于估算难度、中奖概率或通关时间。

下列六个专门检查结局分支的数据库用例可用 `DTS_CASE=database/(lock-release|decoupling)` 筛选。

- `DTS_CASE=browser/escape-` 在[英文桌面端和繁体窄屏](../tests/browser/escape.mjs)从登录表单开始，按页面进入报名、角色确认和开场。移开当地其他角色、散落物品和地雷，固定局部掉落、背包和随机条件后，通过实际按钮搜寻、拾取、故意漏选材料、再合成并使用钥匙。检查两种结局各六页、原版第七结局的两组文字装饰、优胜名单和详情。
- [解禁](../tests/integration/lock-release.mjs)把三张社员卡或两把冰炎钥匙放入背包，用实际合成指令取得钥匙。另测已经学过辅助技能的玩家和直接提供的特殊印记钥匙。
- [解离](../tests/integration/decoupling.mjs)安排六名玩家进入两座湾城。测试直接准备稀有前置条件、降低目标生命值并强化测试角色，以便在一轮内走完关键战斗。测试固定天气，并分别给常规随机和战斗骰子指定种子，保留两套独立取值顺序。使用正式指令攻击、挣脱、搜尸、合成和结算。两个库分别由真实和沙盘路线的玩家获胜。
- [结局历史](../tests/integration/ending-history.mjs)核对结局分支、胜者、分镜数量、凭证消耗、重启后的三语历届列表、胜者详情和新闻存档。钥匙和凭证的消耗在两个调用方中检查。

### 复查特殊合成与隐藏配方

- `DTS_CASE=core/guide` 复查[手册和物品来源](../tests/integration/guide.mjs)。按主房与 12 个房间各自生效的表检查三语提示，共 11,319 行地图投放和 2,359 行商店商品。逐行核对禁区轮次、地点或全图随机、数量、起售轮次和价格。多套规则共用的行会分别核对。商店分类行只用作标题。
- [特殊合成](../tests/reference/mix-events.mjs)在同一组种子和背包条件下运行基线与新服规则，检查物品变动、日志、房间变量、保存次数和下一次抽取。皇家蔷薇覆盖 256 个种子，“我头四”覆盖 16 种前置组合。
- 用 `DTS_CASE=database/rose` 运行[房间测试](../tests/integration/rose.mjs)。先制作皇家蔷薇，检查三语提示和回放，再重启、重复制作并反查成品。分别以错误材料、正确材料打开快捷列表和提交正式合成指令。对比背包、产物属性和重启状态。
- 用 `DTS_CASE=database/office` 复查玩家自创公式的发布、反查、真实合成与撤回。

### 歌唱与操作表单

- `DTS_CASE=database/songs` 用[同一名元素大师](../tests/integration/songs.mjs)复查纸条的两种用途。最后一张野外纸条既写入笔记也能解锁主歌。两张相同编号的商店纸条只给一个主歌片段，每次都读到背面的元素提示，只消耗一张。重启后再次检查笔记和歌曲。
- `DTS_CASE=database/vanity` 运行[双人头衔技能场景](../tests/integration/vanity.mjs)。核对腹语的六个指定声响与失误、涂鸦覆盖、碰瓷次数、冠名毒物、诈尸只触发一次、问心和墓志铭。分别读取双方战报、公共频道和重启后的物品数据。
- `DTS_CASE=source/responders` 运行[佣兵抽签对照](../tests/reference/responders.mjs)。四个名额各有空缺、在场、异地三种状态。排除全空后共 80 种，每种 128 次。原版与新服的下一次随机数全部一致。6,562 次选择相同，另有 797 次原版选中异地佣兵、2,584 次漏选、297 次选中了另一名在场佣兵。数字表示固定的边界样本，不推算真实游戏的发生概率。
- `DTS_CASE=database/assistance` 用[佣兵合同](../tests/integration/assistance.mjs)复查雇佣、异地、解雇后留下的合同、反击后协战、升级、支援时发薪、出击费不足、离开和重启。再将新雇佣兵放到真实湾城，确认与雇主视界相同。
- `DTS_CASE=database/golems` 让[三名玩家](../tests/integration/golems.mjs)用社员卡入社、转化尸体、攻击创造者，再让创造者呼叫突袭。核对 9、10、11 生命的代伤量，骰点 49 和 50，异地、跨地区组和死亡后的协战资格，以及重启后是否执行了同一次支援。
- `DTS_CASE=database/skill-forms` 运行[技能表单](../tests/integration/skill-forms.mjs)。检查连续升级、孤注一掷、四组选项、雇用两名佣兵、只调动指定成员、出击和追击、两种计薪口径、未付工资和重启后的契约。
- `DTS_CASE=browser/skills` 在[真实技能表](../tests/browser/skills.mjs)选择数量、声音和符号，雇用、选地点、调动和解雇。核对提交字段、校正后的属性、扣款，以及窗口和按钮在五组布局里是否溢出。
- `DTS_CASE=database/performances` 运行[多人演唱](../tests/integration/performances.mjs)。三名玩家分处两地，检查 24 种演唱的作用范围、消耗、视野、背包和重复演唱。用六发伤害逐项求和，对照受击者血量和三种语言的受击日志。少数未投放的歌卡仅由测试夹具提供。
- `DTS_CASE=database/songs` 运行[歌唱流程](../tests/integration/songs.mjs)，用正式商店、探索、排序、演唱和发动效果指令检查歌笺、歌魂、消耗、重复提交及重启恢复。
- `DTS_CASE=browser/songs` 运行[浏览器操作](../tests/browser/songs.mjs)，逐一载入三语、四套界面，检查触控、拖拽、箭头、恢复顺序和最后演唱。额外覆盖 320 和 1440 像素视口。
- `DTS_CASE=database/commands` 运行[动态表单](../tests/integration/commands.mjs)。验证队伍口令、加入和退出，神骰叛军入社确认，可怜猫诡雷模式与布场数量，种火部署、物品和强化三项选择的保存。准备角色、道具和背包后，使用正式指令改变状态并重启读回。每次操作还检查三语日志有无泄漏内部标记。
- `DTS_CASE=browser/classes` 运行[实际指令按钮测试](../tests/browser/commands.mjs)。在四种界面中取消、确认入社，选择背包物品、切换诡雷模式和指定布雷数量。

### 战场终端和探测器

- `DTS_CASE=database/terminal` 在[三人对局](../tests/integration/terminal.mjs)核对普通、广域与旧式雷达的本区、外区及禁区信息，切换视野，检查重复提交、电池种类、充电上限和背包顺序。预置破灭之诗后实际使用，检查第三阶段、控制台权限、他人不可操作、长英文道具名、剩余信道、天气和禁区控制，含重启。
- `DTS_CASE=browser/encounter` 在[追击场景](../tests/browser/encounter.mjs)里重载页面，检查对手技能、喊话、攻击、从尸体取走指定物品和返回后的背包。
- `DTS_CASE=database/elements` 在[元素合成](../tests/integration/elements.mjs)里检查重复投料、库存、超限惩罚、保留或停用的固定配方、分解、三张歌词卡片解锁的随机配方以及重启后的线索。
- `DTS_CASE=browser/choices` 在[同一场合成](../tests/browser/choices.mjs)中从英文通用版切到繁体移动版、简中 Nouveau 和英文经典版，检查三件同调和四件超量结果的顺序及按键。以回车确认，再用 320 像素触屏取消一次并复查旧按钮不会消耗已替换的材料。
- `DTS_CASE=browser/mixing` 实际[选择材料](../tests/browser/mixing.mjs)，检查上限和效耐比例、撤回再投、快捷配方与合成结果，用回车和点击连续打开两层配方详情并返回，检查提示浮层不挡住关闭按钮、原先选择的槽位保持不变，核对另一次普通合成的扣料与产物。
- `DTS_CASE=browser/terminal` 运行[终端面板](../tests/browser/terminal.mjs)。检查 10 行 10 列的小地图和控制按钮、完整名称查找、切换天气、生命探测、结果滚动与返回。同一页内反复开启查询只加载一次候选名单。

### 商店与库存

- `DTS_CASE=database/market` 检查[货架与成交](../tests/integration/market.mjs)。核对 20 个常规类别和两处湾城黑市、禁区轮次、票券、批量与单件购买、称号与入场优惠、重启后的随机报价。两名玩家同时购买仅余一份的商品时，再查余额、物品、库存和新闻，确认只结算一次。
- `DTS_CASE=browser/market` 在[实际购买](../tests/browser/market.mjs)时切换四套外观、三种语言和六种屏宽组合，检查商品名称、效果、耐久、单价和库存，输入三份矿泉水，核对扣款和背包。

- `DTS_CASE=database/pouch` 使用[九个账号](../tests/integration/pouch.mjs)核对八个奖励头衔与无头衔入场的差别。在四种布局和三种语言下检查夹内物品、可存物品与满包时的禁用。检查过期请求、重试、挂坠剧情和交换旧饰品。击杀携带者后，另两位玩家分别清点遗体和拾取落地物品，验证奖励次数、体力上限、实例参数和购物扣费。最后检查第 23 至 25 具遗体的奖励。用 `DTS_CASE=browser/pouch` [实际点击存取](../tests/browser/pouch.mjs)，检查宽 320 至 1,440 像素的五个画面、长英文物品名和切换繁中后取回。

### 湾城建设与赐福

- `DTS_CASE=database/city-run` 从[普通账号](../tests/integration/city-run.mjs)和零切糕起步。用测试时钟累计离线生产，用固定的随机序列取得建材。覆盖每日首次免费、仓库满、切糕每日上限、四档扩建、五座奇观、临水与靠山约束、成就 661 至 664。共钻探 60 次、合并 36 次、育成 4 次，核对两处遗传部位、保留的天赋、三代晋升、共鸣副色和三语城建画面。模拟时间与掉落用于复现指定路径，不代表普通玩家所需天数。
- 重启前后读取同一城市图片，要求 PNG 字节一致，未改建时图像版本也不改变。`DTS_CASE=database/store` 另检查事务回滚不会替换原图。两份赐福排队后，以“伴生火苗”头衔进入主房，只消耗队首一份。核对生命探测器、枪械熟练度、现金、随行种火外观。第六步重启，第十二步只各修补一次武器和防具。检查三语录像中的触发次数。
- `DTS_CASE=browser/build` 运行[实际客户端](../tests/browser/build.mjs)，让深层十连钻探的第一份成功响应在到达浏览器前丢失。重试应沿用请求编号，奖励列表、切糕余额与第一次结果一致。随后从界面完成部署、指派、更名和育成，换语言重新读取。

### 种火和任务面板

- `DTS_CASE=database/farewell` 运行[三名玩家的七封请柬](../tests/integration/farewell.mjs)。设置测试时间和所在地点，降低敌人生命，使用正常指令拿工具、作战、压制再生擒、定位、沿灯照亮的四个检查点逐处探索、捐赠装备和告别。在波次切换时检查鹅群受伤、驻守 149 和 150 秒的差别。另检查个人重做、热区刷新、重复申请、换掉待捐装备和重启后再次领通票。一名玩家用七项温柔完成换到一张通票。另一名玩家分别提前打倒首领、击退六名袭击者、打倒已经制服的目标、使用诱饵、在无灯时击破三个敌人、只交电池、错过告别。用七项普通完成再领取一张通票，检查两人进度各自保留。
- `DTS_CASE=database/commissions` 检查[踏雪的七项私人委托](../tests/integration/commissions.mjs)。空场搜索、拒绝及五步冷却走正式流程，选定后续分支时使用原版的 QUEST 调试终端。测试调整禁区轮次、位置、属性及目标生命，用实际操作验证护送分担、攻击力 299 和 300、花束安抚、实验体 201 和 200 生命、眼镜补发、糖果合并、三轮应援以及他人抢杀后重接。重启后再核对七项记录，并逐件使用七份奖励，检查相应装备的改造结果。

- `DTS_CASE=database/fireseeds` 运行[种火实战流程](../tests/integration/fireseeds.mjs)。预置社团、技能、可收纳的尸体和目标物品，验证六个槽位、培育和采撷、收纳、强化、同行、隐匿、索敌、探物、领取和重启。分别检查目标防御 10000 和 10001 的结果。
- `DTS_CASE=browser/fireseeds` 检查[种火界面](../tests/browser/fireseeds.mjs)的三项选择、网络延迟下的保存顺序、部署与强化。检查窄屏上各项状态是否可见。
- `DTS_CASE=browser/quest-panel` 检查[侧栏](../tests/browser/quest-panel.mjs)的七项任务、登录限制、未读记录、录像帧和当前机体归属。用两次读取之间的数据库状态确认只读行为。

### 聊天、幸存者和赞助

- `DTS_CASE=database/chat` 使用[四个独立会话](../tests/integration/chat.mjs)检查公共频道、队伍归属、退队、公告权限和服务器重启，确认不会因为客户端提交的队名转发队内消息，也不会把聊天录成游戏画面。
- `DTS_CASE=browser/chat` 运行[实际频道测试](../tests/browser/chat.mjs)。验证四种外观、新闻与聊天切换、表情，以及提交后丢失响应时保留草稿和安全重试。
- `DTS_CASE=source/embers` 运行[种火数据道具](../tests/reference/embers.mjs)的 1,452 组原版对照。四种用途、五种纯度、三个物品位、三种剩余次数，检查生命、体力、六系熟练度、防御、累计增量、余烬和完整道具记录。36 组仅恢复体力的场景会额外核对三语提示。
- `DTS_CASE=source/pools` 用[分奖对照](../tests/reference/pools.mjs)将 630 组相同输入交给原版 PHP 和新规则。其中 24 组先保存休场状态，再结算。逐项比较每名玩家的余额变动、分奖明细和奖池文字。包含投注精度导致相差 1 切糕的实例。
- `DTS_CASE=source/skies` 运行[原版天气与复活对照](../tests/reference/skies.mjs)。10,556 组覆盖光玉雨 23 个时刻、发起者和对手视角、普通及追击先制、全部 100 种复活骰点、头部破坏、歌曲免死优先级、奥罗拉和无天气。核对骰面、生命和体力、双方状态、新闻参数与简体战报。极光下保留原版判定，普通玩家摇到 0 至 10、NPC 摇到 0 或 1 都能复活。先制时钟修正见[差异说明](differences.md)。
- `DTS_CASE=database/orbs` 用[两个玩家实测苦雨](../tests/integration/orbs.mjs)。从技能页发动，核对 100 点歌魂消耗、禁止重复发动、七次行动共 28 次摇点、角色状态与计时重启。第 420、421、600、601 秒各有断言，检查光玉雨只结束一次。
- `DTS_CASE=database/buttons` 用[六个账户](../tests/integration/buttons.mjs)检查控制台按钮在 0、74、75、94、95、99 点的表现。把按钮带进包裹后，分别触发失效、爆炸和核爆结局，再次核实两个断线重试只执行一次。
- `DTS_CASE=database/idle` 运行[主房无人操作结算](../tests/integration/idle.mjs)，用七个账号、九具身体，检查 1,200 秒边界、分体活动、睡眠、湾城豁免和第二轮清退。核对六条离场消息、胜者档案、首胜成就与七份账户流水。另用 [rooms](../tests/integration/rooms.mjs) 检查 AN:OTHER、FLASH 和电梯的独立结算。
- `DTS_CASE=database/polyhedron` 运行[群青多面体召唤](../tests/integration/polyhedron.mjs)，检查跨重启位置、新闻、死亡目标、无目标时不消耗道具。另用[批量写入测试](../tests/projection.test.mjs)防止更改错行，覆盖纯数字名和带引号的值。
- `DTS_CASE=database/wagers` 运行[五账号投注与结算](../tests/integration/wagers.mjs)，检查自押、追加、重复提交、拒绝改押、落选、旁观者、轮椅减半和胜者分成。关服再开，核对余额、参战次数与三语版上局明细。
- `DTS_CASE=database/odds` 运行[真实投注](../tests/integration/odds.mjs)，用原版 PHP 与 MariaDB 连续五次下注后的数据库记录作为对照点。再检查首禁前第 599 和 600 秒、个人累计 1000 切糕、奖池 7999 和 8000 切糕、非法对象与重启。
- `DTS_CASE=database/courier` 运行[三名玩家的快递流程](../tests/integration/courier.mjs)。在隔离区域预置收件人，通过正常搜索收件。另一单预置第三名玩家与剩余 1 点生命的快递员遭遇，提交战斗指令。检查余额、库存、重复提交、同时下注、运输名额和三种新闻。
- `DTS_CASE=browser/survivors` 用[幸存者界面](../tests/browser/survivors.mjs)查看列表、选择商品、切换排名范围、发货和下注。在四种外观、三种语言下分别核对整单报价、选项、全表字段、余额和支持者统计。

### 双人战斗

- `DTS_CASE=database/mods` 检查[社团特殊指令](../tests/integration/mods.mjs)。按原表 50 行逐一核对切换后的武器、类别、效果、耐久和属性。另测两种附加属性、陷阱、验毒、改造条件和 X 按钮取消、确认、重复请求与重启。
- `DTS_CASE=source/bosses` 在[独立 PHP 进程](../tests/reference/bosses.php)中执行原版特殊战斗函数，对照[新服](../tests/reference/bosses.mjs)的返回值、双方状态、指定骰点、下一次随机数、地图陷阱和去排版后的简中提示。2,193 组包括红暮的六种武器及护盾、蓝凝的陷阱、米娜的四段判定及 64 种库存组合、白神的三个阶段、百命猫、笼中鸟、拉姆、迷你蜂与熊装成就。米娜的附加参数按[差异说明](differences.md)单独比较。原版报告两处未定义的局部变量，分别在笼中鸟跳过战斗和拉姆攻击的分支，保留其实际结算。
- `DTS_CASE=database/encounters` 运行[实际增援战](../tests/integration/encounters.mjs)。用增援函数生成八位对手，检查笼中鸟连续三次突破与变身、百命猫等级、蓝凝三种陷阱、米娜转移六件同名物品、拉姆击碎护甲、迷你蜂状态、白神报应点数及红暮撤离。按视野记忆重新接战，检查重启后的状态和新闻。
- `DTS_CASE=database/gunnery` 检查[咆哮和穿杨](../tests/integration/gunnery.mjs)。分别选择两条路线，低等级和持刀时尝试重选，重启后再次使用同一个请求编号。比较 14 与 15 级、有无子弹、怒气差一点和刚好足够的客户端可选项，再实际开火。`DTS_CASE=browser/gunnery` 在[四套界面](../tests/browser/gunnery.mjs)上点击真实按钮，包括 360 像素英文与 393 像素繁体。验证锁定条件不遮挡说明、没有重复按钮，刷新后保留选择。
- `DTS_CASE=database/party` 运行[十一人组队](../tests/integration/party.mjs)。检查体力边界、重名、已有队伍、带前导零的口令、两人争最后一个名额、退队后递补、重启恢复、三语新闻与名单。只有实际加入者扣费，公开页面不显示口令。
- `DTS_CASE=database/teammates` 从[实际组队](../tests/integration/teammates.mjs)开始，检查视野内自然发现、三语队友面板、重启后赠送与留言，核对双方背包、接收记录及新闻。满包、诅咒、幻影器物、退队、死亡、离开、跨地图组或无效格都不能赠送。`DTS_CASE=browser/teammates` 在[同一次相遇](../tests/browser/teammates.mjs)中，从英文窄屏切到繁体移动版，再切到简中经典版。检查长物品名、数值和留言，核实只发出一次搜寻和一次赠送。
- `DTS_CASE=database/wards` 运行[护符与电子干涉](../tests/integration/wards.mjs)。两名玩家分别持有贴符、干涉天赋，测试未持有、体力差一点、重启重试、两层护符、冷却第 119 和 120 秒，以及伤害被挡住时不能附加干涉。核对干涉的 29／30、雷达的 69／70 边界，分别在第 29 和 30 秒使用设备。

### 物品、地图和派生效果

- `DTS_CASE=source/objects` 核对[物品和角色标识](../tests/reference/objects.mjs)，逐个验证 80 种特征以及前缀位置。另与 PHP 逐一比较合成材料、名称片段、技能与电梯楼层主题和任务的匹配。测试还检查同形文字不能冒充已登记的物品。
- `DTS_CASE=source/dragon` 将[真实取物函数](../tests/reference/dragon.php)与[新服](../tests/reference/dragon.mjs)按相同随机种子对照 4,096 次。比较 16 种物品类别、同名不同参数、查询游标与后续随机数。`DTS_CASE=database/lineages` 再让龙族角色实际搜齐同一地点的五件物品，跨重启核对序号。
- `DTS_CASE=source/locations` 用[原函数](../tests/reference/locations.php)对照[35 个地点](../tests/reference/locations.mjs)在普通房、2009、2011、298SP4 与全随机版中的 20,338 组事件。核对武器熟练度、生命上限、报应点数变化、后续随机数、新闻、死亡回调、简中原文与英繁输出。对照程序固定头盔与报应回调，实战另测。
- `DTS_CASE=source/novelties` 由[原版函数](../tests/reference/novelties.php)与[新服](../tests/reference/novelties.mjs)对照 2,260 组结果。包括 1,024 组八面体旋转、516 组妙妙箱、歌单效果、人生重来炮和玩笑按钮。检查道具、角色、下一次随机数、新闻和地图写入参数。对 26 个重来炮失败分支，先验证原版重复发射，再单独核对新行为。`DTS_CASE=database/novelties` 在[实际地图](../tests/integration/novelties.mjs)走七个物品位置和第八种丢弃旋转、变形、掉落、参数清理、自爆与重启。

### 停梯、闪回与镜像

- `DTS_CASE=source/lift-calls` 让[原版时钟和移植版](../tests/reference/lift-calls.mjs)跑四个楼层、两种队列、每秒一次的 16 个呼叫时点。108 条正常路径在三个观察点的路线、位置、保护和预算一致。原版有 20 条在关门时丢失呼叫，新版都只接一次。

- `DTS_CASE=core/flash` 对照[六类死亡报告](../tests/integration/flash.mjs)和 18 组死因，包括同名角色、重复死亡、普通事件和特殊按钮。另查 18 组储存格式与内存格式的敌我判定。`DTS_CASE=database/flash-recovery` 让[实际账号](../tests/integration/flash-recovery.mjs)触发按钮事故、主动回溯、技能找回和无损保留。核对失去 37 点攻击和 11 点殴系熟练度后分别返还 27 与 8，恢复装备参数，验证背包已满、寄存物重排、跨语言、重启和领取重试。

- `DTS_CASE=^database/flash-(journey|trial)$` 用[两次从头开始的旅程](../tests/integration/flash-journey.mjs)核对普通与困难路线。各用一个空库，正常建房和加入，固定时间和随机流。全程不写入测试装备、属性、战斗目标或敌人坐标。按页面按钮选择目的地，首次伏击后回溯、保留武器、扫荡、买装备、培养乔乔、击败红暮，再选择印章。侦察同一地点有多个敌人时需要实际撤回再赶往。搜刮三名执行官，核对卡片属性并合成钥匙，打完门前战斗。逐屏检查英文输出，重启后再次核对三语结局和账号结算。
- `DTS_CASE=database/flash-endings` 创建[五名独立玩家的闪回房间](../tests/integration/flash-endings.mjs)，用准备好的物品与最终战属性核对 FL1、FL2、两个 FL4 分支及 FL5 的三语故事、局末新闻编号、积分、切糕、战绩、成就和头衔。困难场的同伴基础加成与原版测试相同，再实际投喂、牵制、出击。将服务重启并逐一重发最后一次操作，检查回包与入账。另由下方时限测试核对 FL3。
- `DTS_CASE=database/another-run` 让[三个账号控制五个角色](../tests/integration/another-run.mjs)。在场上捡枪和短剑，核实未操控的持枪角色依射程先开火，两方各收到同一场交战记录。邀请双控玩家，转交现金和用过的枪并重新装备，检查身份、弹药、磨损不变。在金龙通讯社探索到卫星电话，第二具身体尝试黑入失败，回到集市后交给第一具身体。重启后使用第一具身体的机会触发异常终止。四具获胜身体分别留下镜像，两位获胜玩家各得一次 10 切糕参与奖和 300 切糕成就奖，第三位只得参与奖。
- `DTS_CASE=database/rooms` 在[同服多房间](../tests/integration/rooms.mjs)逐秒检查 AN:OTHER 的禁区预警、两名镜像获胜、FLASH 一小时时限和电梯末班铃。分别用三个账号和三种语言请求结束页。确认胜者、FL3 与电梯记录各自归属正确，重启后不重复支付。
- `DTS_CASE=^database/lift-(dream|up|down)$` 用[新账号](../tests/integration/lift-run.mjs)在主房取得开房费。单人到地下八层答完三题，核对字典残页、脱出奖励 12 和成就。两条双人路线分别从七层、地下八层发起提案，在剩余一秒时复核投票。反对者脱出得 10，同行者应对异象、选择九次馈赠，到地上或地下三十四层。抵达不直接算作探索，实际走到第二个地点才计入深度。无尽层数分别为 27、26，结算基础奖励均为 30。
- 这三场还检查五份个人录像。提案、选择馈赠时重启，复核选项不变。长局结束前主房先结算，占用了原定的名人堂局号。检查两人的录像仍使用各自入场时的编号，列表局号与最终名人堂一致。先行脱出者不能提前公开。重复刷新同一异象、三语阅读结局、重启后再读都不能增加相同画面。用奖励明细和独立账户余额检查重复入账。
- `DTS_CASE=browser/ELEVATOR-vote` 走[真实浏览器轮询](../tests/browser/lift-vote.mjs)。在投票楼层触发窥视者，检查四种外观、三种语言下按钮的可用性和锁门原因。乘客回应异象后通过正常投票发起无尽，再改选离开，查看自己的结算页。
- `DTS_CASE=database/lift-rescue` 在[双人电梯房](../tests/integration/lift-rescue.mjs)复查轿厢免伤与中毒、重生笔记、密码手册、屏保和过期蓝图。连续致命伤先扣两次重生，再扣一次基础复活，均回到电梯口。第四次行程结束，另一名乘客仍可继续到三楼脱出。两人分别复查离场按钮、三语记录、成就、奖励和重启。`DTS_CASE=browser/ELEVATOR` 在[实际界面](../tests/browser/rooms.mjs)提前离场并直接点进记录页。

- `DTS_CASE=database/lift-floors` 让[双人房](../tests/integration/lift-floors.mjs)依次走过画框、门锁和广播。两人分别用时间和钥匙开门，七层投票后一人离场，另一人到 34 层，逐项领取九次馈赠。检查跨语言与重启后的选项、旧请求、候梯、口哨字形、错答扣时及奖励防重领。

- `DTS_CASE=database/lift-trades` 运行[两人电梯房](../tests/integration/lift-trades.mjs)。验证商人库存、折扣、重启后保管箱、双人交易、强化等级和蓝图。四种特殊掉落经击杀钩子生成，镜像不会留下复制装备。检查错误日志报价 120、伪造同名文字按普通物品估价、失效报价和重复提交，最后让两名乘客接触敌对行商。

### 补给、物品和背包

- `DTS_CASE=database/consumables` 运行[补给品](../tests/integration/consumables.mjs)。验证六种恢复道具、歌魂槽废除及丁香额外歌魂的 17／18／20 点、恢复上限和有限堆叠耗尽。配置未在常规战场投放的 RP 回复设备，验证报应清零、物品保留。再逐行抽取浮☆云和调试箱奖品，核对属性、复合参数、新闻和重启状态。
- `DTS_CASE=database/loot` 运行[战利品和安全箱](../tests/integration/loot.mjs)。从实际社员卡入社，在三个语言版本逐项核对网页与客户端可选物品、技能和退回，使用客户端拾取副武器。随后存入、转移安全箱、重启重试、付费取出，核对参数和权限，区分分解与傀儡的元素变化、归属和新闻。再检查置入时的目标、同名物品替换、取消、重启和怒气不足，以及抡起尸体的费用、效果和耐久。
- `DTS_CASE=source/dice` 运行[原版投掷对照](../tests/reference/dice.mjs)。在临时 PHP 目录中只替换骰子取随机整数的来源，给两端相同输入。比较七种骰子的 896 组结算和御神签的 540 组结果，包括幸运修正、梦之数值、角色与物品、地图抽取顺序、下一次伪随机数和三语输出。`DTS_CASE=database/dice` 用[真实数据库](../tests/integration/dice.mjs)验证六件及以下的边界、跨区抽取、地面库存、参数归属、骰子破损和重启。
- `DTS_CASE=source/arrows` 将[576 组弓与箭](../tests/reference/arrows.mjs)交给原版 PHP。核查原版手动路径未改变持有人，再用有效的战斗搭箭路径核对新服手动与自动的全部状态和简中提示。`DTS_CASE=database/archery` 在[双人实战](../tests/integration/archery.mjs)验证更换箭种、重启后同一请求的重试、退回的箭与原堆叠合并、未收起的拾取物、自动选择第一组箭、攻击后移除箭矢属性及无技能者的行为。
- `DTS_CASE=database/traits` 检查[代码片段](../tests/integration/traits.mjs)的四种提取、发现字段的顺序、体力和生命代偿、属性去重、合并及献祭。将三种语言的名称全部改写后再试一次，确认第七次发现仍可触发。[界面测试](../tests/browser/traits.mjs)可用 `DTS_CASE=browser/traits` 单独运行，覆盖同名材料、手机小屏、更换语言、返回和库存变化。
- `DTS_CASE=database/backpack` 验证[背包和地图](../tests/integration/backpack.mjs)。从中间取出一件物品后重启，检查剩余物品的独立编号和附加参数。检验容量减少、诅咒、灵魂绑定、幻影器物和备用背包，最后丢弃背包并在同一区域重新搜索、拾取和重启。`DTS_CASE=browser/backpack` 在[实际菜单](../tests/browser/backpack.mjs)中点选相同名称的物品、切换三种语言和三套外观，再更改袋内物品使旧选择失效。
- `DTS_CASE=database/rivals` 运行[三账号测试](../tests/integration/rivals.mjs)，检查约战的资金门槛、双方回应和饰品状态，以及真伪笔记的使用、头像和性别、公告、失效、消耗及重复写入。

### 战斗画面和对战过程

- `DTS_CASE=browser/counters` 在[六种布局与语言组合](../tests/browser/counters.mjs)下同时展示存活人数、报应点数、梦之数值和两项骰数，通过原表单请求更新并逐项核对。
- `DTS_CASE=browser/duel` 让[两名玩家](../tests/browser/duel.mjs)分别用英文通用版和繁中移动版，操作搜索、「解牛」、战后确认和搜尸。双方可看到各自的战报、喊话和遗言。阵亡者再用英文经典版查看死因。检查双方录像分离及未公开帧的访问权限。
- 用 `DTS_CASE=database/duel-flow` 运行[双人交战](../tests/integration/duel-flow.mjs)。从真实入场开始，在同一地点放置两位玩家，调整属性和装备，移走当地其他角色、物品和陷阱。测试固定两路骰子和指令间隔，遭遇、先手、反击、技能消耗、死亡判定、新闻和拾取全走正式服务。分别以三种语言回看两人的战报，确认重启后再次提交拾取只拿到一件物品。第三位玩家随后用繁中选择目标，切换英文追踪公开击杀位置。
- 用 `DTS_CASE=database/impact-flow` 运行[渗透与冰心](../tests/integration/impact-flow.mjs)。分别改变攻击者的中毒状态和防守方的被动技能。核对三类补给与普通武器、重启后的异常状态、三语物品数据、实际食用伤害、下毒者和新闻。第二次重启后重提相同的食用请求，确认不会再扣一份。
- 用 `DTS_CASE=database/duels` 检查[属性与反击](../tests/integration/duels.mjs)。用 `DTS_CASE=source/combat` 比较[原版和新服](../tests/reference/combat.mjs)的伤害阶段、资源和下一次掷骰。战斗时出现的“你”由观察者身份决定，账号昵称恰好叫 You 时仍当作玩家名。见[语句测试](../tests/events.test.ts)。

### 休息和梦境

用 `DTS_CASE=database/sleep` 在[实际房间](../tests/integration/sleep.mjs)中开始睡眠、治疗和静养。重启后按四种外观、三种语言重新载入，检查 29 秒和接续 1 秒的体力、治疗姿态加成、两段 90 秒的医院静养，以及两次 450 秒睡眠中出现的 15 条和 16 条线索。确认额外 NPC 在重启后仍在场。

用 `DTS_CASE=database/first-aid` 在[实际房间](../tests/integration/first-aid.mjs)进行 27 步操作。分别以 50 和 51 点体力包扎，200 和 201 点体力快速包扎或治疗异常。穿上白衣、护士帽、针筒后依次验证免费次数、体力和白衣耐久的消耗。把五项异常逆序写入，再逐次核对注射顺序、中毒和灼烧来源清理、最后一针恢复空手和白衣耗尽后技能失效。

### 陷阱和投毒

- `DTS_CASE=database/hazards` 在[三名玩家的对局](../tests/integration/hazards.mjs)中预置背包和空场地。两枚陷阱的效力分别为 79 和 80，先拿门槛 80 的探雷器排两次，再用门槛 79 的排一次。检查命中和落空的最后一次提示。另走投毒、净化、赠送和进食，核对 51 点乘 1.5 取整为 77、203 点乘 2 为 406。重启后同一份进食请求同时发两次，只扣一份食物。最后一名角色探索踩雷，检查两次击杀、存活人数、新闻和三语私信。

### 天赋种族和机体

- `DTS_CASE=database/lineages` 验证[妖精、龙和鱼](../tests/integration/lineages.mjs)使用种族专用装备和变现按钮的条件。测试房移空两地的物品、NPC 与陷阱，连续移动六次，原地探索后再移动。记录的八次体力消耗应为 15、13、11、8、6、6、15、15。
- `DTS_CASE=^database/(machines|shutdown)$` 用[三个账号六具机体](../tests/integration/machines.mjs)检查部署需要的 19 和 20 点边界，跨语言切换、等待 29 和 30 秒、重复提交、交战限制、分体被毁后紧急接回、主机体死亡后同步停机和重启。分别验证仅剩一名玩家与全灭的优胜记录。测试直接设定天赋解锁、技能点、死斗阶段和地点，计时器完成禁区预警、死亡和最终结算。
- 第一次关闭禁区后，应有两名玩家仍然存活、三具机体已经损毁。直接身处禁区的机体记录预定关闭时刻。跟随主机体停机的分体记录实际执行时刻。第二次关闭后，房间即时统计重置，胜者快照仍应显示三名参战者。

### 多人房间的连续操作

- `DTS_CASE=database/lobby` 检查[开房和加入](../tests/integration/lobby.mjs)。验证三语、12 种规则、代币不足、重复提交、房主转交、无权限解散和过期房号。用 `DTS_CASE=browser/lobby` 运行[双人界面测试](../tests/browser/lobby.mjs)，检查列表按需载入、刷新、键盘返回、转交权限和建造、卡牌两个入口的跳转。
- `DTS_CASE=database/card-replay` 对照[两份私有录像](../tests/integration/card-replay.mjs)，检查起手、弃牌、认输、独立公开、删除和单人练习。`DTS_CASE=database/card-duel` 在[三位牌手的房间](../tests/integration/card-duel.mjs)预置收藏、固定洗牌顺序和时钟。双方从正常组牌开始，经过盖牌、能量卡、伏击翻开、重连、交替结束回合和第八回合的胜负结算。再用战利品组牌，让第三人挑战残影，验证重启和同号重开时两种不同的借卡结果。
- `DTS_CASE=browser/table` 用[两个独立浏览器会话](../tests/browser/table.mjs)和测试用时钟，验证两种语言、两种牌桌的教学、组牌、邀请、表情和三个手动回合。检验手牌隔离、两人分别结束回合、重连、双方离线后的自动行动和胜负结算，再核实双方的私有录像和结算次数。测试把服务端时间推进两小时，不需要等候真实的两小时。

- `DTS_CASE=source/blessings` 将[莱卡的 47 个合法祝福组合](../tests/reference/blessings.mjs)两两对阵，依次跑五组状态，共 11,045 次。对照原版 PHP 的属性加减、先手、双方伤害、免伤、交战结束、移动或搜索结果、中文日志和下一次随机数。包括零生命、临界体力、祝福失效、NPC 对手、行动失败和 11 种武器代号。
- `DTS_CASE=source/boons` 对照[行动前快照与行动后结算](../tests/reference/boons.mjs)。47 个组合、15 种指令和 6 组边界状态逐项比较，共 4,230 次。覆盖耐久还原、消耗品、装备强化、研读、战斗、休息、演唱、坐标广播和破戒。另查六个自定义名字，保证采用强化工具的译名不能获得强化加成。
- `DTS_CASE=core/laika` 对照 [9 种属性的 27 个门槛](../tests/integration/laika.mjs)，每档分别支付、拒付。单次行动跨过多档时，说明列出最高一档，拒付按钮显示实际回退到的最低一档。
- `DTS_CASE=database/star-price` 在[双人房](../tests/integration/star-price.mjs)逐件拾取 19 种重要物品，验证抵税、拒付、叠放数量、跨多个门槛和公理食相祝福的保护。另测五种同编号物品摆放顺序和叠放情况，在拒付前重启，逐格检查余量、效力和附加参数。签下三种不同税契，核对每次行动的消耗、菜单暂停、重启和到期。两人同地时验证歌曲对演唱者和听众的不同收益，听众还能用三种语言查看星标新闻。
- `DTS_CASE=database/kill-price` 在[击杀触发征税时](../tests/integration/kill-price.mjs)让第二位玩家搜索遗体，分别在复活前后尝试领取物品，验证绑定装备消失和还原、普通物品的唯一性、死亡人数、战前属性和计价进度。另测选择交付数值后重启，重新搜索并拾取剩余物品。
- `DTS_CASE=database/axiom-run` 用[新账号](../tests/integration/axiom-run.mjs)从主房结算取得开房费，在莱卡房依次完成筹款、两次读书、购买心火、拾取两台移动 PC、一败一成解除禁区、击倒满血红暮、用六尊雕像合成催泪弹、使用挑战者之印、击败三名执行官、合成并使用解除钥匙。第 232 次操作在支付击杀代价后重新搜索遗体，第 236 次在发现敌人后先回答祝福。核对 13 次支付、三处齿轮检查点、六项成就、路线登记和重启后重复请求。房内 242 次指令，另有入场画面和结局各一帧，核对 244 帧中的战斗、最后一件道具及三语片尾。测试只指定时间和随机流，未直接改写角色和掉落。学园事件连续命中 140 次用于稳定复现分支，通关时长不能用来估算玩家的正常进度。
- `DTS_CASE=database/axiom` 使用[六名玩家](../tests/integration/axiom.mjs)从大厅读取房间、支付开房费和入场。先让五名队友绑定 250 预算，再由后加入的玩家独立触发 150 预算。检查离队后绑定、三名执行官的实际战斗、各阶段侵蚀阈值、九页对话和重启恢复。为稳定命中检查点，测试预设执行官生命和玩家攻击力。
- `DTS_CASE=database/raid-seal` 覆盖[物资与封印路线](../tests/integration/raid-seal.mjs)。把地图已有物资交给收集者，用正式指令折跃、投料、寻找和部署部件。检查超额投料、携带部件撤离后重投、撤离成绩、同 IP 限制和胜利名单。其中一件已部署、另一件被携带时，把第三件放在同一地点，[分别模拟清场](../tests/integration/raid-parts.mjs)。按是否由携带者触发、是否摧毁部件和是否保留遗体组合成八种情况，核对已部署、地面和身上三处的总数，以及 14 次重投的地点与三语提示。各组回滚后，继续走完原路线。
- `DTS_CASE=database/raid-bird` 验证[四人对局](../tests/integration/raid-bird.mjs)的前九次有效操作、第十次出现、充能、圣域驱散、禁用信标、步行撤离、清场和直接命中的不同处理。预置角色位置、宝物、演唱进度和遭遇对象，行动计数、首领追踪、伤害和结算都由游戏计算。从清场后的现场[分别复查](../tests/integration/raid-corpses.mjs)玩家和 NPC 遗体的四种保留组合。常规和连斗阶段分别尝试仅有分数、仅有寄存物、两者均有和已领取的遗体，核对首次搜索、三语重载与客户端领取选项。两人对同一本遗体账本同时提交请求并在重启后各重试一次。另有[账本竞争测试](../tests/ledger.test.mjs)在读写之间修改状态，检查一方更新失败时另一方能否原样保留。
- `DTS_CASE=database/vanity` 用[第二名玩家](../tests/integration/vanity.mjs)核对腹语的六个选项、串频和涂鸦覆盖，核查装死的次数、消息与存活统计，以及冠名印记和广播。测试直接授予技能，并把指定选项经过与正式命令相同的输入转换后送入规则。
- `DTS_CASE=units` 也包含[声响和人称测试](../tests/events.test.ts)。对每份声响表逐首核对三种语言里秒和分钟两个版本，覆盖没有相应条目的历史模式。

### 特殊房间、剧情与危险警报

- `DTS_CASE=source/wounds` 用[原版 PHP](../tests/reference/wounds.php)和[移植版](../tests/reference/wounds.mjs)逐组比较主房、五个怀旧版本、莱卡和笼中鸟的 2,592 组致伤结果。覆盖九种武器、六组命中数、无防具、全套防具、部分防具、已有伤势、累计磨损和护盾。对照实际状态串、命中部位、耐久和下一个随机数，并检查三语战报。
- `DTS_CASE=^database/history-` 通过[五种双人怀旧房](../tests/integration/history-run.mjs)逐局核对。空账号先在主房取得切糕，支付 1 或 5 切糕后从大厅开房。实走首次移动、按战斗面板攻击、拾取、第一轮禁区后重启、连斗和结算。核对 PHP 首次移动前后空名角色的类型和数量。全随机房另验改写目的地、落水扣除 40 体力、命中升级、拾取重抽、战果及双方三语录像。2011 的无人生还另见[差异说明](differences.md)。
- `DTS_CASE=core/heritage` 运行[五种怀旧房](../tests/integration/heritage.mjs)。从大厅建房并加入两名玩家，检查开局 NPC、地面物品、商店库存行数、初始属性、头衔装备、三语与四种界面、首次移动消耗、预警和第一轮禁区。基准库存取自隔离的原版 PHP 服务，统计 NPC 时扣除实测入场的玩家。
- `DTS_CASE=^browser/(ACBRA_2009|ACDTS_2011|ACDTS_298SP4|ACDTS_298SP4_AR|YELLOWKNIFE)$` 用浏览器检查[怀旧房间](../tests/browser/rooms.mjs)的专用头像切换、开场翻页、界面与语言切换，用正式指令移动、处理遭遇和搜索。
- `DTS_CASE=source/retro` 比较[全随机脚本](../tests/reference/retro.mjs)与原版 PHP 的 1280 组同种子结果。以 172 条基础配方作为固定输入，同时覆盖资源表已经载入和首次载入、不同调用顺序、堆叠与无限耐久、移动与禁区、NPC 位置和数值，并比较下一次随机数。实际房间内新增的自定义配方不在这组固定输入中。
- `DTS_CASE=^browser/(FLASH|LAIKAADVENT|RAIDCAGEDBIRD)$` 用[实际房间](../tests/browser/rooms.mjs)检查入场、开场、移动、拾取或撤退以及搜索，覆盖不同语种、外观和屏宽。FLASH 的 80 个画面还包括主动回溯、复苏、选择保留属性、打开任务页与查看下一次崩坏。窄屏检查乔乔的头像会避开任务页，关闭后重新出现。
- `DTS_CASE=^browser/(LAIKAADVENT|RAIDCAGEDBIRD)-events$` 用[独立房间](../tests/browser/story-state.mjs)预置稀有状态，随后通过正常界面和登录接口提交指令。检查莱卡两段不可跳过的提示、支付与拒付、接受祝福、重抽与跳过，以及 19 次无效操作。另在 13 种遭遇里选择祝福，分别检查同地点、移动、切换视界、跨地区组、死亡、复活、离队与入队时的菜单和目标。笼中鸟的 15 组检查要求同区蓄力警告在第一屏可见，核对一次和三次行动的措辞、普通近距警报和离区消失。
- `DTS_CASE=core/raid-materials` 对照[两套物资查询](../tests/integration/raid-materials.mjs)。在两个独立、随机种子相同的房间里，分别全表扫描和按物品标识查询。11 组案例逐条比较前三处信号、评分并列时的顺序、物资补投、禁区、背包、已解禁和同一回合内的库存变化。

### 跨语言输入和像素字体

- `DTS_CASE=database/sightings` 在[六账号对局](../tests/integration/sightings.mjs)里固定事件骰并用猫步隔开 AI 抢先遭遇。验证头衔技能与安全帽耐久、报应 45 和 46 的钱包分界、体力下限、改写之歌保护、背德放大前后致命时的翻滚保护。分别复验坠机、三类丝带和普通伤害致死的新闻、遗言与人数变更，重启后再次核对。死亡后不应继续掷陷阱骰。
- `DTS_CASE=database/hunt` 用[两名玩家的遭遇](../tests/integration/hunt.mjs)验证低生命时手动选择撤离、有优势时仅发起一次普通攻击、视野内再次关注、换语言并重启后按两分钟目击追踪。再检查公开死亡消息与广播配对、四次击杀触发整备避险、十次搜索未果换区和优先消耗小份补给。
- `DTS_CASE=database/navigation` 在[三账号主房](../tests/integration/navigation.mjs)以三种语言选择同一个配方。直接入场取得六种辅助和使用六本书分别验证，检查战力、复盘、导航、追猎、暂停后的折扣和重启。蓝、黄方块合成 1 个绿宝石方块，红、蓝宝石方块合成 2 个。还要试搜 13 种隐藏目标，核对首取免费、再存 20 和再取 220 的金额。
- `DTS_CASE=browser/assists` 使用[辅助面板](../tests/browser/assists.mjs)，从英文输入一部分物品名，到选择配方后切换语言。打开复盘、设置及取消追猎，核对四种外观、320 像素窄屏，以及残响兵器和超臆想时空的改名操作。
- `DTS_CASE=database/nametags` 使用[八名角色](../tests/integration/nametags.mjs)验证残响兵器和超臆想时空。包括不可用槽位、同名输入、六个受限制的名字、重复提交、队友转交、重启和结算后的展柜。检查仿制品不能替代真品解锁收藏。
- `DTS_CASE=browser/guide` 打开[整本手册](../tests/browser/guide.mjs)，检查三种语言、四种外观、四种屏宽、浏览器页内查找、跳转、技能说明和 NPC 图鉴弹窗。在首屏暂缓载入 123 张头像，再滚动到目标，确认普通头像与弹窗头像都能解码。对离屏表格补做一次完整排版，以检查原文残留。
- `DTS_CASE=browser/play-draft` 使用[同一名玩家](../tests/browser/play-draft.mjs)通过真实的语言和外观选择器切换，检查合成材料、元素投料及效耐比例、整理选项、技能数量、组队与聊天。测试期间只应发出玩家主动打开菜单的四条游戏指令。切换时不应自动合成、升级、发送聊天或提交队伍密码。
- `DTS_CASE=browser/(shortcuts|hints)` 用[键盘测试](../tests/browser/shortcuts.mjs)检查三种语言下的拾取、使用、提炼和丢弃，在四种外观下验证选择框、输入法和对话框不会误触。[触屏测试](../tests/browser/hints.mjs)核对按钮长按不会提交、短按只提交一次，同时检查 18 行材料地点提示可滚动阅读。
- `DTS_CASE=browser/drops` 核对[图鉴筛选](../tests/browser/drops.mjs)在不同语言与外观下的地点、阶段、物品名和重置。`DTS_CASE=core/guide` 对照[各规则的掉落表](../tests/integration/guide.mjs)，检查三种语言的条目与地点数量，包括无掉落的房间。
- 字体分片文件已随仓库提供。开发时如需按新词表调整常用字范围，可在安装了 fonttools、brotli 的环境中用 `python tools/port/fonts.py --outlines` 重建并逐字比较三个字号的轮廓、行距、字面宽度和字符覆盖。开服和日常改词不需要这个步骤。

- `DTS_CASE=^database/raid-(run|seal|bird)$` 分三组核对平息笼中鸟。[普通账户实战](../tests/integration/raid-run.mjs)从零切糕开始，开房被拒后参加主房，随禁区推进完成结算。重启后申请两次开房，只扣 1 切糕。用学园事件筹钱，检查信标超量拒付和购买，再拾 20 件指定样本，每件分别折跃、提交和返回。核对个人贡献 52,100 和公共进度 50,000，途中重启。现场拾取三个封印部件，检查禁止折跃、三处部署、三语结局 8、个人得分 264,200 与账户奖励。全程使用正常账号指令，测试控制时钟与每轮随机种子，保留其他物品、陷阱、敌人和角色初值。[组队结算](../tests/integration/raid-seal.mjs)和[蓄力、清场和撤离](../tests/integration/raid-bird.mjs)另用预置局面覆盖重复 IP、失落部件、账本、同场失效状态和不同胜负分支。
- `DTS_CASE=browser/audio` 用[临时目录中的标记字节](../tests/browser/audio.mjs)验证音源选择，不播放音频内容。检查四种外观的播放列表、切曲、音量、FCG 课堂与牌室切换、按房间覆盖、缺失时静默，以及分段请求与未列出文件的访问结果。两种发行包均附本地配乐索引，排除单独放置的音源。

## 浏览器载入时间

[性能对照](performance.md)单独运行。给原版和移植版准备相同环境，交替访问首次和重载两种场景。常规的 `--browser` 会验证页面内容和操作。测量时间时使用独立的 [measure.mjs](../tools/bench/measure.mjs)，保留 HTTP 缓存并屏蔽第三方请求。用 [report.mjs](../tools/bench/report.mjs) 检查样本数量、状态、分组和中位数。

## 发行包

`node tools/release.mjs` 构建前端、服务端和译名表，校验两套 Node.js 运行时，生成 `artifacts` 下的两个包和摘要。准备好测试库之后运行 `node tools/verify.mjs --packages`。

当前平台的包使用自带运行时。另一平台的包解压后借用当前主机的 Node.js 测试相同应用，控制台会说明运行方式。跨平台的应用测试不会启动异平台的二进制，仍需在目标系统复测自带运行时、原生启动脚本、进程管理和反向代理。
