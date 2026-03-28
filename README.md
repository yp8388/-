# plains-y

GitHub项目工作规划和跟踪工具

## 功能特点

- ✅ 任务管理：添加、列出、更新、删除任务
- ✅ GitHub集成：同步任务到GitHub Issues
- ✅ 优先级管理：支持高、中、低优先级
- ✅ 状态管理：支持待办、进行中、已完成状态
- ✅ 命令行界面：友好的交互式命令行体验

## 安装

```bash
# 克隆仓库
git clone <repository-url>
cd plains-y

# 安装依赖
npm install

# 链接为全局命令（可选）
npm link
```

## 使用方法

### 初始化

```bash
plains-y init
```

### 添加任务

```bash
plains-y add
```

### 列出任务

```bash
plains-y list
```

### 更新任务

```bash
plains-y update <task-id>
```

### 删除任务

```bash
plains-y delete <task-id>
```

### GitHub集成

#### 设置GitHub集成

```bash
plains-y github:setup
```

#### 同步任务到GitHub

```bash
plains-y github:sync
```

## 配置

配置文件位于 `config.json`，包含以下内容：

```json
{
  "github": {
    "token": "YOUR_GITHUB_TOKEN",
    "repo": "YOUR_REPO_NAME",
    "owner": "YOUR_GITHUB_USERNAME"
  },
  "preferences": {
    "defaultStatus": "待办",
    "defaultPriority": "中"
  }
}
```

## 项目结构

```
plains-y/
├── index.js          # 主入口文件
├── package.json      # 项目配置
├── tasks.json        # 任务存储
├── config.json       # 配置文件
├── src/
│   ├── core.js       # 核心功能模块
│   └── github.js     # GitHub集成模块
└── test/
    └── core.test.js  # 测试文件
```

## 技术栈

- Node.js
- Commander.js (命令行工具)
- Inquirer.js (交互式命令行)
- Octokit (GitHub API)
- Chalk (终端彩色输出)
- Figlet (ASCII艺术字)

## 贡献

欢迎贡献代码和提出建议！

## 许可证

MIT License