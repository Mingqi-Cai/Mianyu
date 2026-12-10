# 修改说明 · 第 8 页右下「04 后续待实现」对齐左边试验并冻结（t161）

时间：2026-12-10 11:08（Asia/Shanghai）
工作副本：`/workspace/眠语HTML全生命周期展示-20261208/slides_v2/phase1/deck_later_p08_work_t153/`
依据：用户 t161u（2026-12-10 10:57，主 bot 转达）原话：「按左边来就行，冻结左边这版」。
左边 = 对照图 `/workspace/p8next/compare_test2_vs_impl_crop.png` 左侧 = 参照试验 grid_test2（`/workspace/p8next/grid_test2.png`、`grid_test2_crop.png`）。

## 改动文件
- 仅修改 `assets/css/p08.css`：md5 `749c23f0dfc47eb1ef237261ab485f9d`（t158 两列） → `b4048a152c8c1fe45af8ac080c4ec6c7`
- `index.html` 未改：md5 仍 `a316fc699e71feb8c929ed7f5c98b832`
- 改前副本：`_history/p08.css.before_p8_next_match_left_t161`（md5 `749c23f0dfc47eb1ef237261ab485f9d`）

## 具体 CSS 改动（只动第 8 页右下框内部的标题、标签、列表）

| 选择器 | 属性 | 改前（t158） | 改后（t161） |
|---|---|---|---|
| `.p8-next-h` | font-size | 28px | 38.92px |
| `.p8-next-h` | margin-bottom | 11px | 16.7px |
| `.p8-badge` | font-size | 18px | 25px |
| `.p8-badge` | padding | 8px 18px | 10.1px 25px |
| `.p8-badge` | margin-bottom | 13px | 20.6px |
| `.p8-next-list` | row-gap | 12.5px | 21px |
| `.p8-next-list` | column-gap | 24px | 54px |
| `.p8-next-list li` | font-size | 23px | 31.9px |
| `.p8-next-list li` | padding-left | 23px | 32px |
| `.p8-next-list li::before` | 圆点宽高 | 10px | 14px |

- 另加一行注释说明 t161u 依据。
- 两列 grid 排法不变：左上 真机 AR、右上 真实语音、左下 五角色同屏解锁、右下 付费闭环；标题和标签仍在上方左对齐。
- 文案、颜色、圆点颜色、象牙纸灯底色、框背景/圆角/padding 未改；未加装饰，未加 VE 编号。
- 框本身 `.p8-next` 未改。

## 对照方法
把左边试验与本轮落地的右下框局部对齐到同一框位置（裁切原点 1204,653，框左边在裁切内 x=20，框顶 y≈20.34），逐像素叠加（红=左边试验，蓝=本轮），并按文字墨迹分段比较各元素的上下左右边界；再用渲染引擎几何（measure.js 口径）比较文字组。

## 实测占比（Chrome headless + puppeteer-core，1920×1080，index.html#8，active=8，等待 8 秒）
口径：框 = `section.p8-next` border box（640 × 358.66，页面坐标 x 1224–1864，y 673.34–1032）；文字组 = 标题 h3、标签 p.p8-badge、四个列表项（含圆点）的并集包围盒。

| 指标 | 上轮两列 t158 | 本轮 t161 | 左边试验 grid_test2（已知） |
|---|---|---|---|
| 文字组宽 | 428.69 → 67.0% | 489.67 → **76.5%** | 约 76.6% |
| 文字组高 | 181.55 → 50.6% | 257.53 → **71.8%** | 约 71.7% |
| 文字组面积 | 33.9% | **54.9%** | 约 54.9% |
| 上 / 下余量 | 18 / 159.11 | 18 / 83.13 px | — |
| 左 / 右余量 | 22 / 189.31 | 22 / 128.33 px | — |

无溢出、无裁切（四周余量均为正）。

像素墨迹口径（含标签底色块与圆点的墨迹外接框，相对框）：左边试验 x 22–509、y 29.7–268.7；本轮 x 22–508、y 29.7–268.7。上下边界完全一致，右边界差 1px（抗锯齿阈值）。

逐元素墨迹（相对框）：
- 标题：左边与本轮 x 24–283 一致；墨迹 y 29.7 起，底边左边 65.7 / 本轮 64.7（1px 抗锯齿差）
- 标签底色块：两者均 x 22–324、y 90.7–145.7
- 标签文字：两者均 y 108.7–130.7
- 第一行：两者均 y 175.7–204.7；圆点两者均 x 22–35 / 347–360
- 第二行：两者均 y 239.7–268.7

叠加图中残留的细红/蓝边主要在标题衬线字笔画边缘和「AR」拉丁字母处，属于约 1px 的边缘差异，位置和大小一致。

## 框外像素核对
- 上轮 t158 截图 `_shots/p08_next_twocol_t158/p08_t158_twocol_1920.png` vs 本轮 `_shots/p08_next_match_left_t161/p08_t161_match_left_1920.png`：变化像素 38,284，包围盒 x 1246–1732、y 699–943；`section.p8-next` 框外变化像素 **0**。
- 左边试验 grid_test2 整页 vs 本轮：框外变化像素 **0**。

## 第 7 页核对
- 第 7 页 section md5：工作副本 `2ecb16d55bc32f4895b0ee15ba006cd4`；冻结第 7 页 deck_later_p07_frozen_t152 同；来源 split 同。

## 截图
- 第 8 页 1920×1080：`_shots/p08_next_match_left_t161/p08_t161_match_left_1920.png`
- 右下框局部（680×399，含框外 20px 边）：`_shots/p08_next_match_left_t161/p08_t161_match_left_next_box_crop.png`
- 与左边试验并排对照：`_shots/p08_next_match_left_t161/compare_left_grid_test2_vs_t161_crop.png`
- 叠加对照：`_shots/p08_next_match_left_t161/overlay_left_grid_test2_vs_t161.png`
- 实测：`measure_after_t161.json`、`ink_compare_left_vs_t161.json`
