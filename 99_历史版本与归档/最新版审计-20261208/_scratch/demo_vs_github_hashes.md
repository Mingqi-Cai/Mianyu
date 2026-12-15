# Demo 哈希对照：用户最新包 vs GitHub Mingqi-Cai/Mianyu

- 审计：2026-12-08 约 19:13（Asia/Shanghai），GitHub 只读（cursor-github MCP），未改仓库、未合并
- 用户包：`/workspace/眠语最新版审计-20261208/00_用户提供最新成果/眠语项目 demo/`（= 2026-11-22 14:27「全面检修」）

## GitHub 分支现状（实查）

| 分支 | 尖端 | Demo 内容 |
|---|---|---|
| main | `89fab454f6cc` | 只有 README.md（9 B），**没有 Demo** |
| cursor/import-mianyu-pack1-6616（PR#1，open） | `5cc76d9814e7` | 20261112 屏内静态原型、20261120 html-interactive（影盏）、20261120 html-interactive-bobo（recut-2146）；**没有 20261122 房间寻踪** |
| cursor/import-bobo-room-seek-286a（PR#2，open） | `9e860554aa62` | `04_Demo/产品原型/20261122-bobo-room-seek/` = 「房间寻踪**改版**」包（原始 ZIP `021139d4…0e2`）+ ACCEPT.md |
| cursor/import-archaeology-20261208-9086（PR#3，open，2026-12-08 18:57 创建） | `f041ac160c9d` | 只有 `99_历史版本与归档/资料考古-20261208/` 考古交付文档和 tar，**没有 Demo 包** |

PR#1、PR#2、PR#3 都是 open，`merged_at` 都是 null。

## 逐文件对照（git blob SHA 可直接与 GitHub 树比对）

| 文件 | 用户「全面检修」SHA-256 | 用户 git blob | GitHub PR#2 git blob | GitHub PR#2 SHA-256 | 结论 |
|---|---|---|---|---|---|
| index.html | `3fb5703ad6ea3d5cd503dae0c42e77d09bd9e309e52f969654a174f7971177c5` | `7f533fcf…f44b` | `1d2d2d2c…e29a` | `e96815a4…5429` | 不同 |
| assets/app.js | `115faa09b79fcca472cd2ca8334176212a5999d941cb15e1f436939e75f9ff76` | `477f9a6b…1399` | `056da153…ab022` | `bd251fa8…e3f2` | 不同 |
| assets/styles.css | `40669df02c79eca2add5312f05d9b42d1696cba50847020466a0b491d9b87c28` | `b97a9e82…df59` | `539d8cef…fe8b` | `7c35a666…6537` | 不同 |
| assets/dialogue.js | `0c763fc4af296f03b7f1f6d4ec9714bca8a926de6d20bd87ece4974595b15d77` | `4407e7af…eb3f` | `48144a47…c7f0` | `1506739a…2e09` | 去掉 BOM 后内容相同 |
| assets/motion.js | `3074340932eb3b3e36613720183c3b00217aa19096cdcf1e8a1b0f89233855f8` | `1459bc52…82c81` | `0b14a0dc…484f` | `7d22bfe5…c776` | 不同（新增闲时呼吸光） |
| assets/motion.css | `1c78d329badbe5935465b46b3ce99e8de8858c030f1866935c02627cab3d8a49` | `797dadd3…fbed` | `9c0e543c…7b29` | `18cf9394…0ff7` | 不同 |
| assets/bobo-figure.png | `4aef6989…ae38` | `d92fbcced06936b14a96bdf3d0617cae1144d668` | `d92fbcced06936b14a96bdf3d0617cae1144d668` | 同 | **相同** |
| assets/bobo-frame.jpg | `46007d73…79f6` | `fb1cad62c2ec2c0ec91490a0f6b4c30e1eb0ff36` | `fb1cad62c2ec2c0ec91490a0f6b4c30e1eb0ff36` | — | **相同** |
| assets/insert-a.png | `4f606d49…3103` | `2de11c93012a4f2047123ed1c9b9bf969dee7b7a` | `2de11c93012a4f2047123ed1c9b9bf969dee7b7a` | — | **相同** |
| assets/insert-b.png | `1ebd7be8…e1c3` | `e4eb9e97b96b8e91382b6f39f83a91031e7b029f` | `e4eb9e97b96b8e91382b6f39f83a91031e7b029f` | — | **相同** |
| assets/room-night.jpg | `69a8d5bc…a37` | `8ec222b07f36a165cf1b5f6c6a61da973f51f53b` | `8ec222b07f36a165cf1b5f6c6a61da973f51f53b` | — | **相同** |
| assets/yingzhan-figure.png | `4477d8f6…486` | `abe820e6c81cb973d40db39932f120fad30847a0` | `abe820e6c81cb973d40db39932f120fad30847a0` | — | **相同** |
| assets/yingzhan-wall.jpg | `2ef83b16…6103` | `477ed6cae76ff975677c454452ac34ca485583b3` | `477ed6cae76ff975677c454452ac34ca485583b3` | — | **相同** |
| OPEN.txt | `f101a04d…1631` | `da522323…3691` | — | — | **GitHub 未找到**（PR#2 目录没有 OPEN.txt） |
| README / CHANGELOG / ACCEPTANCE | 见 C 报告 | — | PR#2 有 README `4b28790a`、CHANGELOG `47fcfdc0`、ACCEPTANCE `7ffeb615`（git blob） | — | 不同（全面检修版另写） |

说明：
- 本地旧考古下载的 PR#2 副本 `/workspace/眠语项目全过程资料考古/_scratch/bot5/github_dl/pr2/` 的 git blob 与 GitHub PR#2 树一致，可以作为 PR#2 文件的本地对照。
- PR#2 的 motion.js / motion.css 是通过 MCP 读取内容后重算哈希的。去掉工具附带的一个末尾换行后，git blob 与 GitHub 树一致（motion.js `0b14a0dc…`，motion.css `9c0e543c…`），SHA-256 也与 PR#2 `入库说明.md` 记载一致。
- **「全面检修」包在 GitHub 四个分支里都没有找到**，与用户包 CHANGELOG 自述「未入仓、未开 PR、未合并 Mianyu PR #1 / #2」一致。
- 本地其他副本：旧上传 `眠语项目全过程资料考古/00_本地上传索引/昭云/产出/眠语-泊泊屏内Demo-20261122-房间寻踪-全面检修 (2).zip`（zip `4af41e0c…5a98`）解压后，与用户包 18 个文件逐一相同。
- 11-21 基线：Drive 下载副本 `_scratch/drive_demo_cmp/demo_20261121.zip`，zip SHA-256 `56002f4c…7af4`，与 CHANGELOG 记载一致。解压后 7 张图与用户包相同；index/app/styles/说明文件不同；基线没有 dialogue.js、motion.js、motion.css、OPEN.txt。
- 点击修复、文字修复中间包：本机没有找到，只能引用 CHANGELOG 记载的哈希。
