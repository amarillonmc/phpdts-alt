# 战场客户端与个人 BOT

本页适用于普通战场。管理后台控制的主房 BOT 自行行动，下面的接口只控制登录账号本人的角色。网页、专用客户端和个人 BOT 共用行动判定、道具消耗、冷却和录像。开启自动录像时，读取战场也会生成画面。只查看开局状态用 `GET /v1/lobby`。

## 登录与入场

1. 正常完成注册并用 `POST /login.php` 登录。登录表单字段为 `username` 和 `password`。处理成功返回 303。保留服务器签发的会话 Cookie。已有网页登录的同源客户端直接使用现有会话。
2. 使用表单编码 `application/x-www-form-urlencoded`。POST 的 `Origin` 与站点公开地址一致，例如 `https://game.example.org`。反向代理部署时在服务器设置中填写公网地址。不要把密码或会话写进 URL、操作编号、录像或日志。
3. 在网页按当前房间允许的选项入场。用 `POST /v1/preferences` 提交 `language=en`、`language=zh-Hans` 或 `language=zh-Hant`。这只修改当前客户端的显示偏好。没有偏好时沿用请求的首选语言。
4. 获取角色页面用 `GET /v1/bot` 或 `GET /game.php?is_new=1`。专用客户端仍可向 `/command.php?is_new=1` 提交网页表单。独立牌桌、城市和特殊战场仍使用各自的入口和操作。遇到跳转、强制选择、对话或离场时，先处理当前画面。

## 执行一次行动

以下示例可放在游戏站点内的同源客户端里。每次新行动分配一个操作编号。网络超时需要重发时，沿用同一编号和相同参数。

```js
const operation = crypto.randomUUID()
const move = () => fetch('/v1/bot', {
  method: 'POST',
  headers: {'X-DTS-Request': operation},
  body: new URLSearchParams({command: 'move', var1: '1'})
})
const response = await move()
if (!response.ok || response.redirected) throw Error('Check session or action')
const result = await response.json()
console.log(result.playerState.area.nowArea)
```

编号可用 12 至 96 个英文字母、数字、点、下划线和短横线。编号与账号绑定，服务端保留近期收据，超过一天的收据会定期清理。同一编号用于不同操作会返回 409。只在短时重连时重复提交。隔天重新打开时先读取当前战场。状态码 200 也可能包含“体力不足”等游戏内结果，请核对回包。

## 简写对照

`/v1/bot`、`/botservice.php` 和 `/api.php` 接受以下 POST 表单。带有 `mode` 时按普通 `command.php` 的表单解释，省略 `mode` 时使用下表。

| command | 附加字段 | 含义 |
| --- | --- | --- |
| `move` | `var1` 为目标地区编号 | 移动 |
| `search` | 无 | 探索 |
| `end_dialogue` | 无 | 关闭允许跳过的对话 |
| `selectclub` | `var1` 为称号编号 | 选择符合条件的称号 |
| `attack` | 可用 `var1=K` 指定攻击方式，`back` 为撤退 | 省略时由战斗规则选择攻击方式 |
| `getcorpse` | `var1` 为尸体操作值 | 检查当前尸体交互 |
| `itm1` 到 `itm6` | 无 | 使用对应格的道具，手持物用 `itm0` |
| `itemget`、`itemadd` | 无 | 检查或收下手持物品 |
| `drop1`、`swap1` | 数字对应物品栏 | 丢弃或替换 |
| `offwep`、`offarb` 等 | 装备栏后缀 | 卸下武器或装备 |
| `itemmerge` | `merge1`、`merge2` 为格号 | 合并 |
| `itemmix` | `mask` 为 1 到 63 的格号位掩码 | 合成。第 1 格对应 1，第 2 格对应 2，同时选中两格为 3 |
| `shopquery` | `shoptype` 为商品分类 | 按当前规则查看已开放的库存和实际价格 |
| `shopbuy` | `shoptype`、`sid`、`bnum` | 从返回的货架编号购买。数量默认为 1 |

`itemmix` 只有一种结果时会直接合成。有多个结果时，第一次请求保留原材料并返回 `searchState.mixChoices`。例如选第 1 和第 6 格，发 `command=itemmix&mask=33`。如果有多个结果，从 `options` 读取 `index`、`type`、`name` 与可用的 `itemId`，第二次以同一 `mask` 提交 `itemselect` 和 `mixstamp`，分别取选项的 `index` 与该列表的 `stamp`。取消时放弃列表即可。选择提交是新操作，需使用新的请求标识。重试同一选择才复用该标识。若材料、账号、对局或配方变化，重新获取选项。

原来的个人 BOT 接口使用逐行文本。新的接口使用 JSON 和登录会话。购物要传本场货架的 `sid`，翻译和同名商品不会影响判定。传入其他角色的账号或密码不能切换操作对象。

## 读取结果

| 字段 | 内容 |
| --- | --- |
| `playerState` | 角色、体力、背包、装备、技能、可用操作及当前商店 |
| `playerState.area` | 当前地区、天气、禁区及预警。`areaList` 的前 `publishedCount` 项为已公示顺序，余下按地区编号排列 |
| `searchState` | 当前发现的物品、对手和队友。雾天沿用网页可见性 |
| `searchState.mixChoices` | 当前这次合成的候选列表，包括 `mask`、`stamp`、`options`。选项按网页顺序排列，`type` 是 `normal`、`sync` 或 `overlay` |
| `searchState.findEnemy.battleSkills` | 当前战斗选项。`key` 为指令，`unlock` 表示已解锁，费用和条件见 `desc` |
| `searchState.findEnemy.items` | 当前尸体可见物品。`key` 对应操作，`name` 是显示名，装备和道具包括 `type`、`props`、`quality` 和 `durability`，现金另有 `amount` |
| `searchState.findEnemy.actionList` | 当前可执行的尸体操作，每项包括 `key` 和 `title`。仅提交页面实际提供的选项 |
| `playerState.depotItems` | 本人的安全箱物品，按取出顺序排列。保留 `itm`、`itmk`、`itme`、`itms`、`itmsk` 及可确定的 `itemId`，不发送服务器内部参数 |
| `match` | 房间、局号、游戏时间、下一次禁区、当前交互及可听见的声音 |
| `actionLog` | 当前语言的操作提示，可能包含排版标记 |

能确定物品身份时，装备、背包、手持物品与商品包含 `itemId`。界面显示名和日志会随语言变化。使用编号和当前状态驱动操作。遇到未登录、返回网页或当前房间关闭时停止发指令。
