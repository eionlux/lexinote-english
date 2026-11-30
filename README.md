# LexiNote · 英语学习本

一个纯前端的英语学习工作台：**词汇、语法、翻译、复习中心**四个模块，学习进度与薄弱项保存在浏览器 localStorage，打开即用，不需要登录或后端。

![页面预览](docs/preview.png)

线上预览：<https://eionlux.github.io/lexinote-english/>

## 功能

### 词汇
- 按「基础入门 / 能力进阶 / 高阶拓展」三个阶段组织
- 每个阶段按主题分组（校园学习、日常生活等），每个主题 8 个单词
- 单词页包含词根词缀、常见搭配、例句，学完进入对应练习
- 答错自动记为「薄弱词」，在复习中心集中巩固
- 主题卡片显示「已学 x / 8 词」进度

### 语法
- 语法点讲解 + 选择题练习
- 记录每个语法点的正确 / 错误次数
- 答错的语法点进入薄弱项

### 翻译
- 中英互译练习，提交后按 **词汇 / 语法 / 结构** 三个维度批改打分
- 保存每次得分，形成历史记录
- 汇总三个维度的薄弱项

### 复习中心
- 汇总薄弱单词、薄弱语法、翻译弱项
- 按遗忘程度给出复习建议与待复习数量
- 顶部全局完成度条，显示已学 / 总数

### 体验
- 单页 hash 路由（`#/vocab`、`#/grammar`、`#/translation`、`#/review`），不刷新页面
- 学习状态全部存本地，不上传服务器
- 响应式布局，桌面 / 平板可用

## 技术栈

原生 HTML + CSS + JavaScript，无框架、无构建步骤：

| 文件 | 作用 |
|---|---|
| `index.html` | 页面骨架、顶部导航、内容挂载点 |
| `styles.css` | 主题、排版、卡片与响应式 |
| `app.js` | 状态管理、hash 路由、视图渲染、练习引擎、翻译批改、复习建议 |
| `data-vocab.js` | 词汇库（阶段 / 主题 / 单词 / 搭配 / 例句） |
| `data-grammar.js` | 语法点与练习题 |
| `data-trans.js` | 翻译练习题与评分要点 |

## 运行

直接双击 `index.html` 即可；也可以：

```bash
python -m http.server 8080
# 打开 http://localhost:8080
```

> 学习记录存在 localStorage。换浏览器、清理缓存或无痕模式会重置进度。

## 目录

```text
lexinote-english/
├── index.html
├── styles.css
├── app.js
├── data-vocab.js
├── data-grammar.js
├── data-trans.js
└── docs/preview.png
```
