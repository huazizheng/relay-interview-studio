# Relay · Java Interview Studio

本地 Java 模拟面试工具。用 40 分钟完成本地练习，练习读题、编码和测试。

## 快速开始

准备 Node.js 24、npm 和 JDK 27，确保终端可以运行 `java` 和 `javac`。在项目根目录执行

```sh
npm ci
npm run dev
```

打开 [模拟考场](http://127.0.0.1:4317/)。macOS 首次安装依赖后也可以双击「启动考场.command」。按 Ctrl+C 停止服务。

## 使用

- Start mock 开始倒计时。首次 Run 或 Submit 也会开始计时。
- Run 执行 Solution.main，可用 ⌘ Enter 或 Ctrl Enter。
- Submit 用 400 组测试检查当前方法，通过后解锁下一题。小规模测试不能保证大输入下的性能。
- History 保存最近 100 条运行、提交或归档记录。草稿和记录只存在当前浏览器的本地存储中。New attempt 归档修改过的草稿并重置计时。

## 运行边界

仅供个人本机使用。Java 代码以当前用户权限执行，临时目录、内存限制和超时无法提供安全隔离。只运行自己信任的代码，请勿将服务暴露到公网。

## 本地题库

仓库仅附带运行环境自检。复制 demo.json 为 bank.local.json、DemoJudge.java 为 Judge.java，修改两个本地文件后重启。每套题使用独立的 key 保存进度。questions 和 calls 按下标对应，判题器中的 CALL_HERE 和 INDEX_HERE 分别由服务器替换为方法调用和题号。仅加载可信本地内容。上述本地文件和 coding/ 已加入 Git 忽略列表。

此项目与任何招聘平台或雇主无隶属关系。
