# Relay · Java Interview Studio

本地 Java 模拟面试工具。用 40 分钟完成三道递进式英文题，练习读题、编码和测试。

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
- Submit 用 400 组固定种子生成的测试检查当前方法，通过后解锁下一题。小规模测试不能保证大输入下的性能。
- History 保存最近 100 条运行、提交或归档记录。草稿和记录只存在当前浏览器的本地存储中。New attempt 归档修改过的草稿并重置计时。

## 运行边界

仅供个人本机使用。Java 代码以当前用户权限执行，临时目录、内存限制和超时无法提供安全隔离。只运行自己信任的代码，请勿将服务暴露到公网。

题目和模板位于 app.js，测试逻辑位于 Judge.java。coding/01 提供前两题的独立命令行练习材料。此项目与任何招聘平台或雇主无隶属关系。
