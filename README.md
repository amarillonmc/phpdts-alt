# phpdts-alt

常磐大逃杀的独立 Node.js 移植版。目标是保留 BUFFALO 正式版的全部玩法、操作和信息，让简体中文、繁體中文和 English 玩家可以同局游玩。英文玩家应能独立完成从入场到隐藏结局的全过程。

原版继续在 [phpdts](https://github.com/amarillonmc/phpdts) 开发。本仓库以 [`f9b507c`](https://github.com/amarillonmc/phpdts/commit/f9b507c8e0b8f15c4abaec91c9982c7530642c29) 为固定基线，独立建库，不迁移或同步旧服账号、存档与对局。

## 部署和改译名

下载与服务器系统对应的部署包。Windows Server 2022 或更新版使用 `windows-server-x64.zip`，宝塔 Linux x64 使用 `baota-linux-x64.tar.gz`。包内已有 Node.js 运行时和构建产物，另备独立的 PostgreSQL 空库。具体步骤见[安装说明](deploy/INSTALL.md)。不要将解压目录作为静态站点根目录。

- Windows 解压后依次运行 `install.cmd` 和 `start.cmd`。Linux 以游戏运行用户执行 `./install.sh`，再用 `./start.sh` 测试并配置进程守护。
- 登录站长账号后访问 `/admin.php`。界面布局与语言可独立选择。录像入口为 `/record.php`。旧式页面路径由 Node.js 接收。
- 离线打开 `translations.html` 即可搜索、逐条修改并导出三语词表。全表另有 `translations.json`。导入、审核、文件路径见[内容维护](docs/content.md)。

## 从源码运行

使用 Node.js 26.5 以上的 26.x 版本和 pnpm 11.25。下列命令在仓库根目录执行。首次启动前准备好测试用 PostgreSQL 数据库和有建表权限的账号。

```sh
pnpm install --frozen-lockfile
pnpm build
node dist/manage.mjs setup
node dist/manage.mjs check
pnpm start
```

安装器在 `private/site.json` 保存站点和数据库设置。后续启动直接用 `pnpm start`。不要将此文件提交到仓库。运行中的服务器可用 `node dist/manage.mjs health` 检查。

`node tools/verify.mjs` 运行本地核心检查。加入 `--source`、`--database`、`--browser` 或 `--packages` 检查不同部分，环境准备见[验收说明](docs/verification.md)。`pnpm release` 在 `artifacts/` 生成两个压缩包和词表。首次打包需要准备或下载经过摘要校验的两个平台运行时。

## 文档

| 文档 | 用途 |
| --- | --- |
| [BUFFALO 正式基线](docs/buffalo.md) | 核对原版提交、玩法范围和验收样本 |
| [移植约定](docs/porting.md) | 技术栈、结算、资源编辑、界面和旧版问题的处理原则 |
| [三语术语表](docs/glossary.md) | 按编号逐条审订系统词、操作、结局和专有名词 |
| [本地化与文字玩法](docs/localization.md) | 对照结局台词、梗、字段提取和改名玩法的具体处理 |
| [战场客户端与个人 BOT](docs/field-client.md) | 登录会话、普通指令、三语数据和重试示例 |
| [页面载入实测](docs/performance.md) | 13 个页面首次访问和重载的 PHP、默认界面和经典界面对照，含原始数据和复测方法 |
| [与原版的差异](docs/differences.md) | 已核实的规则、修复和保留问题 |

## 代码和资源

- `apps/server` 负责请求、账号、后台、录像与游戏工作线程。`apps/web` 负责录像和管理等界面，`apps/review` 提供离线译名编辑器。
- `packages/rules` 包含按 BUFFALO 模块组织的 JavaScript 规则、页面和房间。`packages/engine` 封装结算、随机数、资源和规则共用操作，`packages/storage` 负责投影与 PostgreSQL 提交。
- `resources` 为可手改的配置、CSV、稳定编号和三语文字，`public` 存放浏览器资源。改名时请保留物品、角色、状态等编号。
- `tools/port` 是本仓库独立编写的开发期提取和转换工具。原仓与 PHP 仅在重新提取、对照旧规则时用到。重跑转换会覆盖生成模块，日常编辑译名和开服不需要运行。
