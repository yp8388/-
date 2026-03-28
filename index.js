#!/usr/bin/env node

const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const figlet = require('figlet');
const dotenv = require('dotenv');
const { init, addTask, listTasks, updateTask, deleteTask, syncWithGitHub } = require('./src/core');
const { setupGitHub } = require('./src/github');

dotenv.config();

const program = new Command();

// 显示欢迎信息
function showWelcome() {
  console.log(chalk.cyan(figlet.textSync('plains-y', { horizontalLayout: 'full' })));
  console.log(chalk.green('GitHub项目工作规划和跟踪工具\n'));
}

// 初始化命令
program
  .command('init')
  .description('初始化plains-y配置')
  .action(async () => {
    showWelcome();
    await init();
  });

// 添加任务命令
program
  .command('add')
  .description('添加新任务')
  .action(async () => {
    showWelcome();
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'title',
        message: '任务标题:',
        validate: input => input ? true : '请输入任务标题'
      },
      {
        type: 'input',
        name: 'description',
        message: '任务描述:'
      },
      {
        type: 'list',
        name: 'status',
        message: '任务状态:',
        choices: ['待办', '进行中', '已完成']
      },
      {
        type: 'list',
        name: 'priority',
        message: '优先级:',
        choices: ['高', '中', '低']
      }
    ]);
    await addTask(answers);
  });

// 列出任务命令
program
  .command('list')
  .description('列出所有任务')
  .action(async () => {
    showWelcome();
    await listTasks();
  });

// 更新任务命令
program
  .command('update <id>')
  .description('更新任务')
  .action(async (id) => {
    showWelcome();
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'title',
        message: '任务标题:'
      },
      {
        type: 'input',
        name: 'description',
        message: '任务描述:'
      },
      {
        type: 'list',
        name: 'status',
        message: '任务状态:',
        choices: ['待办', '进行中', '已完成']
      },
      {
        type: 'list',
        name: 'priority',
        message: '优先级:',
        choices: ['高', '中', '低']
      }
    ]);
    await updateTask(id, answers);
  });

// 删除任务命令
program
  .command('delete <id>')
  .description('删除任务')
  .action(async (id) => {
    showWelcome();
    await deleteTask(id);
  });

// GitHub集成命令
program
  .command('github:setup')
  .description('设置GitHub集成')
  .action(async () => {
    showWelcome();
    await setupGitHub();
  });

// 同步到GitHub命令
program
  .command('github:sync')
  .description('同步任务到GitHub')
  .action(async () => {
    showWelcome();
    await syncWithGitHub();
  });

// 帮助信息
program
  .version('1.0.0')
  .description('GitHub项目工作规划和跟踪工具');

// 解析命令行参数
program.parse(process.argv);

// 如果没有提供命令，显示帮助信息
if (!process.argv.slice(2).length) {
  showWelcome();
  program.outputHelp();
}