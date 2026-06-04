# 主页改版（期刊编辑风）Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 Apple 风个人主页改为期刊编辑风，文案去夸大，新增 LLM for TSA 综述论文。

**Architecture:** 纯静态站点（GitHub Pages），无构建步骤。全量重写 `index.html` / `styles.css` / `favicon.svg`，精简 `script.js`。视觉与文案规格见 `docs/superpowers/specs/2026-06-04-homepage-redesign-design.md`。

**Tech Stack:** 纯 HTML + CSS + 原生 JS（仅动态年份）。无依赖、无 Web 字体。

**验证方式:** 静态页面无测试框架。每个任务用 grep 断言文案/链接正确，浏览器人工确认视觉（浅色、深色、375px 宽）。

---

### Task 1: favicon 改酒红衬线版

**Files:**
- Modify: `favicon.svg`（全量替换）

- [ ] **Step 1: 重写 favicon.svg**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="12" fill="#8b2332"/>
  <text x="50%" y="52%" dy=".35em" text-anchor="middle"
        font-family="Charter, Cambria, Georgia, 'Times New Roman', serif"
        font-size="28" font-weight="600" fill="#faf9f6">WY</text>
</svg>
```

- [ ] **Step 2: 浏览器打开确认**

Run: `start favicon.svg`
Expected: 酒红圆角方块 + 米白衬线 "WY"

- [ ] **Step 3: Commit**

```bash
git add favicon.svg
git commit -m "feat: favicon 改酒红衬线风格"
```

---

### Task 2: 重写页面（index.html + styles.css + script.js，一次提交保持页面可用）

三个文件耦合（旧 HTML 的 `.reveal` 依赖旧 JS 才可见），必须同一提交内完成，否则中间状态页面不可用。

**Files:**
- Modify: `script.js`（全量替换）
- Modify: `styles.css`（全量替换）
- Modify: `index.html`（全量替换）

- [ ] **Step 1: 重写 script.js（仅动态年份）**

```js
// Dynamic footer year
document.getElementById('year').textContent = new Date().getFullYear();
```

- [ ] **Step 2: 重写 styles.css**

```css
/* ---------- Design tokens (editorial / print) ---------- */
:root {
  --paper: #faf9f6;
  --ink: #1a1a1a;
  --ink-2: #595959;
  --ink-3: #8c8c8c;
  --accent: #8b2332;
  --hairline: #ddd9d0;
  --rule: #1a1a1a;
  --serif: Charter, "Bitstream Charter", "Sitka Text", Cambria, Georgia, "Times New Roman", serif;
  --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --maxw: 760px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --paper: #161412;
    --ink: #e8e4dc;
    --ink-2: #b3ada3;
    --ink-3: #938d82;
    --accent: #cf8b96;
    --hairline: rgba(255, 255, 255, 0.14);
    --rule: #e8e4dc;
  }
}

/* ---------- Base ---------- */
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: var(--sans);
  background: var(--paper);
  color: var(--ink);
  font-size: 16px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }

main { max-width: var(--maxw); margin: 0 auto; padding: 56px 28px 0; }

/* ---------- Masthead ---------- */
.mast {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  padding-bottom: 26px;
  border-bottom: 2px solid var(--rule);
}
.mast__name {
  font-family: var(--serif);
  font-size: 2.5rem;
  font-weight: 600;
  letter-spacing: 0.2px;
  line-height: 1.15;
}
.mast__cn {
  font-size: 1.25rem;
  color: var(--ink-3);
  font-weight: 400;
  margin-left: 6px;
}
.mast__role {
  font-size: 0.75rem;
  color: var(--ink-2);
  letter-spacing: 1.6px;
  text-transform: uppercase;
  margin-top: 10px;
}
.mast__sub {
  font-family: var(--serif);
  font-style: italic;
  font-size: 0.92rem;
  color: var(--ink-2);
  margin-top: 8px;
}
.mast__links { margin-top: 14px; font-size: 0.88rem; }
.mast__links span { color: var(--ink-3); margin: 0 8px; }
.mast__photo {
  width: 108px;
  height: 108px;
  object-fit: cover;
  object-position: 70% center; /* favors the right side of the photo */
  flex: 0 0 auto;
  border: 1px solid var(--hairline);
  filter: grayscale(12%);
}

/* ---------- Sections ---------- */
.section { padding: 26px 0; border-bottom: 1px solid var(--hairline); }
.section:last-of-type { border-bottom: 0; }
.section__title {
  font-family: var(--serif);
  font-size: 1.3rem;
  font-style: italic;
  font-weight: 600;
  margin-bottom: 14px;
}
.section__note { font-size: 0.78rem; color: var(--ink-3); margin-bottom: 16px; }

.prose {
  font-family: var(--serif);
  font-size: 1rem;
  line-height: 1.75;
  overflow-wrap: break-word;
}
.prose + .prose { margin-top: 10px; }
.prose strong { font-weight: 600; }

/* ---------- Research interests ---------- */
.interests { font-family: var(--serif); font-size: 1rem; line-height: 2; }
.interests span { white-space: nowrap; }
.interests .sep { color: var(--accent); margin: 0 10px; }

/* ---------- Publications ---------- */
.pubs { list-style: none; }
.pub { display: flex; gap: 20px; padding: 14px 0; }
.pub + .pub { border-top: 1px solid var(--hairline); }
.pub__year {
  font-size: 0.82rem;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
  flex: 0 0 40px;
  padding-top: 4px;
}
.pub__body { flex: 1 1 auto; min-width: 0; }
.pub__title {
  font-family: var(--serif);
  font-size: 1.06rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--ink);
  display: inline-block;
  overflow-wrap: break-word;
}
.pub__title:hover { color: var(--accent); text-decoration: none; }
.pub__authors { font-size: 0.85rem; color: var(--ink-2); margin-top: 5px; }
.pub-author--me { color: var(--ink); border-bottom: 1.5px solid var(--ink); }
.pub-author--advisor { font-weight: 600; color: var(--ink); }
.pub-author--advisor::after {
  content: "★";
  color: var(--accent);
  font-size: 0.62em;
  vertical-align: super;
  margin-left: 1px;
}
.pub__venue {
  font-family: var(--serif);
  font-style: italic;
  font-size: 0.85rem;
  color: var(--ink-2);
  margin-top: 3px;
}
.pub__meta {
  margin-top: 8px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 0.69rem;
  letter-spacing: 0.6px;
  text-transform: uppercase;
}
.tag { border: 1px solid var(--hairline); color: var(--ink-2); padding: 1.5px 7px; }
.tag--first { border-color: var(--accent); border-color: color-mix(in srgb, var(--accent) 45%, transparent); color: var(--accent); }
.pub__abs { margin-top: 8px; }
.pub__abs summary { color: var(--ink-3); cursor: pointer; font-size: 0.78rem; }
.pub__abs summary:hover { color: var(--accent); }
.pub__abs p {
  font-family: var(--serif);
  font-size: 0.85rem;
  color: var(--ink-2);
  line-height: 1.7;
  margin-top: 6px;
}
.pub__links { margin-top: 8px; font-size: 0.82rem; }
.pub__links a { margin-right: 14px; }

/* ---------- Contact ---------- */
.contact { list-style: none; font-size: 0.9rem; }
.contact li { padding: 3px 0; }
.contact__k {
  display: inline-block;
  width: 84px;
  color: var(--ink-3);
  font-size: 0.72rem;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

/* ---------- Footer ---------- */
.footer {
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 22px 28px 48px;
  font-size: 0.75rem;
  color: var(--ink-3);
  text-align: center;
}

/* ---------- Responsive ---------- */
@media (max-width: 540px) {
  main { padding: 36px 20px 0; }
  .mast { gap: 16px; }
  .mast__name { font-size: 1.9rem; }
  .mast__photo { width: 84px; height: 84px; }
  .pub { flex-direction: column; gap: 2px; }
  .pub__year { flex-basis: auto; padding-top: 0; }
  .footer { padding: 18px 20px 40px; }
}
```

- [ ] **Step 3: 重写 index.html**

注意：4 篇论文摘要为全文（前 3 篇沿用现页面文本，新综述摘要取自仓库 PDF）。

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Wangzhi Yu · Tongji University</title>
  <meta name="description" content="Wangzhi Yu (余望之) — Ph.D. student at Tongji University, advised by Prof. Dawei Cheng. Research on time series forecasting and spatio-temporal data mining." />
  <meta name="author" content="Wangzhi Yu" />

  <!-- Open Graph / social sharing -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Wangzhi Yu · Tongji University" />
  <meta property="og:description" content="Ph.D. student at Tongji University. Time series forecasting and spatio-temporal data mining." />
  <meta property="og:url" content="https://yuwangzhi.github.io" />
  <meta property="og:image" content="https://yuwangzhi.github.io/assets/avatar.jpg" />
  <meta name="twitter:card" content="summary" />

  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <main>
    <!-- Masthead -->
    <header class="mast">
      <div class="mast__text">
        <h1 class="mast__name">Wangzhi Yu <span class="mast__cn">余望之</span></h1>
        <p class="mast__role">Ph.D. Student · College of Computer Science and Technology</p>
        <p class="mast__sub">
          <a href="https://www.tongji.edu.cn/" target="_blank" rel="noopener">Tongji University</a>, Shanghai, China ·
          Advised by Prof. <a href="https://cs.tongji.edu.cn/info/1061/3991.htm" target="_blank" rel="noopener">Dawei Cheng</a>
        </p>
        <p class="mast__links">
          <a href="mailto:wangzhiy@tongji.edu.cn">Email</a><span aria-hidden="true">·</span>
          <a href="https://scholar.google.com/citations?user=VDft85IAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar</a><span aria-hidden="true">·</span>
          <a href="https://github.com/Yuwangzhi" target="_blank" rel="noopener">GitHub</a>
        </p>
      </div>
      <!-- To replace the photo: drop a new image at assets/avatar.jpg (square works best). -->
      <img class="mast__photo" src="assets/avatar.jpg" alt="Portrait of Wangzhi Yu" width="108" height="108" />
    </header>

    <!-- About -->
    <section id="about" class="section">
      <h2 class="section__title">About</h2>
      <p class="prose">
        I am a Ph.D. student in the College of Computer Science and Technology at
        <strong>Tongji University</strong>, advised by Prof.
        <a href="https://cs.tongji.edu.cn/info/1061/3991.htm" target="_blank" rel="noopener">Dawei Cheng</a>.
        My research focuses on <strong>time series forecasting</strong> and
        <strong>spatio-temporal data mining</strong>, with applications to electricity load
        forecasting and traffic flow prediction.
      </p>
      <p class="prose">
        My recent work studies peak-aware electricity load forecasting and the use of
        large language models for time series analysis.
      </p>
    </section>

    <!-- Research interests -->
    <section id="research" class="section">
      <h2 class="section__title">Research Interests</h2>
      <p class="interests">
        <span>Time Series Forecasting</span><span class="sep" aria-hidden="true">·</span>
        <span>Spatio-temporal Data Mining</span><span class="sep" aria-hidden="true">·</span>
        <span>Electricity Load Forecasting</span><span class="sep" aria-hidden="true">·</span>
        <span>Graph Neural Networks</span><span class="sep" aria-hidden="true">·</span>
        <span>LLMs for Time Series</span>
      </p>
    </section>

    <!-- Publications -->
    <section id="publications" class="section">
      <h2 class="section__title">Publications</h2>
      <p class="section__note">Underline marks me; ★ marks advisor. Ranks follow the CCF recommendation list.</p>

      <ol class="pubs" role="list">
        <!-- 2026 · LLM for TSA survey -->
        <li class="pub">
          <div class="pub__year">2026</div>
          <div class="pub__body">
            <a class="pub__title" href="https://www.techrxiv.org/doi/full/10.36227/techrxiv.176703979.99494698/v2" target="_blank" rel="noopener">
              Large Language Models for Time Series Analysis: Methodologies, Applications, and Emerging Challenges
            </a>
            <p class="pub__authors"><span class="pub-author--me">Wangzhi Yu</span>, <span class="pub-author--advisor">Dawei Cheng</span>, Lizhao Zhu, Changjun Jiang</p>
            <p class="pub__venue">TechRxiv preprint</p>
            <div class="pub__meta">
              <span class="tag tag--first">First author</span>
              <span class="tag">Preprint</span>
              <span class="tag">Survey</span>
            </div>
            <details class="pub__abs">
              <summary>Abstract</summary>
              <p>
                Large language models (LLMs), pre-trained on massive corpora, have driven remarkable breakthroughs in natural language processing and computer vision. Building upon these successes, recent studies have examined the potential of pre-trained LLMs for time series analysis (TSA), focusing on downstream tasks such as time series forecasting, classification, anomaly detection and imputation across domains including finance, traffic and energy. In this survey, we systematically categorize the roles of LLMs for TSA into three principal types and further abstract their unified workflows: (1) fine-tune-based inference engines, where LLMs serve as core models for TSA tasks, with workflows involving tokenization, prompt engineering, semantic alignment, and fine-tuning; (2) TSA-methods-based enhancers, where LLMs serve as auxiliary modules within TSA methods; (3) hybrid collaborators, representing emerging approaches that integrate LLMs with lightweight models and multi-agent systems to enable advanced collaborative solutions. Then, we systematically review how LLMs empower downstream tasks across diverse domains. Specifically, we organize these applications according to the underlying mechanisms through which LLMs augment domain-specific tasks. This approach provides clear insights into the multifaceted roles of LLMs in advancing TSA across industries. Finally, we analyze the principal challenges faced by LLMs for TSA, including limitations such as cross-domain generalization, privacy preservation, and multi-modal data alignment. By establishing a rigorous foundation, we aim to guide future research efforts and foster methodological innovation within the field.
              </p>
            </details>
            <p class="pub__links">
              <a href="https://www.techrxiv.org/doi/full/10.36227/techrxiv.176703979.99494698/v2" target="_blank" rel="noopener">TechRxiv</a>
              <a href="https://github.com/TongjiFinLab/awesome-time-series-forecasting" target="_blank" rel="noopener">GitHub</a>
            </p>
          </div>
        </li>

        <!-- 2026 · PeakFocus -->
        <li class="pub">
          <div class="pub__year">2026</div>
          <div class="pub__body">
            <a class="pub__title" href="https://arxiv.org/abs/2605.21550" target="_blank" rel="noopener">
              PeakFocus: Bridging Peak Localization and Intensity Regression via a Unified Multi-Scale Framework for Electricity Load Forecasting
            </a>
            <p class="pub__authors"><span class="pub-author--me">Wangzhi Yu</span>, Peng Zhu, Qing Zhao, Yiwen Jiang, <span class="pub-author--advisor">Dawei Cheng</span></p>
            <p class="pub__venue">arXiv preprint arXiv:2605.21550</p>
            <div class="pub__meta">
              <span class="tag tag--first">First author</span>
              <span class="tag">Preprint</span>
            </div>
            <details class="pub__abs">
              <summary>Abstract</summary>
              <p>
                Electricity load peak forecasting (ELPF), simultaneously predicting peak timing and intensity, is a prerequisite for effective grid scheduling and risk management. However, existing methods face three limitations. First, they adopt a two-stage predict-then-locate paradigm, which severs the link between temporal localization and intensity regression. Second, they still struggle with the multi-scale representation conflict, leading to peak misjudgment and timing misalignment. Third, the lack of explicit peak timing context during intensity regression causes intensity smoothing because predictions are dominated by global smoothing trends. To address these limitations, we propose PeakFocus, a unified framework for ELPF. (i) A Unified Peak-Aware Pipeline (UPAP) utilizes a triple hybrid loss to jointly supervise temporal localization and intensity regression, alongside a tolerance-based evaluation protocol. (ii) A Multi-Scale Mixing Peak Locator (MSM-PL) exploits coarse-grained features to mitigate peak misjudgment caused by local fluctuations, and injects them into fine-grained features via a cascade mechanism to resolve timing misalignment. (iii) A Location-Aware Decoder (LAD) injects peak timing context into the intensity regression process, providing explicit guidance to counteract intensity smoothing and improve peak intensity estimation. Extensive experiments on the public Electricity (ELC) dataset and our industrial-scale World Large-scale Electricity Load (WLEL) dataset show that PeakFocus outperforms baselines in both timing precision and intensity estimation.
              </p>
            </details>
            <p class="pub__links">
              <a href="https://arxiv.org/abs/2605.21550" target="_blank" rel="noopener">arXiv</a>
              <a href="https://arxiv.org/pdf/2605.21550" target="_blank" rel="noopener">PDF</a>
            </p>
          </div>
        </li>

        <!-- 2024 · IDDGCN -->
        <li class="pub">
          <div class="pub__year">2024</div>
          <div class="pub__body">
            <a class="pub__title" href="https://doi.org/10.1016/j.ins.2024.120938" target="_blank" rel="noopener">
              Interactive dynamic diffusion graph convolutional network for traffic flow prediction
            </a>
            <p class="pub__authors"><span class="pub-author--advisor">Shuai Zhang</span>, <span class="pub-author--me">Wangzhi Yu</span>, Wenyu Zhang</p>
            <p class="pub__venue">Information Sciences, vol. 677, 120938</p>
            <div class="pub__meta">
              <span class="tag">CCF-B</span>
              <span class="tag">20 citations</span>
            </div>
            <details class="pub__abs">
              <summary>Abstract</summary>
              <p>
                Capturing the temporal and spatial features, and the spatiotemporal correlations in traffic networks is the essential task for accurate traffic flow prediction. Although most existing models have explored the temporal features deeply, the periodicity and dynamics of diffusion signals in spatial features are neglected. Besides, most previous methods cannot capture the heterogeneous spatiotemporal correlations of traffic sequences. In order to tackle the above two issues, a novel deep learning-based model called interactive dynamic diffusion graph convolutional network is proposed to realize accurate traffic flow prediction. Firstly, a new periodic and dynamic diffusion graph convolutional network is proposed to extract the periodicity and dynamics of diffusion signals in spatial features. Secondly, a new spatiotemporal interactive dynamic graph generator is proposed to generate a spatiotemporal dynamic graph through a spatiotemporal interactive operation, and it can comprehensively capture the heterogeneous spatiotemporal correlations of traffic sequences. Finally, the proposed model attains an accurate traffic flow prediction through extensive experiments on two real-world traffic flow datasets, which confirm the superiority of the proposed model compared with twelve baseline models.
              </p>
            </details>
            <p class="pub__links">
              <a href="https://doi.org/10.1016/j.ins.2024.120938" target="_blank" rel="noopener">DOI</a>
            </p>
          </div>
        </li>

        <!-- 2023 · GSTC-Unet -->
        <li class="pub">
          <div class="pub__year">2023</div>
          <div class="pub__body">
            <a class="pub__title" href="https://doi.org/10.1016/j.eswa.2023.120724" target="_blank" rel="noopener">
              GSTC-Unet: A U-shaped multi-scaled spatiotemporal graph convolutional network with channel self-attention mechanism for traffic flow forecasting
            </a>
            <p class="pub__authors"><span class="pub-author--me">Wangzhi Yu</span>, Xiaoling Huang, Yilei Qiu, <span class="pub-author--advisor">Shuai Zhang</span>, Qinjie Chen</p>
            <p class="pub__venue">Expert Systems with Applications, vol. 232, 120724</p>
            <div class="pub__meta">
              <span class="tag tag--first">First author</span>
              <span class="tag">CCF-C</span>
              <span class="tag">20 citations</span>
            </div>
            <details class="pub__abs">
              <summary>Abstract</summary>
              <p>
                Accurate forecasting of traffic flows remains a significant challenge owing to its complex spatiotemporal dependencies. Although existing methods capture some spatiotemporal dependencies and stack them in a channel dimension, long-range sequences, implicit patterns, hidden fine-grained features and multi-scaled spatiotemporal dependencies are often ignored, which makes it difficult to represent the spatiotemporal dependencies comprehensively. To overcome these limitations, a novel deep learning model named Graph Spatiotemporal Channel Unet (U-shaped network) is proposed to achieve accurate and reliable traffic flow forecasting. First, a new temporal encoder-decoder module with causal convolution and transposed convolution is proposed, which can efficiently alleviate the gradient explosion/vanishing in capturing long-range sequences during encoding and decoding. Secondly, a new channel self-attention mechanism is proposed, which can efficiently capture the implicit patterns and hidden fine-grained features between channels and enhance the representation ability of the spatiotemporal dependencies. Thirdly, a new U-shaped multi-scaled spatiotemporal graph convolutional network is proposed to effectively capture the multi-scaled spatiotemporal dependencies. Experiments on two real-world datasets show that the proposed model outperforms baseline models and achieves accurate traffic flow forecasting.
              </p>
            </details>
            <p class="pub__links">
              <a href="https://doi.org/10.1016/j.eswa.2023.120724" target="_blank" rel="noopener">DOI</a>
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Contact -->
    <section id="contact" class="section">
      <h2 class="section__title">Contact</h2>
      <ul class="contact" role="list">
        <li><span class="contact__k">Email</span> <a href="mailto:wangzhiy@tongji.edu.cn">wangzhiy@tongji.edu.cn</a></li>
        <li><span class="contact__k">GitHub</span> <a href="https://github.com/Yuwangzhi" target="_blank" rel="noopener">@Yuwangzhi</a></li>
        <li><span class="contact__k">Scholar</span> <a href="https://scholar.google.com/citations?user=VDft85IAAAAJ&hl=en" target="_blank" rel="noopener">Wangzhi Yu</a></li>
      </ul>
    </section>
  </main>

  <footer class="footer">
    <p>© <span id="year">2026</span> Wangzhi Yu · Tongji University</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 4: grep 断言无残留夸大文案与旧装饰**

Run（Bash）:
```bash
grep -niE "read time series the way|At a Glance|hero__signal|pub__visual|h-index|Built with plain HTML" index.html
```
Expected: 无输出（exit code 1）。

另查 "grid scheduling"（PeakFocus 论文摘要原文允许出现，About 等正文不允许）：
```bash
grep -nc "grid scheduling" index.html
```
Expected: 恰好 `1`，且该行位于 PeakFocus 的 `<details>` Abstract 段内（用行号对照确认）。

- [ ] **Step 5: grep 断言关键链接齐全**

Run（Bash）:
```bash
grep -c "techrxiv.org" index.html        # Expected: 2（标题 + 链接行）
grep -c "awesome-time-series-forecasting" index.html  # Expected: 1
grep -c "arxiv.org" index.html           # Expected: 3（标题 + arXiv + PDF）
grep -c "doi.org" index.html             # Expected: 4（两篇期刊论文的标题链接 + DOI 链接）
grep -c "Changjun Jiang" index.html      # Expected: 1
```

- [ ] **Step 6: 浏览器视觉确认（浅色）**

Run: `start index.html`
Expected: 与设计稿 `design-c-full-v2.html` 一致 — 暖白底、衬线 masthead、2px 规则线、4 篇论文年份留边、酒红链接、照片方形 108px。

- [ ] **Step 7: 深色 + 移动端确认**

DevTools → Rendering → emulate `prefers-color-scheme: dark`：墨色底、玫瑰红链接可读。
DevTools → 设备模拟 375px 宽：论文年份折行到标题上方、照片 84px、无横向滚动条。

- [ ] **Step 8: Commit**

```bash
git add index.html styles.css script.js
git commit -m "feat: 改版为期刊编辑风，文案去夸大，新增 LLM for TSA 综述"
```

---

### Task 3: 最终验收与发布确认

**Files:** 无新改动（除非验收发现问题）

- [ ] **Step 1: 链接逐一点击**

打开页面，点击全部外链：Tongji ×1、Dawei Cheng ×2、Scholar ×2、GitHub 个人 ×2、TechRxiv ×2、awesome 仓库 ×1、arXiv ×2、DOI ×2、mailto ×2。
Expected: 无 404（TechRxiv 可能有 Cloudflare 人机验证页，属正常）。

- [ ] **Step 2: 全仓库残留检查**

Run（Bash）:
```bash
grep -rniE "Peaks|Graphs|Energy</span>|tagline" index.html styles.css script.js
```
Expected: 无输出。

- [ ] **Step 3: 询问用户是否 push 发布**

GitHub Pages 由 push 触发发布，**必须先问用户确认**再 `git push origin main`。
