# phpdts-alt

常磐大逃杀的独立 Node.js 移植版。目标是保留 BUFFALO 正式版的全部玩法、操作和信息，让简体中文、繁體中文和 English 玩家可以同局游玩。英文玩家应能独立完成从入场到隐藏结局的全过程。

原版继续在 [phpdts](https://github.com/amarillonmc/phpdts) 开发。本仓库以 [`f9b507c`](https://github.com/amarillonmc/phpdts/commit/f9b507c8e0b8f15c4abaec91c9982c7530642c29) 为固定基线，独立建库，不迁移或同步旧服账号、存档与对局。

## 开工前资料

| 文档 | 用途 |
| --- | --- |
| [BUFFALO 正式基线](docs/buffalo.md) | 核对原版提交、玩法范围和验收样本 |
| [移植约定](docs/porting.md) | 技术栈、结算、资源编辑、界面和旧版问题的处理原则 |
| [三语术语表](docs/glossary.md) | 按编号逐条审订系统词、操作、结局和专有名词 |
| [本地化与文字玩法](docs/localization.md) | 对照结局台词、梗、字段提取和改名玩法的具体处理 |

目前处于规格与译名评审阶段，尚无可运行的游戏程序。
