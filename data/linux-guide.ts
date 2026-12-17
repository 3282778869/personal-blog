export type LinuxLesson = {
  id: string
  title: string
  term: string
  plain: string
  goal: string
  code: string
  explanation: string[]
  expected: string
  cautions: string[]
}

export type LinuxEditorGuide = {
  id: 'vim' | 'nano'
  name: string
  term: string
  plain: string
  code: string
  shortcuts: Array<{ keys: string; macKeys: string; description: string }>
  cautions: string[]
}

export const linuxEditorGuides: LinuxEditorGuide[] = [
  {
    id: 'vim', name: 'Vim', term: '模态文本编辑器（Modal Text Editor）',
    plain: 'Vim 把“输入文字”和“操作文字”分成不同模式。记不清当前模式时先按 Esc，再执行保存、退出或移动命令。',
    code: `# 在终端安装并打开文件
sudo apt install -y vim
cp app.conf app.conf.before-vim
vim app.conf

# 进入 Vim 后：按 i 开始输入
# 输入完成后：按 Esc 回到普通模式
# 输入 :wq 并回车：保存并退出

# 退出后比较修改
diff -u app.conf.before-vim app.conf`,
    shortcuts: [
      { keys: 'i / a / o', macKeys: 'i / a / o', description: '进入插入模式：当前位置前、当前位置后、下方新建一行。' },
      { keys: 'Esc', macKeys: 'Esc', description: '回到普通模式；不知道当前状态时先按它。' },
      { keys: ':w / :q / :wq', macKeys: ':w / :q / :wq', description: '保存、退出、保存并退出，输入后按回车。' },
      { keys: ':q!', macKeys: ':q!', description: '放弃上次保存后的所有修改并强制退出。' },
      { keys: 'h j k l', macKeys: 'h j k l', description: '普通模式下向左、下、上、右移动。' },
      { keys: 'gg / G / 10G', macKeys: 'gg / G / 10G', description: '跳到首行、末行或第 10 行。' },
      { keys: 'dd / yy / p', macKeys: 'dd / yy / p', description: '删除整行、复制整行、粘贴。数字前缀可操作多行。' },
      { keys: 'u / Ctrl+r', macKeys: 'u / Control+r', description: '撤销与重做。Mac 终端中使用 Control，不是 Command。' },
      { keys: '/词 / n / N', macKeys: '/词 / n / N', description: '搜索，并跳到下一个或上一个结果。' },
      { keys: ':set number', macKeys: ':set number', description: '显示行号；使用 :set nonumber 关闭。' }
    ],
    cautions: ['所有冒号命令都要先按 Esc 回到普通模式。', ':q! 会丢弃未保存修改。', '私钥、密码等敏感内容不要复制进编辑器或截图。']
  },
  {
    id: 'nano', name: 'Nano', term: '无模式终端文本编辑器（Modeless Terminal Editor）',
    plain: 'Nano 更接近普通记事本：打开后可以直接输入。底部会显示快捷键，^ 表示 Ctrl，M 表示 Alt。',
    code: `# 在终端安装并打开文件
sudo apt install -y nano
cp app.conf app.conf.before-nano
nano app.conf

# 进入 Nano 后可以直接输入
# Ctrl+O：保存，随后按回车确认文件名
# Ctrl+X：退出

# 退出后比较修改
diff -u app.conf.before-nano app.conf`,
    shortcuts: [
      { keys: 'Ctrl+O', macKeys: 'Control+O', description: '保存文件（Write Out），随后按回车确认文件名。' },
      { keys: 'Ctrl+X', macKeys: 'Control+X', description: '退出；有未保存修改时会询问是否保存。' },
      { keys: 'Ctrl+W', macKeys: 'Control+W', description: '搜索文字，输入关键词后按回车。' },
      { keys: 'Alt+W', macKeys: 'Option+W / Esc 后按 W', description: '继续查找下一个匹配结果。Option 需要终端启用 Meta。' },
      { keys: 'Ctrl+K', macKeys: 'Control+K', description: '剪切当前整行。' },
      { keys: 'Ctrl+U', macKeys: 'Control+U', description: '粘贴刚刚剪切的内容。' },
      { keys: 'Alt+U / Alt+E', macKeys: 'Option+U / Option+E', description: '撤销与重做。若 Option 无效，先按 Esc 再按对应字母。' },
      { keys: 'Ctrl+_', macKeys: 'Control+Shift+-', description: '输入行号和列号后跳转。Mac 键盘输入下划线通常需要 Shift。' },
      { keys: 'Ctrl+G', macKeys: 'Control+G', description: '打开 Nano 帮助页面。' }
    ],
    cautions: ['底部的 ^O 代表 Ctrl+O；在 Mac 上也按 Control，不是 Command。', 'macOS 的 Option 快捷键取决于终端设置；无效时可按 Esc，松开后再按对应字母。', '保存时注意 Nano 显示的目标文件名，避免另存到错误路径。', '编辑系统配置前仍应先创建备份。']
  }
]

export const linuxLessons: LinuxLesson[] = [
  {
    id: 'ssh-connect', title: '从本地电脑连接服务器', term: 'SSH（Secure Shell）远程登录',
    plain: 'SSH 就像一条加密的远程控制通道。你在自己电脑的终端输入命令，实际操作的是远处的 Linux 服务器。',
    goal: '准备服务器 IP、用户名和密码，在本地终端完成第一次登录。',
    code: `# 下面这条命令在“自己的电脑”执行，不是在服务器执行
# 把 root 和 203.0.113.10 换成服务商提供的用户名与公网 IP
ssh root@203.0.113.10

# 如果 SSH 不是默认的 22 端口，使用 -p 指定端口
ssh -p 2222 root@203.0.113.10

# 第一次连接会询问是否信任主机，核对 IP 后输入 yes
# 随后输入密码。输入密码时屏幕不会显示星号，这是正常现象

# 完成操作后退出服务器
exit`,
    explanation: ['ssh 是客户端命令', 'root@IP 中 @ 前面是服务器用户，后面是服务器地址', '-p 只在服务商修改了 SSH 端口时使用', 'exit 会结束远程会话并回到自己的电脑'],
    expected: '登录后命令提示符会发生变化，通常会显示类似 root@server:~#。执行 exit 后返回本地提示符。',
    cautions: ['连续输错密码可能触发服务商的安全限制。', '首次出现主机指纹提示时先核对 IP，不要对陌生地址直接输入 yes。', '不要在聊天、截图或仓库中公开服务器密码和私钥。']
  },
  {
    id: 'inspect-system', title: '确认当前身份和服务器环境', term: '运行环境识别与系统基线',
    plain: '先弄清“我是谁、我在哪、这是什么系统”，再安装软件。很多命令失败只是因为系统版本、CPU 架构或用户权限不同。',
    goal: '确认当前用户、主机名、Ubuntu 版本、CPU 架构、时间和当前目录。',
    code: `# 当前登录用户
whoami

# 当前所在目录
pwd

# 主机名、操作系统、内核与架构
hostnamectl

# 查看 Ubuntu/Debian 发行版信息
cat /etc/os-release

# 只查看 CPU 架构：常见为 x86_64 或 aarch64
uname -m

# 查看系统时间和时区
timedatectl

# 查看最近执行过的命令
history | tail -20`,
    explanation: ['whoami 用来避免把普通操作误认为 root 操作', 'pwd 是执行复制、移动和删除前最值得养成的习惯', '/etc/os-release 是标准系统信息文件', 'uname -m 决定下载 amd64 还是 arm64 软件'],
    expected: '你能记录系统版本、架构、主机名、当前用户和时区，并知道自己当前位于哪个目录。',
    cautions: ['历史记录可能包含敏感参数，不要把密码直接写在命令中。', '看到教程命令时先确认它是否适用于当前发行版。']
  },
  {
    id: 'create-user', title: '创建日常使用的普通用户', term: '最小权限原则（Principle of Least Privilege）',
    plain: 'root 拥有整台服务器的最高权限，输错一个命令就可能破坏系统。平时使用普通用户，需要管理系统时才临时加 sudo。',
    goal: '创建 deploy 用户，允许它使用 sudo，并验证新用户可以登录。',
    code: `# 创建 deploy 用户，按照提示设置密码
adduser deploy

# 把 deploy 追加到 sudo 用户组
# -a 表示追加，-G 表示附加用户组；不要漏掉 -a
usermod -aG sudo deploy

# 查看用户 ID、主组和附加组
id deploy

# 临时切换为 deploy，并加载它的登录环境
su - deploy

# 确认当前已经是 deploy
whoami

# 测试 sudo 权限；会要求输入 deploy 的密码
sudo whoami

# 返回上一位用户
exit`,
    explanation: ['adduser 会创建用户、家目录和基础配置', 'sudo 组中的用户可以临时执行管理命令', 'su - 中的短横线表示加载目标用户的完整登录环境', 'sudo whoami 预期输出 root，但当前会话仍是 deploy'],
    expected: 'id deploy 的输出包含 sudo 组；切换后 whoami 输出 deploy，sudo whoami 输出 root。',
    cautions: ['不要删除或退出原 root 会话，直到确认 deploy 能从新的终端独立登录。', '不要为了省事给所有文件 777 权限。']
  },
  {
    id: 'ssh-key', title: '配置 SSH 密钥登录', term: '非对称密钥认证（Public Key Authentication）',
    plain: '本地保管一把不能外传的“私钥”，服务器只保存对应的“公钥”。登录时双方验证是否匹配，不需要把服务器密码反复发送。',
    goal: '在本地创建密钥，把公钥安装给 deploy，并用新终端验证登录。',
    code: `# 第 1 部分：在“自己的电脑”执行
# 创建现代 ED25519 密钥；提示保存位置时可直接回车
ssh-keygen -t ed25519 -C "deploy-webapp"

# 将公钥安装到服务器的 deploy 用户
ssh-copy-id deploy@203.0.113.10

# 第 2 部分：打开一个新的本地终端进行验证
ssh deploy@203.0.113.10

# 登录后确认身份
whoami

# 查看公钥目录权限
ls -ld ~/.ssh
ls -l ~/.ssh/authorized_keys`,
    explanation: ['ssh-keygen 生成私钥和 .pub 公钥两个文件', 'ssh-copy-id 只复制公钥，不会上传私钥', '~ 表示当前用户的家目录，例如 /home/deploy', 'authorized_keys 保存允许登录此用户的公钥'],
    expected: '新终端能够以 deploy 登录；如果私钥设置了口令，只需输入私钥口令而不是服务器用户密码。',
    cautions: ['没有确认密钥登录成功前，不要关闭密码登录。', '没有 .pub 后缀的私钥绝不能上传、分享或提交 Git。', '保留当前已登录窗口，避免配置错误后无法进入服务器。']
  },
  {
    id: 'navigation-files', title: '学习目录和文件的基本操作', term: 'Linux 文件系统与路径解析',
    plain: 'Linux 没有 Windows 那样的 C 盘、D 盘，所有内容都从根目录 / 向下组织。命令操作的目标取决于你当前在哪个目录。',
    goal: '能定位目录，创建、查看、复制、移动、查找和安全删除练习文件。',
    code: `# 回到自己的家目录
cd ~

# 显示当前位置
pwd

# 详细显示所有文件：-l 详情，-a 隐藏文件，-h 易读大小
ls -lah

# 创建连续目录；-p 会自动创建缺少的父目录
mkdir -p ~/linux-practice/files
cd ~/linux-practice/files

# 创建文件并写入一行文字
touch note.txt
echo "hello linux" > note.txt

# 查看短文件内容
cat note.txt

# 复制并保留原文件
cp note.txt note.backup.txt

# 移动，同时也可用于重命名
mv note.backup.txt note.old.txt

# 在练习目录中按名称查找文本文件
find ~/linux-practice -type f -name '*.txt'

# 先确认当前位置和文件，再交互式删除
pwd
ls -lah
rm -i note.old.txt

# 返回上一级；cd - 可返回刚才的目录
cd ..
cd -`,
    explanation: ['绝对路径从 / 开始，相对路径以当前目录为起点', '> 会覆盖文件，>> 才是追加内容', 'cp 复制，mv 移动或重命名', 'rm -i 删除前询问，适合学习阶段'],
    expected: '你能在家目录创建练习目录，找到 note.txt，并明确每次操作前后的文件变化。',
    cautions: ['rm 删除不经过回收站。不要使用尚未理解的 rm -rf。', '执行删除前固定运行 pwd 和 ls，确认位置与目标。', '路径中有空格时必须使用引号，例如 cd "My Files"。']
  },
  {
    id: 'read-edit-search', title: '查看、编辑和搜索文本', term: '文本流、分页读取与模式匹配',
    plain: 'Linux 的配置和日志大多是文本文件。你需要会看文件、找关键词和小心修改，而不是每次都把整个文件下载到本地。',
    goal: '掌握 cat、less、head、tail、grep、nano 和 diff 的常用方式，并为学习 Vim 做准备。',
    code: `cd ~/linux-practice

# 创建一份练习配置；EOF 之间的内容会写入文件
cat > app.conf <<'EOF'
APP_ENV=development
APP_PORT=8080
LOG_LEVEL=info
EOF

# 查看短文件
cat app.conf

# 查看前 2 行和最后 2 行
head -n 2 app.conf
tail -n 2 app.conf

# 分页查看长文件：按 / 搜索，按 q 退出
less /var/log/syslog

# 搜索并显示行号；-n 行号，-i 忽略大小写
grep -ni 'port' app.conf

# 递归搜索目录；-R 递归，-n 行号
grep -Rn 'APP_' ~/linux-practice

# 修改前先备份
cp app.conf app.conf.backup

# 用初学者友好的编辑器修改
# Ctrl+O 保存，回车确认，Ctrl+X 退出
nano app.conf

# 比较修改前后的差异
diff -u app.conf.backup app.conf`,
    explanation: ['cat 适合短文件，长文件使用 less', 'head 和 tail 用于快速观察开头、末尾', 'grep 用来搜索内容，find 用来搜索文件', '修改系统配置前先 cp 一份备份，再用 diff 检查变化'],
    expected: '你能在文件中找到 APP_PORT，使用 nano 修改配置，并通过 diff 清楚看到改了哪一行。',
    cautions: ['不要对很大的日志直接 cat，终端会被大量输出占满。', '编辑系统配置后应使用对应程序的语法检查命令，不要直接重启碰运气。']
  },
  {
    id: 'permissions', title: '理解文件所有者和权限', term: '自主访问控制（DAC）与 rwx 权限模型',
    plain: '每个文件都规定“主人、同组成员、其他人”分别能不能读、写、执行。权限太小会运行失败，权限太大则任何人都可能修改。',
    goal: '能读懂 ls -l，掌握 chown、chmod，并为网站目录设置合理权限。',
    code: `# 创建网站目录结构
sudo mkdir -p /srv/webapp/{releases,shared,logs,backups}

# deploy 是所有者，www-data 是 Web 服务常用用户组
sudo chown -R deploy:www-data /srv/webapp

# 目录权限 750：所有者 rwx，组 r-x，其他人无权限
sudo chmod 750 /srv/webapp
sudo chmod 750 /srv/webapp/{releases,shared,logs,backups}

# 创建环境配置并限制权限
touch /srv/webapp/shared/app.env

# 文件权限 640：所有者读写，组只读，其他人无权限
chmod 640 /srv/webapp/shared/app.env

# 查看权限、所有者和用户组
ls -ld /srv/webapp /srv/webapp/shared
ls -l /srv/webapp/shared/app.env

# 查看当前用户所属的组
id`,
    explanation: ['r=4 读取，w=2 写入，x=1 执行；相加得到数字权限', '目录的 x 表示可以进入和访问其内容', 'chown user:group 同时设置所有者和用户组', '-R 表示递归，使用前必须确认目标目录范围'],
    expected: 'app.env 显示类似 -rw-r-----，网站目录显示类似 drwxr-x---，所有者为 deploy，组为 www-data。',
    cautions: ['不要用 chmod 777 解决权限问题，它会掩盖真正的所有者设计问题。', '不要对 /、/etc 或 /var 整体递归 chown/chmod。', '环境文件可能包含密码，不能提交到 Git。']
  },
  {
    id: 'packages', title: '更新软件索引并安装常用工具', term: 'APT 软件包管理与依赖解析',
    plain: 'APT 像服务器的软件商店。update 刷新“商品目录”，install 才真正安装，upgrade 会升级已经安装的软件。',
    goal: '更新索引并安装 curl、git、unzip、rsync、tree 等后续会使用的工具。',
    code: `# 刷新可用软件版本信息，不会直接升级软件
sudo apt update

# 查看有哪些软件可以升级
apt list --upgradable

# 安装网站部署常用工具
sudo apt install -y curl git unzip zip rsync tree ca-certificates

# 检查命令是否存在及其版本
curl --version
git --version
rsync --version

# 搜索软件包
apt search nginx

# 查看软件包说明、版本和依赖
apt show nginx

# 查看某个包是否已经安装
dpkg -l | grep curl`,
    explanation: ['apt update 只更新索引', '-y 自动回答安装确认，只对你已经确认的软件列表使用', 'apt search 搜包，apt show 看详情', 'dpkg -l 查看本机包状态'],
    expected: '安装过程无错误，curl、git 和 rsync 的版本命令能够正常输出。',
    cautions: ['生产服务器执行 apt upgrade 前先阅读升级列表并准备维护窗口。', '不要运行来源不明的 curl URL | sh 安装脚本。', '卸载软件前认真阅读 APT 将同时删除哪些依赖。']
  },
  {
    id: 'process-resources', title: '查看进程、CPU、内存和磁盘', term: '进程调度与系统资源观测',
    plain: '程序运行后就是进程。网站变慢或崩溃时，先看是谁占用了 CPU、内存或磁盘，不要第一反应就重启服务器。',
    goal: '掌握 ps、top、free、df、du、uptime 和安全终止进程。',
    code: `# 查看系统已运行多久，以及 1/5/15 分钟平均负载
uptime

# 实时查看 CPU 和内存，按 q 退出
top

# 查看内存；重点看 available，不只看 free
free -h

# 查看各文件系统磁盘使用率
df -h

# 查看 /var 下一级目录占用并按大小排序
sudo du -h --max-depth=1 /var | sort -h

# 列出全部进程并搜索 ssh
ps aux | grep '[s]shd'

# 启动一个 300 秒的练习进程
sleep 300 &

# jobs 查看当前终端后台任务，ps 获取 PID
jobs
ps aux | grep '[s]leep 300'

# 先发送 TERM，让程序有机会正常退出
kill PID

# 再确认进程已经消失
ps -p PID`,
    explanation: ['load average 要结合 CPU 核数判断，不是简单的百分比', 'free -h 中 available 更接近还能使用的内存', 'df 看整个分区，du 找具体大目录', 'kill 默认发送 TERM；只有无响应时才最后考虑 kill -9'],
    expected: '你能找到 sleep 的 PID，用普通 kill 结束它，并能指出服务器磁盘与可用内存情况。',
    cautions: ['示例中的 PID 必须替换为你实际查到的数字。', '不要随意结束不认识的系统进程。', 'kill -9 会跳过清理流程，不能作为常规停止方式。']
  },
  {
    id: 'systemd-service', title: '把程序交给 systemd 长期运行', term: '服务管理器、守护进程与生命周期管理',
    plain: '直接在 SSH 窗口启动程序，退出后它可能停止。systemd 像管理员，负责启动、停止、自动重启、开机启动和收集日志。',
    goal: '创建一个安全的练习服务，掌握 systemctl 和 journalctl 的完整操作顺序。',
    code: `# 安装 Python 只用于启动练习 HTTP 服务
sudo apt install -y python3

# 准备静态文件
mkdir -p /srv/webapp/releases/demo
echo 'Linux service is running' > /srv/webapp/releases/demo/index.html

# 创建 systemd 服务文件
sudo nano /etc/systemd/system/webapp-demo.service

# 在 nano 中写入以下内容（不要把这一段当作终端命令执行）
# [Unit]
# Description=Webapp demo HTTP service
# After=network.target
#
# [Service]
# Type=simple
# User=deploy
# WorkingDirectory=/srv/webapp/releases/demo
# ExecStart=/usr/bin/python3 -m http.server 8080 --bind 127.0.0.1
# Restart=on-failure
#
# [Install]
# WantedBy=multi-user.target

# 让 systemd 重新读取服务文件
sudo systemctl daemon-reload

# 立即启动并设置开机自动启动
sudo systemctl enable --now webapp-demo

# 查看状态；--no-pager 避免进入分页界面
sudo systemctl status webapp-demo --no-pager

# 查看最近 50 行日志
sudo journalctl -u webapp-demo -n 50 --no-pager

# 持续跟踪日志，按 Ctrl+C 退出
sudo journalctl -u webapp-demo -f

# 常用控制命令
sudo systemctl restart webapp-demo
sudo systemctl stop webapp-demo
sudo systemctl start webapp-demo`,
    explanation: ['Unit 描述依赖，Service 描述怎样运行，Install 描述开机启动目标', 'User=deploy 避免服务以 root 运行', '--bind 127.0.0.1 只允许服务器本机访问', '修改 .service 后先 daemon-reload，再 restart'],
    expected: 'systemctl status 显示 active (running)，服务重启后仍可运行，journalctl 能看到请求或启动日志。',
    cautions: ['服务文件中的命令必须使用绝对路径。', '正式 Go 服务需要自己的健康检查、超时和优雅退出。', '不要把数据库密码直接写进可公开读取的服务文件。']
  },
  {
    id: 'network-http', title: '检查端口并测试 HTTP 服务', term: 'Socket 监听、回环地址与 HTTP 请求诊断',
    plain: '程序运行不代表网站能访问。还要确认它监听了哪个 IP、哪个端口，并从最近的位置一层一层测试。',
    goal: '使用 ss 和 curl 验证 8080 服务，并掌握固定的网络排障顺序。',
    code: `# 确保练习服务正在运行
sudo systemctl start webapp-demo

# 查看 TCP 监听：-l 监听，-n 数字，-t TCP，-p 进程
sudo ss -lntp

# 只筛选 8080 端口
sudo ss -lntp | grep ':8080'

# 从服务器本机请求服务，同时显示响应头
curl -i http://127.0.0.1:8080/

# 只查看响应头
curl -I http://127.0.0.1:8080/

# 显示连接和请求过程，适合排障
curl -v http://127.0.0.1:8080/

# 查看本机 IP 和默认路由
ip addr
ip route

# 查询域名解析结果；把域名替换成自己的
getent hosts example.com`,
    explanation: ['127.0.0.1 是回环地址，只能从服务器自己访问', '0.0.0.0 表示监听全部 IPv4 接口，暴露范围更大', 'ss 证明端口是否监听，curl 证明 HTTP 是否正常响应', '排障顺序是服务状态 → 日志 → 监听端口 → 本机 curl → 防火墙 → DNS'],
    expected: 'ss 显示 127.0.0.1:8080，curl 返回 HTTP 200 和 Linux service is running。',
    cautions: ['Go API 和 MySQL 通常不应直接监听公网地址。', 'ping 失败不一定代表网站不可访问，因为服务器可能禁用 ICMP。', '不要在还没有 Nginx 和鉴权时把练习端口开放到公网。']
  },
  {
    id: 'firewall', title: '配置防火墙的最小开放端口', term: '主机防火墙与入站访问控制',
    plain: '防火墙像服务器门口的保安。网站通常只需要 SSH、HTTP 和 HTTPS 三类入口，数据库和 Go API 留在服务器内部。',
    goal: '先允许 SSH，再启用 UFW，只开放 22、80 和 443。',
    code: `# 查看 UFW 当前状态
sudo ufw status verbose

# 第一条必须先允许 SSH，避免把自己锁在服务器外
sudo ufw allow OpenSSH

# 允许网站的 HTTP 和 HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# 再次确认规则中已经包含 OpenSSH
sudo ufw status numbered

# 确认 SSH 已允许后才启用防火墙
sudo ufw enable

# 查看最终状态和规则
sudo ufw status verbose

# 如果误加规则，可先查看编号，再按编号删除
sudo ufw status numbered
# sudo ufw delete 规则编号`,
    explanation: ['OpenSSH 是 UFW 内置的 SSH 应用规则', '80 是 HTTP，443 是 HTTPS', '8080 练习服务没有开放，因此公网不能直接访问', '云服务器还可能有服务商安全组，需要同时检查'],
    expected: 'UFW 显示 active，并允许 OpenSSH、80/tcp 和 443/tcp；当前 SSH 会话与新的 SSH 会话都能连接。',
    cautions: ['执行 ufw enable 前必须先 allow OpenSSH，并保持一个现有 SSH 窗口不要关闭。', '如果服务商把 SSH 改到其他端口，应先允许实际端口。', '不要使用 allow from any 开放 MySQL 3306。']
  },
  {
    id: 'logs-troubleshoot', title: '按顺序查看日志并定位故障', term: '可观测性、日志过滤与故障域缩小',
    plain: '遇到错误时不要乱改配置。先看服务说了什么，再确认端口和请求。每查一步，都把问题范围缩小一点。',
    goal: '掌握 journalctl、tail、grep 和系统日志的常用排障组合。',
    code: `# 查看服务本次启动以来的日志
sudo journalctl -u webapp-demo -b --no-pager

# 只看最近 100 行
sudo journalctl -u webapp-demo -n 100 --no-pager

# 查看今天的日志
sudo journalctl -u webapp-demo --since today --no-pager

# 查看本次开机的错误级别系统日志
sudo journalctl -p err -b --no-pager

# 实时追踪普通日志文件；按 Ctrl+C 停止
tail -f /var/log/syslog

# 搜索 error，忽略大小写并显示行号
grep -ni 'error' /var/log/syslog

# 查看内核近期信息，常用于磁盘、网络、内存问题
sudo dmesg -T | tail -50

# 一套固定的网站排障顺序
sudo systemctl status webapp-demo --no-pager
sudo journalctl -u webapp-demo -n 50 --no-pager
sudo ss -lntp | grep ':8080'
curl -i http://127.0.0.1:8080/`,
    explanation: ['-u 按服务筛选，-b 限定本次开机，--since 限定时间', 'tail -f 会持续等待新日志，必须用 Ctrl+C 退出', '先查服务内部，再查网络外部，可以避免无目的修改', '记录错误发生时间能大幅减少日志搜索范围'],
    expected: '你能够说明故障发生在“服务未启动、服务报错、端口未监听、HTTP 返回异常”中的哪一层。',
    cautions: ['日志可能包含用户信息、令牌或路径，分享前先脱敏。', '不要直接删除正在写入的日志；应使用 logrotate 管理增长。', '修复前保留关键错误原文和发生时间。']
  },
  {
    id: 'transfer-backup', title: '上传文件、增量部署和备份', term: '安全文件传输、增量同步与归档',
    plain: '把本地构建结果传到服务器，少量文件可用 scp；重复部署用 rsync 只传变化；备份用 tar 打包。它们都可以走 SSH 加密通道。',
    goal: '从本地上传文件到 releases，使用 rsync 预演同步，并在服务器创建备份。',
    code: `# 第 1 部分：在“自己的电脑”执行
# 上传单个文件
scp index.html deploy@203.0.113.10:/srv/webapp/releases/demo/

# 上传整个目录；-r 表示递归
scp -r dist deploy@203.0.113.10:/srv/webapp/releases/

# rsync 先预演：-a 保留结构，-v 显示过程，-z 压缩，-n 不实际修改
rsync -avzn dist/ deploy@203.0.113.10:/srv/webapp/releases/frontend/

# 确认预演结果后去掉 n，执行同步
rsync -avz dist/ deploy@203.0.113.10:/srv/webapp/releases/frontend/

# 第 2 部分：登录服务器后执行
ssh deploy@203.0.113.10

# 将 demo 目录打包备份；日期会写入文件名
tar -czf /srv/webapp/backups/demo-$(date +%F).tar.gz \
  -C /srv/webapp/releases demo

# 查看压缩包内容，不解压
tar -tzf /srv/webapp/backups/demo-$(date +%F).tar.gz

# 查看备份大小
ls -lh /srv/webapp/backups/`,
    explanation: ['scp 适合简单复制，rsync 适合重复部署', '源目录 dist/ 末尾斜杠表示同步目录里面的内容', 'rsync -n 是预演，不会真正修改目标', 'tar -C 先切换目录，可避免压缩包包含很长的绝对路径'],
    expected: '服务器 releases 中出现上传文件，rsync 预演与执行结果一致，backups 中有可列出内容的日期压缩包。',
    cautions: ['rsync --delete 会删除目标端多余文件，必须先配合 --dry-run。', '备份不能只放在同一块服务器磁盘上，重要数据还应复制到其他位置。', '不要把 .env、私钥或数据库密码打进公开构建文件。']
  },
  {
    id: 'final-check', title: '完成服务器基础交付检查', term: '服务器初始化基线与可重复交付',
    plain: '最后不是“命令都看过了”，而是确认换一个终端、重启一次服务、出现一次错误时，你仍然知道怎么处理。',
    goal: '执行最终检查并记录结果，为下一步安装 MySQL 做好准备。',
    code: `# 身份与系统
whoami
hostnamectl

# 网站目录与权限
ls -ld /srv/webapp /srv/webapp/*
ls -l /srv/webapp/shared/app.env

# 服务、日志与端口
sudo systemctl is-enabled webapp-demo
sudo systemctl is-active webapp-demo
sudo journalctl -u webapp-demo -n 20 --no-pager
sudo ss -lntp | grep ':8080'
curl -i http://127.0.0.1:8080/

# 资源和防火墙
df -h
free -h
sudo ufw status verbose

# 可用更新
sudo apt update
apt list --upgradable

# 备份
ls -lh /srv/webapp/backups/`,
    explanation: ['每项检查都应该有可观察结果', 'is-enabled 检查开机启动，is-active 检查当前运行', '只有本机能访问 8080 是当前阶段的正确状态', '把系统版本、用户、目录、服务、端口和恢复方法写入项目文档'],
    expected: 'deploy 可通过密钥登录；目录权限正确；服务 active 且 enabled；8080 仅本机监听；UFW 只开放必要入口；备份可以读取。',
    cautions: ['发现任何一项不符合时先修正并重新检查，不要带着未知问题进入数据库安装。', '记录命令和结构，不记录密码、令牌或私钥内容。']
  }
]
