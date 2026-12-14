# 备份日志 · 第 8 页右下「04 后续待实现」对齐左边试验并冻结（t161）

时间：2026-12-10 11:10（Asia/Shanghai）
成果：工作副本 deck_later_p08_work_t153 第 8 页右下 section.p8-next 两列版放大到与左边试验 grid_test2 一致；另存冻结副本 deck_later_p08_frozen_t161。
依据：用户 t161u「按左边来就行，冻结左边这版」。

## 本次新增/修改文件
- 修改：`deck_later_p08_work_t153/assets/css/p08.css`（md5 749c23f0dfc47eb1ef237261ab485f9d → b4048a152c8c1fe45af8ac080c4ec6c7）
- 新增：`deck_later_p08_work_t153/_history/p08.css.before_p8_next_match_left_t161`（= 改前 749c23f0…）
- 新增：`deck_later_p08_work_t153/_shots/p08_next_match_left_t161/`（1920 整页、右下框局部、并排对照、叠加对照、实测 json ×2）
- 新增：`deck_later_p08_work_t153/修改说明_p08_next_match_left_t161_20261210.md`
- 新增冻结目录：`phase1/deck_later_p08_frozen_t161/`（复制工作副本，diff -r 一致），含 `FREEZE_第8页_t161_20261210.md`（同名副本也放在工作副本）
- 新增：`phase1/deck_later_p08_work_t153_slim_20261210_1108_match_left_t161.tar.gz`（24,456,996 字节，md5 1436e62808f801646c84df9db05d60c1）+ `.md5`
- 新增：`phase1/deck_later_p08_frozen_t161_slim_20261210_1108.tar.gz`（23,139,827 字节，md5 26896b5ebb632251af4a14833bb2e0f1）+ `.md5`
- `index.html` 未改（a316fc699e71feb8c929ed7f5c98b832）

## 本地
- 工作副本：`/workspace/眠语HTML全生命周期展示-20261208/slides_v2/phase1/deck_later_p08_work_t153/`
- 冻结副本：`/workspace/眠语HTML全生命周期展示-20261208/slides_v2/phase1/deck_later_p08_frozen_t161/`
- 两个精简包解包后逐文件 diff：index.html、assets 与对应目录一致；两包 assets 互相一致。旧包（1018、1046 t158）未覆盖。

## Google Drive（phase1 目录 id 1zagKL7RWfC_WVXEQaq-a30EyBFPzsrSY，全部为新版本化文件名，未覆盖）

| 文件 | Drive id | Drive 大小 / 本地大小 |
|---|---|---|
| deck_later_p08_work_t153_slim_20261210_1108_match_left_t161.tar.gz | 1En_rz7r6odSVbE2mzNPXVj04N42fY5ml | 24456996 / 24456996 |
| deck_later_p08_frozen_t161_slim_20261210_1108.tar.gz | 1JzjwBZr7nE8d6zActygG8mdjS5EZujsc | 23139827 / 23139827 |
| deck_later_p08_work_t153_p08_match_left_t161_20261210_1108.css | 1pRQfTnKFygj2g2-rwf2YtYUq9ztdCSQY | 5588 / 5588 |
| deck_later_p08_t161_match_left_1920_20261210_1108.png | 1qbLsKuDSNTJO0NDv35JtT-c5rtu9ZA_G | 1322334 / 1322334 |
| deck_later_p08_t161_match_left_next_box_crop_20261210_1108.png | 1aIYZaflIolsPyqpXGT9KwiT8HEUFXCmV | 191810 / 191810 |
| deck_later_p08_t161_compare_left_grid_test2_vs_t161_crop_20261210_1108.png | 16EUjGMErQhkA2axDS0IwlNnOJm5KhuyJ | 255825 / 255825 |
| deck_later_p08_t161_overlay_left_grid_test2_vs_t161_20261210_1108.png | 1PR5XK4H8URq0IZThTkupMdxgUb2M_79j | 118240 / 118240 |
| 修改说明_p08_next_match_left_t161_20261210_1108.md | 1Dttf-e2a28TePta5UiZ8UE0uMHESX9VG | 4794 / 4794 |
| FREEZE_第8页_t161_20261210_1108.md | 1hMxt9CNsFRBkQMGsKin6tDctaiA6eo47 | 1818 / 1818 |

验证：上传后重新列出该目录中名称含 t161 的文件，9 个全部存在，名称正确，字节大小与本地一致。

## GitHub
- `gh auth status`：未登录任何 GitHub host。
- GitHub 连接器（cursor-github）只有读取、建分支、开 PR 等工具，没有提交文件的写入工具，无法把成果推到分支。
- 本轮未推送、未开 PR。既有做法是由「工作流备份」Bot 在私有仓 Mingqi-Cai/Grok-bot-Workflow-Backup 开独立 PR（不合 main）；公开仓 Mianyu 不推。独立 PR **未完成**。

## 未改对照
- 第 7 页 section md5 = 2ecb16d55bc32f4895b0ee15ba006cd4（工作副本、冻结第 7 页、split 三者相同）
- 冻结第 7 页 deck_later_p07_frozen_t152：除 BACKUP_LOG_p07_frozen_t152_20261210.md（mtime 10:21，本轮开始前由其他流程更新）外，逐文件 md5 与 after2 快照一致；index.html a316fc69…、p07.css a836e51c…、p08.css 37d49ad0… 未变。
- 来源 split、冻结前五页 t149、第 6 页冻结 t39u：逐文件 md5 与 after2 快照一致。
- Holmes 8766 进程仍在运行，未操作。

## 状态
成果已形成；本地与 Drive 备份完成并验证；GitHub PR 未完成。不标备份全部完成。
