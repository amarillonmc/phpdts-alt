# BUFFALO 单机部署

这是独立新服。解压后的 `buffalo` 目录包含 Node.js、前端、服务端、三语资源及原版随附素材。两套发行包使用同一份规则。安装和运行都无需 npm、PHP、MySQL 或网络下载。两台独立服务器各用自己的 PostgreSQL 数据库。一套数据库只开一个游戏进程。

## 准备数据库和站点

1. 准备 UTF8 编码的 PostgreSQL 空库，建议使用已测试的 PostgreSQL 17。用专门的普通登录角色作为新库所有者，给安装器填这个账号。数据库可放在本机，端口通常为 5432。无须开放数据库的公网端口。
2. 准备独立域名，安排 TLS 和反向代理。游戏监听 `127.0.0.1:3300`。安装时填写完整外部地址，例如 `https://game.example.org`。协议、域名与非默认端口必须与浏览器地址一致。请勿使用子目录。仅本机试玩可以留空，访问 `http://127.0.0.1:3300`。
3. 安装包要放在网站根目录以外。任何时候都只由游戏服务向浏览器提供文件。不要把程序目录配成 Nginx、IIS 或宝塔可下载的静态目录。

已有专用库可跳过以下命令。需要建库时，在 PostgreSQL 管理员的 `psql` 交互终端中按行执行，按提示设定数据库密码。

```sql
CREATE ROLE buffalo LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE;
\password buffalo
CREATE DATABASE buffalo WITH OWNER buffalo ENCODING 'UTF8' TEMPLATE template0;
```

## Windows Server 2022 或更新版 x64

1. 解压到本地 NTFS 磁盘，例如 `D:\Games\buffalo`。仅授予管理员和运行账户写入权限。
2. 双击 `install.cmd`。输入数据库设置、站点地址、站长账号和新密码。密码输入时无回显。安装器生成 `private\site.json`，站长登录密码只在数据库里保存校验值。
3. 双击 `start.cmd`，看到 BUFFALO ready 后访问配置的地址。用站长游戏账号登录，再打开 `/admin.php`。在同目录命令行运行 `manage.cmd health` 检查就绪状态。前台运行时以 Ctrl+C 正常停服。
4. 需要开机启动时先停止前台进程。在本目录用管理员 Windows PowerShell 执行下列第一条命令。脚本调用服务器自带 .NET Framework 4 编译器，注册名为 Buffalo 的独立虚拟服务账户并授权资源编辑。安装服务是可选步骤。

```powershell
.\service.ps1 Install
Get-Service -Name Buffalo
Stop-Service -Name Buffalo
Start-Service -Name Buffalo
```

移除本目录的服务用 `.\service.ps1 Remove`。站点文件与数据库会保留。需先在系统中允许受信任的本地脚本运行。若组策略限制脚本，仍可使用前台启动方式。Windows 服务错误可在应用程序事件日志中查找。

## 宝塔 Linux x64

使用 [Node.js 26 支持的 x86-64 Linux 系统](https://github.com/nodejs/node/blob/v26.x/BUILDING.md#platform-list)，选择 glibc 2.28 或更新版本，例如 Debian 12、Ubuntu 24.04、AlmaLinux 9。请勿使用 CentOS 7 或 musl 版 Alpine。安装包已包含 Linux 运行时。

1. 通过宝塔数据库面板或 `psql` 建库。在宝塔终端切换至安装包所在目录。以下示例面向首次安装，确认 `/opt/buffalo` 尚不存在。已建同名专用系统账户时跳过第一行。应用账户只需读程序、读配置、写资源。
2. 将示例包名换为实际文件名。以系统管理员执行安装命令，向导自身用 buffalo 运行。

```sh
useradd --system --user-group --home-dir /opt/buffalo --shell /usr/sbin/nologin buffalo
tar -xzf BUFFALO-1.0.0-baota-linux-x64.tar.gz -C /opt
cd /opt/buffalo
install -d -o buffalo -g buffalo -m 700 private
chown -R buffalo:buffalo resources
runuser -u buffalo -- ./install.sh
runuser -u buffalo -- ./manage.sh check
install -m 644 buffalo.service /etc/systemd/system/buffalo.service
systemctl daemon-reload
systemctl enable --now buffalo
journalctl -u buffalo -n 30 --no-pager
runuser -u buffalo -- ./manage.sh health
```

3. 宝塔新建纯静态站点，站点根目录用一个空目录，申请证书并启用 HTTPS。站点 Nginx 配置在 `server` 内添加随包 `nginx.location.conf` 中的块。若已有 `location /`、面板自动反代、PHP 解析或强制缓存规则，先处理冲突。同域名只需这一层代理。保留证书验证目录的独立处理。检查配置通过后重载 Nginx。
4. 用外部地址登录并检查 `/admin.php`。用 `systemctl stop buffalo` 和 `systemctl start buffalo` 停启服务。如改用宝塔进程守护，工作目录选 `/opt/buffalo`，运行用户选 `buffalo`，命令为 `/opt/buffalo/start.sh`，实例数为 1，取消同一站点的 systemd 自启。无须 PM2 多实例或面板 Node 项目重新安装依赖。

## 配置与备份

- `private/site.json` 中有数据库密码、站点密钥等敏感信息。不要公开、提交或随日志发送。若迁移站点，请连同原文件一起安全迁移。目录权限建议 700，文件 600。外部域名变化需同步更新 `publicOrigin` 和代理。首次本机试玩后启用反代时另设置 `"trustProxy": ["127.0.0.1", "::1"]`。代理必须重写转发头。
- `resources/` 是文件资源和后台编辑的实际落点。可在停服后直接修改，也可登录管理后台编辑并查看历史。请保留 ID 和 JSON / CSV 文件格式。`resources/arena.json` 内的时区偏移默认为 UTC+8。`resources/starting-grants.json` 仅用于按新服 UID 授予历史特殊开局。
- 原版使用的外部背景音乐不随包分发。游戏保留播放触发，服务器不从外部抓取音轨。可按 [本地配乐索引](AUDIO.md) 将已获授权的 MP3 或 Ogg 放入 `public/audio`，重启服务后生效。
- 升级前先停服，备份 `private`、`resources`、自行提供的素材和完整数据库（可用 `pg_dump -Fc -d buffalo -f buffalo.dump`）。在新目录解压程序，迁入原站点配置，逐项合并资源修改。恢复至新空库时用 `pg_restore --no-owner -d 新库名 buffalo.dump`，由新库所有者执行。切换前用 `manage.cmd check` 或 `./manage.sh check` 检查。不要覆盖已有资源目录后再尝试找回手工修改。
- `check` 会取得独占世界锁，只能在停服时运行。在线检查用 `health` 或 `/health/ready`。启动后应看到 HTTP 200。遇到 403 先核对站点地址、代理协议和 Cookie，遇到数据库被占用请检查是否同时启动了多个进程。
- `SHA256SUMS` 列出出厂文件的摘要。解压后、首次编辑前可用 `sha256sum -c SHA256SUMS`。Windows 可在解压前用 `Get-FileHash -Algorithm SHA256` 核对压缩包外部摘要。运行时来源见 [Node.js 官方发行目录](https://nodejs.org/dist/v26.15.1/)。游戏、依赖、字体及素材的许可在 `licenses/` 与 `dist/notices.txt`。
