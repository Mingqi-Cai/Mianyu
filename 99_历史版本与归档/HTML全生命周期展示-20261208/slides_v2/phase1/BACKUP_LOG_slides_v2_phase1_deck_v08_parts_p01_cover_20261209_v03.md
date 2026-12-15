# 备份日志 v03｜deck_v08_parts/p01_cover 封面重构｜2026-12-09 Asia/Shanghai

本文件是补记，不覆盖此前的 `BACKUP_LOG_slides_v2_phase1_deck_v08_parts_p01_cover_20261209.md`（md5 `a3e156b8aaaf6288e18e70b2e6ec9832`）。旧日志正文把较早的 152833 包写成了本地 tar。最终包是 152918。

记录时间：2026-12-09 15:40 Asia/Shanghai。

## 最终包

| 项 | 内容 |
|---|---|
| 最终本地包 | `deck_v08_parts/p01_cover/_backup_local/p01_cover_v08_20261209_152918.tar.gz` |
| 大小 | 2551588 B |
| md5 | `cb20b18423ec6ebb565dfa8c338dc3d5` |
| 较早包（保留，不作为最终） | `_backup_local/p01_cover_v08_20261209_152833.tar.gz` · 2551594 B · md5 `a06d15e72c29ac589b206fc9c873df3a` |
| 两包差异 | 只差修改说明第 6 条的坐标：152833 写 `top: 862px`，152918 写 `top: 878px`。index.html、p01.css、三张截图相同。 |

最终包内文件：

| 文件 | 说明 |
|---|---|
| index.html | 封面分页副本 |
| assets/css/p01.css | 封面专用样式 |
| 修改说明_p01_cover_20261209.md | 第 6 条坐标为 top: 878px |
| _shots/v08_p01_1920.png | 封面 1920 |
| _shots/v08_p01_1366.png | 封面 1366 |
| _shots/v08_p01_vs_w06_p01_p04.png | 与参考第 01、04 页并排对照 |

最终包不含 index.html 引用的共享 `assets/css/deck.css`、`assets/js/deck.js`、字体和图片。这些文件仍在工作副本目录 `deck_v08_parts/p01_cover/` 里，没有打进这个 tar。

## 成果文件 md5（本地，与最终包一致）

| 文件 | md5 | 大小 |
|---|---|---|
| index.html | c9f33d72fc799d37deb44eac539b95cf | 13782 |
| assets/css/p01.css | c72f6c9e0ff4042f154d6de8a8fe2d80 | 3980 |
| 修改说明_p01_cover_20261209.md | 960990ec74daaa5e9b78bf0e21569840 | 3707 |
| _shots/v08_p01_1920.png | 7023944b16be7e81398d9a44a365a56a | 859946 |
| _shots/v08_p01_1366.png | 0080d6eab9c516cfcd31cb1e1b1d0138 | 708416 |
| _shots/v08_p01_vs_w06_p01_p04.png | 4275535c09daf265e6986140674a1107 | 991292 |

## Drive

文件夹 `deck_v08_parts_p01_cover_20261209` · id `1Aq5s5t1O83-qZEaoT2MZh7m8WEqpt8MY` · 父目录 phase1 `1zagKL7RWfC_WVXEQaq-a30EyBFPzsrSY`

| Drive 名 | id | 大小 |
|---|---|---|
| p01_cover_v08_20261209_152918.tar.gz | 1ZmqIHsMj0a1jDMnB04acMLv7AoafjWM6 | 2551588 |
| p01_cover_v08_20261209_152833.tar.gz | 1eaNu9vEQyzvKHi-6s5Zh0bNwsG2lF-_G | 2551594 |

## GitHub

| 项 | 内容 |
|---|---|
| PR | https://github.com/Mingqi-Cai/Mianyu/pull/5 |
| 状态 | OPEN，merged=false，不合 main |
| HEAD | `b7c4883f8e10837d88c1b3f12811461068d5b823` |
| 路径根 | `99_历史版本与归档/HTML全生命周期展示-20261208/slides_v2/phase1/` |

2026-12-09 15:40 从该提交 raw 回读，与本地一致：

| 文件 | md5 |
|---|---|
| deck_v08_parts/p01_cover/_backup_local/p01_cover_v08_20261209_152918.tar.gz | cb20b18423ec6ebb565dfa8c338dc3d5 |
| deck_v08_parts/p01_cover/index.html | c9f33d72fc799d37deb44eac539b95cf |
| deck_v08_parts/p01_cover/assets/css/p01.css | c72f6c9e0ff4042f154d6de8a8fe2d80 |
| deck_v08_parts/p01_cover/修改说明_p01_cover_20261209.md | 960990ec74daaa5e9b78bf0e21569840 |
| BACKUP_LOG_slides_v2_phase1_deck_v08_parts_p01_cover_20261209.md | a3e156b8aaaf6288e18e70b2e6ec9832（旧日志，正文仍写 152833） |

本补记 v03 尚未追加到 GitHub。

## 未改

- 未并入合并底稿 `phase1/deck_v08/`
- 未覆盖 `deck_v07`
- 未切换 Holmes 8766
- deck_v07 与 deck_v08 的 index.html 仍为 `68e1f5a35d2309e494c67341301fade7`

## 状态

- 本地：完成。最终包 152918。
- Drive：完成。最终包 152918 已在封面备份文件夹。
- GitHub：封面成果与最终包 152918 已在 PR#5，raw 回读一致。本补记 v03 待追加。
- 旧日志未改写。
