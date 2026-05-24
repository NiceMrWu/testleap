---
title: "测试必会的Linux命令速查表：从环境部署到日志分析"
date: "2026-05-23"
excerpt: "测试工程师最常用的Linux命令大全，覆盖文件操作、进程管理、日志查询、权限控制，每个命令都附实际测试场景。"
tags: ["Linux", "命令行", "环境部署"]
---

## 测试为什么需要Linux？

绝大多数服务器都运行Linux。测试工程师在以下场景中需要用到Linux命令：

- 在服务器上部署测试环境
- 查看应用日志排查问题
- 使用Docker容器运行测试
- CI/CD流水线命令

## 文件操作

```bash
# 查看当前目录
pwd

# 列出文件
ls -la                    # 详细列表（含隐藏文件）
ls -lh                    # 人类可读的文件大小

# 目录操作
cd /opt/app/logs          # 进入日志目录
mkdir test-reports        # 创建目录
cp config.yaml config.yaml.bak  # 备份配置文件

# 查看文件内容
cat app.log               # 查看全部
head -n 50 app.log        # 查看前50行
tail -n 100 app.log       # 查看后100行
tail -f app.log           # 实时跟踪日志（调试必用）

# 文件搜索
find /opt -name "*.log"   # 搜索所有log文件
```

## 文本处理（日志分析三剑客）

### grep — 搜索过滤

```bash
# 搜索包含ERROR的行
grep "ERROR" app.log

# 忽略大小写，显示行号
grep -in "error" app.log

# 正则匹配
grep -E "2026-05-2[0-9].*ERROR" app.log

# 排除某些内容
grep "ERROR" app.log | grep -v "expected"
```

### tail + grep 组合技（最实用）

```bash
# 实时查看最新20条ERROR日志
tail -f app.log | grep --color "ERROR"
```

## 进程与系统

```bash
# 查看进程（测试必会）
ps aux | grep java        # 查找Java进程
ps aux | grep nginx       # 查找Nginx进程

# 查看端口占用
netstat -tlnp | grep 8080  # 谁占了8080端口
lsof -i:8080               # 同上

# 系统资源
top                       # 实时CPU/内存（性能测试必用）
free -h                   # 内存使用
df -h                     # 磁盘空间
```

## 常用组合命令

```bash
# 统计ERROR出现次数最多的10个文件
grep -rl "ERROR" /opt/logs/ | xargs grep -c "ERROR" | sort -t: -k2 -rn | head -10

# 查看日志中访问量前10的IP
cat access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -10
```

## 记忆技巧

| 命令 | 记忆方法 |
|------|---------|
| grep | Global Regular Expression Print |
| chmod | Change Mode |
| chown | Change Owner |

把这些命令收藏起来，遇到问题时回来速查。不用死记硬背，**用多了自然记住**。
