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

## 用原版复核

固定提交为 `f9b507c8e0b8f15c4abaec91c9982c7530642c29`。`DTS_SOURCE` 可改为含该提交的本地仓库路径，`DTS_PHP` 可指定 PHP 7.4 CLI 路径。需要 mbstring 等原版所用的扩展。这个选项用 `git archive` 在 `.work/base` 生成只读参照副本并单独编译旧模板。不会读取旧服的登录凭证，也不会运行旧服安装器或连接旧服数据库。模板只在测试副本下生成。

```sh
node tools/verify.mjs --source
```

- `.work/report/all.json` 记录原版测试的逐入口结果。导入 67 个可执行入口和 4 份辅助文件。入口中包含输出样例的脚本，不等同于 67 条独立断言。缺失依赖、断言调整及原版测试差异见[差异说明](differences.md)。
- [物品与文字机制](../tests/reference/objects.mjs)检查编号映射、改造、碎片、曲序、电梯任务和掉落选择。[合成](../tests/reference/recipes.mjs)比较普通、同调、超量与多解选择。[元素](../tests/reference/elements.mjs)比较成本、拆解、属性、命名和后续随机结果。
- [福袋](../tests/reference/gifts.mjs)按原顺序逐项比对，保留重复项。以同一骰点和同一种子开箱，比较奖品五个字段、消耗、奖励、重开惩罚、上架、新闻以及下一次随机数。发放给背包的步骤由数据库套件另行测试。
- [垂钓](../tests/reference/fishing.mjs)控制时间、水域、鱼竿、装备、种族、视界、天气、种火数和可用尸体，比较开始、结算、收竿、属性变化与鱼篓。每次随机比较都继续读取下一次随机值，避免遗漏会改变后续事件的差异。
- [新闻](../tests/reference/news.mjs)向两个解析器提供相同的日期、新闻行、名号和提示接口。比较简体中文可见文字、阵亡者与击杀者、位置、数字和遗言，同时校验三语标签闭合和英文残留。含 153 种键、171 条样本。实际物品提示和头衔再由对局测试覆盖。
- [战斗](../tests/reference/combat.mjs)对照普通与固定伤害、射程和反击率、连击、耐久、属性、异常状态、头衔、行动后状态和下一次随机数。9 种攻击方式交叉组合，覆盖 8 种姿态、5 种策略及其他状态，合计 9,720 行。另在两套战斗函数中比较 16 档战报及各端点。使用相同的可重复骰子流，实际比赛由服务器随机生成。
- [城市与纸娃娃](../tests/reference/build.mjs)解码两端输出，比较城市像素和人物 SVG。PNG 压缩率不影响像素判断。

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

### 复查解禁与解离

用 `DTS_CASE=database/(lock-release|decoupling)` 筛选这六项。每一项使用独立新库，运行中会重启服务逻辑。

- [解禁](../tests/integration/lock-release.mjs)把三张社员卡或两把冰炎钥匙放入背包，用实际合成指令取得钥匙。另测已经学过辅助技能的玩家和直接提供的特殊印记钥匙。
- [解离](../tests/integration/decoupling.mjs)安排六名玩家进入两座湾城。测试直接准备稀有前置条件、降低目标生命值并强化测试角色，以便在一轮内走完关键战斗。使用正式指令攻击、挣脱、搜尸、合成和结算。两个库分别由真实和沙盘路线的玩家获胜。
- [结局历史](../tests/integration/ending-history.mjs)核对结局分支、胜者、分镜数量、凭证消耗、重启后的三语历届列表、胜者详情和新闻存档。钥匙和凭证的消耗在两个调用方中检查。

### 复查特殊合成与隐藏配方

- [特殊合成](../tests/reference/mix-events.mjs)在同一组种子和背包条件下运行基线与新服规则，检查物品变动、日志、房间变量、保存次数和下一次抽取。皇家蔷薇覆盖 256 个种子，“我头四”覆盖 16 种前置组合。
- 用 `DTS_CASE=database/rose` 运行[房间测试](../tests/integration/rose.mjs)。先制作皇家蔷薇，检查三语提示和回放，再重启、重复制作并反查成品。分别以错误材料、正确材料打开快捷列表和提交正式合成指令。对比背包、产物属性和重启状态。
- 用 `DTS_CASE=database/office` 复查玩家自创公式的发布、反查、真实合成与撤回。

## 发行包

`node tools/release.mjs` 构建前端、服务端和译名表，校验两套 Node.js 运行时，生成 `artifacts` 下的两个包和摘要。准备好测试库之后运行 `node tools/verify.mjs --packages`。

当前平台的包使用自带运行时。另一平台的包解压后借用当前主机的 Node.js 测试相同应用，控制台会说明运行方式。跨平台的应用测试不会启动异平台的二进制，仍需在目标系统复测自带运行时、原生启动脚本、进程管理和反向代理。
