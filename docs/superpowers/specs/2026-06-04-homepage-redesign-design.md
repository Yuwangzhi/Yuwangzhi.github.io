# 个人主页改版设计：期刊编辑风 + 平实学术文案

日期：2026-06-04
状态：已与用户确认设计稿（浏览器 mockup `design-c-full-v2.html`），待实施。

## 目标

1. **审美升级**：从 Apple 风（蓝色渐变、卡片、装饰 SVG、徽章）改为期刊编辑风（editorial/print 质感）。
2. **文案去夸大**：删除一切暗示项目落地/实际应用的表述，只保留身份、导师、研究方向、学术论文。
3. **新增论文**：LLM for TSA 综述（TechRxiv 预印本）。

## 视觉设计（用户已确认）

### 设计 tokens（浅色）
- 纸张底色 `--paper: #faf9f6`，正文墨色 `--ink: #1a1a1a`，次级 `#595959`，弱化 `#8c8c8c`
- 点缀色（唯一彩色）：酒红 `--accent: #8b2332`，用于链接、★、First author 标签边框
- 发丝线 `#ddd9d0`；masthead 下用 2px 实心粗规则线
- 衬线栈：`Charter, "Bitstream Charter", "Sitka Text", Cambria, Georgia, "Times New Roman", serif`（不引入 Google Fonts，国内访问快）
- 无衬线栈：系统栈（用于元信息、标签、小字）

### 深色模式（prefers-color-scheme: dark）
- 墨色纸张反转：背景约 `#161412`，正文 `#e8e4dc`，发丝线 `rgba(255,255,255,0.14)`
- 酒红提亮为可读的玫瑰红 `#cf8b96`（若对 `#161412` 背景对比度 < 4.5:1 则再调亮）

### 布局
- 单栏，版心 `max-width: 760px`，大留白；**移除顶部 sticky 导航**（页面短，无需锚点）
- Masthead：左侧大号衬线姓名 + 中文名（灰、小一号）；下方小型大写字母间距的身份行；衬线斜体的单位/导师行；Email · Google Scholar · GitHub 文本链接（中圆点分隔）
- 右上：真实照片 `assets/avatar.jpg`，方形（直角或 1px 细边框），约 108px，CSS `filter: grayscale(12%)`，裁切沿用 70% 水平焦点
- Sections：About / Research Interests / Publications / Contact，节间 1px 发丝线，节标题为衬线斜体
- Publications：年份（tabular-nums，灰）置于左边距列；标题衬线加粗；作者行无衬线小字；venue 衬线斜体；标签为小型大写、1px 边框矩形（非圆角胶囊）
- Footer：居中一行版权

### 删除项
- hero 光晕、头像圆形大图、Peaks/Graphs/Energy 徽章、每篇论文的装饰 SVG 图块、渐变 section 图标、统计区（At a Glance：citations/h-index/i10）、滚动 reveal 动画
- script.js 仅保留动态年份（去掉 IntersectionObserver）

### Favicon
- 同步改风格：酒红底（`#8b2332`）+ 衬线 "WY" 白字（替换现蓝底无衬线版）

## 文案（去夸大，全英文，已确认口径）

- 删除 hero tagline（"Building forecasting models that read time series the way experts do…"）
- About 改为两段平实陈述：
  1. 身份 + 导师 + 研究方向（time series forecasting, spatio-temporal data mining）+ 应用领域（electricity load forecasting, traffic flow prediction）——只说研究对象，不说"useful for real grid scheduling and risk management"这类落地表述
  2. "My recent work studies peak-aware electricity load forecasting and the use of large language models for time series analysis."
- Contact 不要引语（删除 "Happy to talk about…"），直接放 Email / GitHub / Scholar 列表
- `<meta>` description / OG description 同步改为平实表述
- Research Interests 改为衬线文本一行（中圆点分隔）：Time Series Forecasting · Spatio-temporal Data Mining · Electricity Load Forecasting · Graph Neural Networks · LLMs for Time Series（去掉 Power Systems / Financial Time Series 胶囊堆砌）

## Publications 数据（4 篇，按年倒序）

图例行：Underline marks me; ★ marks advisor. Ranks follow the CCF recommendation list.
每篇保留可折叠 `<details>` Abstract（全文摘要）；**删除**关键词 chips 和方法流程块；删除每篇的 "Advisor: xxx" 单独行（★ 已标识）。

1. **2026** — Large Language Models for Time Series Analysis: Methodologies, Applications, and Emerging Challenges
   - 作者：<u>Wangzhi Yu</u>, Dawei Cheng★, Lizhao Zhu, Changjun Jiang（4 人，用户确认 v2 版）
   - venue：TechRxiv preprint, DOI `10.36227/techrxiv.176703979.99494698`
   - 标签：First author · Preprint · Survey
   - 链接：TechRxiv（https://www.techrxiv.org/doi/full/10.36227/techrxiv.176703979.99494698/v2）、GitHub（https://github.com/TongjiFinLab/awesome-time-series-forecasting）
   - 摘要：取自仓库 PDF 首页（LLMs for TSA 三类角色：fine-tune-based inference engines / TSA-methods-based enhancers / hybrid collaborators…）
2. **2026** — PeakFocus（arXiv:2605.21550），作者、摘要、链接维持现页面内容
3. **2024** — Interactive dynamic diffusion GCN（Information Sciences），CCF-B · 20 citations，维持现内容
4. **2023** — GSTC-Unet（ESWA），First author · CCF-C · 20 citations，维持现内容

## 文件改动

- `index.html`：按上述结构重写（语义结构保留：header/main/section/footer，保留无障碍属性习惯）
- `styles.css`：全新 token 与样式（浅/深双模式、`prefers-reduced-motion` 不再需要动画相关处理、≤540px 响应式：照片缩小并入流、年份列并入条目上方）
- `script.js`：仅保留动态年份
- `favicon.svg`：改酒红衬线版
- 新增 `.gitignore`：忽略 `.superpowers/`
- `assets/avatar.jpg`：不动

## 测试 / 验收

静态站点，无构建步骤。验收方式：
1. 本地直接打开 `index.html`，检查浅色模式排版与设计稿一致
2. 系统切深色（或 DevTools 模拟 `prefers-color-scheme: dark`）检查对比度
3. DevTools 移动宽度（375px）检查响应式
4. 校对 4 篇论文的作者、venue、链接（逐一点击）
5. 全文搜索确认无残留夸大表述（"real grid scheduling"、"risk management"、tagline 等）
