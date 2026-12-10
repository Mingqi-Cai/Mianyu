# 眠语 HTML 第一阶段原型｜自检说明

- 生成：2026-12-08 Asia/Shanghai
- 路径：`/workspace/眠语HTML全生命周期展示-20261208/phase1/site/`
- 范围：**仅 3 页**静态视觉原型（概览｜时间线｜产品设计与开发）
- 风格：02「夜灯下的档案」+ §用户锁定 v03

## 页面清单

| 文件 | 页面 | 可点导航 |
|---|---|---|
| `index.html` | P1 项目概览 | 当前 |
| `timeline.html` | P2 项目发展时间线 | 互相跳转 |
| `product.html` | P3 产品设计与开发 | 互相跳转 |

二阶段入口（市场调研｜立项与团队｜最终成果｜结题）：**灰态 `span`，无 `href`，`aria-disabled="true"`**，不可点。

## 目录树

```
site/
├── index.html
├── timeline.html
├── product.html
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/nav.js
    ├── fonts/
    │   ├── NotoSerifSC-Regular.subset.woff2
    │   ├── NotoSerifSC-Bold.subset.woff2
    │   ├── NotoSansSC-Regular.subset.woff2
    │   ├── NotoSansSC-Bold.subset.woff2
    │   ├── LICENSE-NotoSerifSC.txt
    │   └── LICENSE-NotoSansSC.txt
    └── img/
        ├── ve-19-merch-lineup.jpg   # 首屏主图 VE-19＝VE-58
        ├── ve-14…18-*-hero.jpg
        ├── ve-33 / ve-34 守绒对照
        ├── ve-08 调研封面 / ve-60 BP 封面
        └── ve-53 / ve-55 走查帧
```

## 如何打开

- 双击任一 HTML（`file://`），或
- `cd phase1/site && python3 -m http.server 8765` 后访问 `http://127.0.0.1:8765/`
- 全部相对路径；**无外网 CDN／无运行时字体请求**

## 用户锁定五项自检

| # | 锁定 | 结果 |
|---|---|---|
| 1 | 夜底为主 | `:root` 使用 `--night-900` 等 §2.5 token；`body` 背景夜底 |
| 2 | 首屏主图 VE-19/58 | `index.html` 唯一大幅图 `assets/img/ve-19-merch-lineup.jpg`，纸面装裱 |
| 3 | 二阶段导航灰态不可点 | 三页均为 `span.nav-disabled` + `aria-disabled`，非 `<a>` |
| 4 | 随站中文字体 | 见下「字体」；`@font-face` + `--font-display` / `--font-body` |
| 5 | 夜弦仅文字+标签 | `product.html` 夜弦卡：文字 + NEEDS CONFIRMATION 标签 + UNKNOWN 图位虚线框，无配图 |

## 字体来源与许可

| 项 | 说明 |
|---|---|
| 来源 | npm `@fontsource/noto-serif-sc@5.2.5` / `@fontsource/noto-sans-sc@5.2.5` 的 **chinese-simplified** 子集 woff2（同源 Noto／SIL OFL） |
| 本地路径 | `assets/fonts/*.subset.woff2` |
| `@font-face` 名 | `Mianyu Serif SC Subset`／`Mianyu Sans SC Subset` |
| CSS 变量 | `--font-display`（衬线标题）／`--font-body`（无衬线正文） |
| 字重 | Regular(400) + Bold(700)；无单独 Medium 文件（按 02 §3.3：无 Medium 时用 Regular 做大标题，Bold 近似 H3 600） |
| `font-display` | `swap` |
| 许可 | **SIL Open Font License 1.1**；随站 `LICENSE-NotoSerifSC.txt`、`LICENSE-NotoSansSC.txt` |
| 禁止 | Google Fonts／jsDelivr 等运行时 CDN |

## 相对路径自检（本轮）

- [x] 三页互相 `href` 可跳转（index ↔ timeline ↔ product）
- [x] CSS：`assets/css/styles.css`
- [x] 字体：`url("../fonts/….woff2")`（相对 CSS）
- [x] 图片：`assets/img/…`（相对 HTML）
- [x] JS：`assets/js/nav.js`
- [x] 无绝对路径指向 `visual_evidence/`
- [x] 未改 MANIFEST／未增删源目录原件（仅 `cp` 副本）

## 硬纪律对照

- 未编造组员姓名；Research／视频负责人标 UNKNOWN
- 合影／Demo 视频为虚线占位，无替代图
- BP／Demo 完成态分层（X1／X2）；Demo≠PR#2
- t31u：未引用 VE-05／06；选题前报告作者未进叙事
- IP 图注含 AI 辅助生成；Bot 未写成真人

## 已知缺口

1. 字体为 fontsource **chinese-simplified 子集**，非 02 草稿中用 `pyftsubset` 从本机 CJK ttc + 三页全文生成的专属子集；极端生僻字可能缺字形（正文专名已覆盖常用字）。无 Medium(500) 档，Display 用 400。
2. VE-33／VE-34 PNG 体积较大（约 2.5–2.9 MB），本地打开略慢；未改源文件。
3. 未嵌入全面检修本机渲染 VE-50／51／57（可后续加；须标 2026-12-08）。
4. 合影、演示视频、夜弦定妆图、另两名组员姓名、BP 评委终稿、全面检修终验：按纪律留空／待核实。
5. 计划轴 M0–M6 未强配 VE-11～13 计划图（避免喧宾夺主）；文字条带已标 P。
6. 本执行轮按父代理指示 **未上传 Drive**；备份由主 bot／工作流备份统筹。

## 备份执行情况（本执行者）

- 本地成果已完整落在 `phase1/site/`（可打开）。
- Drive／GitHub：本轮按任务说明由父代理处理；执行者未自行上传。

## 修订 2026-12-08 I-1／I-2
- I-1：移除 `.site-header` 的 `backdrop-filter`，改为实色 `--night-900`。
- I-2：`index.html` `#p1-a.hero-split` 宽屏（≥960px）左文右 VE-19；窄屏上下；全站仍仅一处 `mat-hero`／VE-19。
- I-3 未改（等用户风格审）。
- 打包版本：本轮升为 `site_20261208_v02.tar.gz`。
