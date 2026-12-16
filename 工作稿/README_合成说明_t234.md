# 眠语 · 全部 16 页合成稿｜deck_all_integrated_t234｜2026-12-15 Asia/Shanghai

依据：用户 2026-12-15 17:05（Asia/Shanghai）「好，让他们去做HTML，你把现在已有的页数整合一下，准备生成个HTML给我」，由主 bot 转达。

## 打开方式
解压后直接用浏览器打开 \`index.html\`（file:// 可用，资源均为相对路径）。
翻页：← → ↑ ↓ PageUp PageDown 空格、右下角 ‹ › 按钮、目录浮层（M 或「目录」按钮）、地址栏 #1–#16（#N 为合成顺序第 N 页）。

## 页序与来源（只抽取各来源负责的那一页 section）
| 合成顺序 | 页面 | 来源目录 | 来源 data-page | 右上角页号 |
|---|---|---|---|---|
| 1 | 封面 | deck_v08_final5_frozen_t149 | 1 | 01 / 04 |
| 2 | 从睡前空间，到「眠语」 | deck_v08_final5_frozen_t149 | 2 | 02 / 04 |
| 3 | 从构想到可运行 Demo | deck_v08_final5_frozen_t149 | 3 | 03 / 05 |
| 4 | 现行 Demo | deck_v08_final5_frozen_t149 | 4 | 04 / 05 |
| 5 | 五个原创 IP | deck_v08_final5_frozen_t149 | 5 | 04 / 04 |
| 6 | IP设计-守绒迭代 | deck_later_p06_frozen_t39u | 6 | 06 |
| 7 | 从玩法收敛到产品形态 | deck_later_p07_frozen_t152 | 7 | 07 |
| 8 | 首发展示与后续规划 | deck_later_p08_frozen_t161（p08.css md5 b4048a15…） | 8 | 08 |
| 9 | 导师指导与项目迭代（未完成，当前稿） | deck_later_mentor_iteration_t232 | 9 | 留空 |
| 10 | 最终成果陈列｜市场调研报告 | deck_later_split09_research_frozen_t183 | 9 | 09 |
| 11 | 最终成果陈列 · 商业计划书 | deck_later_split10_bp_frozen_t183 | 10 | 10 |
| 12 | 最终成果陈列｜Demo | deck_later_split11_demo_frozen_t183 | 11 | 11 |
| 13 | 最终成果陈列（演示视频） | deck_later_split12_video_frozen_t183 | 12 | 12 |
| 14 | 项目价值 | deck_later_p13_value_frozen_t205 | 13 | 13 |
| 15 | 未来展望 | deck_later_p14_outlook_frozen_t229 | 14 | 14 |
| 16 | 致谢（未冻结初稿，当前稿） | deck_later_p15_thanks_t230 | 15 | 15 |

## 合成处理
1. 各页 section 原文照录；冻结页右上角页号保持原样，未顺延。导师页右上角保持留空。
2. 每页 section 增加 \`data-seq\` 属性记录合成顺序；原 \`data-page\` 不改（导师页与市场调研页来源 data-page 同为 9）。
3. 统一 \`assets/js/deck.js\`：按 data-seq 顺序翻页；#N、目录浮层均按合成顺序；右下角浮动页码与页名沿用各来源副本的原样显示。
4. 导师页 SVG 滤镜/遮罩/渐变 id \`p09_softL / p09_fall / p09_fadeM / p09_mb / p09_fib / p09_grn\` 改为 \`pm9_*\`，并同步改本页内引用，外观不变。合成后全文件无重复 id，所有 url(#…) 引用均能找到定义。
5. 共享 deck.css、bg_final.css、p01–p04.css、字体在 12 个来源中 md5 完全一致，直接沿用。第 8 页使用 final-04 的 p08.css（md5 b4048a152c8c1fe45af8ac080c4ec6c7）。
6. 各页专用 css 选择器均以本页 slide 类限定，未发现跨页污染。
7. 底色 #E8D9C4（--paper）；画面文字无 VE-xxx（图片文件名中的 ve- 前缀不显示在画面上）。

未冻结。独立验收不由本合成执行者做。
