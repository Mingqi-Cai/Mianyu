# 眠语 GitHub 审计 2026-12-08

## 审计范围 / 方法 / 只读声明

- **仓**：`Mingqi-Cai/Mianyu`（https://github.com/Mingqi-Cai/Mianyu）
- **范围**：`main`、两个导入分支（`cursor/import-mianyu-pack1-6616`、`cursor/import-bobo-room-seek-286a`）、旁注分支 `cursor/import-archaeology-20261208-9086`；PR#1、PR#2、PR#3；用户最新本地三成果（BP PDF、市场调研 PDF、Demo index.html/app.js）入库与 SHA256 比对
- **方法**：cursor-github 只读 API（`get_repository` / `list_branches` / `list_commits` / `get_pull_request` / `get_file_contents` / `get_git_tree`）；对可下载 blob 用 `raw.githubusercontent.com` + 本地 `sha256sum` 比对；**未 clone**
- **时区**：报告时间一律 Asia/Shanghai（UTC+8）；原始 Z 时间已转换
- **只读声明**：本轮**未**执行任何 merge / push / 改仓 / 改 PR；**明确未碰** PR#1、PR#2 合并；PR#3 仅注明状态
- **审计时间**：2026-12-08 19:10:45 Asia/Shanghai
- **执行**：CMQ-考古·GitHub（执行助手）

## 本地三成果哈希核验

| 成果 | 本地路径 | 期望 SHA256 | 实测 SHA256 | 结果 |
|---|---|---|---|---|
| BP PDF | `00_用户提供最新成果/眠语项目商业计划书.pdf`（838522 B） | `002a132441cd9f910762253d936c5d56e2028bee72948cac3fd3dab91df5763f` | `002a132441cd9f910762253d936c5d56e2028bee72948cac3fd3dab91df5763f` | **MATCH（本地）** |
| 市场调研 PDF | `00_用户提供最新成果/睡眠经济市场调研报告 .pdf`（文件名含空格，1746997 B） | `08236601a7a1e10793fcc6552e670fc2e146f674d835de90577a2518f1e174f6` | `08236601a7a1e10793fcc6552e670fc2e146f674d835de90577a2518f1e174f6` | **MATCH（本地）** |
| Demo index.html | `00_用户提供最新成果/眠语项目 demo/index.html`（10515 B） | `3fb5703ad6ea3d5cd503dae0c42e77d09bd9e309e52f969654a174f7971177c5` | `3fb5703ad6ea3d5cd503dae0c42e77d09bd9e309e52f969654a174f7971177c5` | **MATCH（本地）** |
| Demo app.js | `00_用户提供最新成果/眠语项目 demo/assets/app.js`（59647 B） | `115faa09b79fcca472cd2ca8334176212a5999d941cb15e1f436939e75f9ff76` | `115faa09b79fcca472cd2ca8334176212a5999d941cb15e1f436939e75f9ff76` | **MATCH（本地）** |

## 仓库与分支

### 仓库概况（get_repository）

| 字段 | 值 |
|---|---|
| full_name | Mingqi-Cai/Mianyu |
| private | false（public） |
| default_branch | main |
| description | MIanyu assignment backup |
| created_at | 2026-11-13 01:09:55 Asia/Shanghai（源 2026-11-12T17:09:55Z） |
| pushed_at | 2026-12-08 18:57:11 Asia/Shanghai（源 2026-12-08T10:57:11Z） |
| open_issues / open PRs | 3 |
| size | 110281（KB 量级，GitHub 字段） |

### 分支列表（list_branches，共 4）

| 分支 | tip SHA | 角色 |
|---|---|---|
| `main` | `89fab454f6cc37aa2082c685d6e60cd0a2ed4136` | 默认分支；几乎空仓（仅 README） |
| `cursor/import-mianyu-pack1-6616` | `5cc76d9814e7090526cba5ec65e1ec7c50b0e117` | **导入分支一**（PR#1 head）；主资料包 |
| `cursor/import-bobo-room-seek-286a` | `9e860554aa62aabb9aa882e28a67b83e200b2208` | **导入分支二**（PR#2 head）；房间寻踪 Demo |
| `cursor/import-archaeology-20261208-9086` | `f041ac160c9d88dfe641e1a86f87f4e140ee76e3` | 资料考古归档（PR#3）；**不合 main** |

### 各分支 tip commit

| 分支 | SHA | 作者 | 时间（Asia/Shanghai） | message |
|---|---|---|---|---|
| main | `89fab454f6cc37aa2082c685d6e60cd0a2ed4136` | Cursor Agent | 2026-11-13 01:17:18 Asia/Shanghai | Initial commit |
| pack1 | `5cc76d9814e7090526cba5ec65e1ec7c50b0e117` | Cursor Agent | 2026-11-21 12:19:40 Asia/Shanghai | 入库 2026-11-21 泊泊正式视觉资产候选包 |
| bobo-room-seek | `9e860554aa62aabb9aa882e28a67b83e200b2208` | Cursor Agent | 2026-11-22 02:25:44 Asia/Shanghai | 入库 2026-11-22 泊泊房间寻踪 HTML Demo |
| archaeology | `f041ac160c9d88dfe641e1a86f87f4e140ee76e3` | Cursor Agent | 2026-12-08 18:57:02 Asia/Shanghai | 入库 2026-12-08 眠语全过程资料考古交付 |

**main 内容**：根目录仅 `README.md`（9 B）。用户三成果与业务目录均不在 main。

## PR#1 / #2 / #3

> **本轮未执行任何合并。**

### PR#1 — open（未合并）

| 字段 | 值 |
|---|---|
| 标题 | 初始迁入眠语项目资料（第一批：总览、市场调研、BP 说明、财务、README 与版权声明） |
| 状态 | **open**；`merged=false`；`merged_at=null` |
| base ← head | `main` ← `cursor/import-mianyu-pack1-6616` |
| head SHA | `5cc76d9814e7090526cba5ec65e1ec7c50b0e117` |
| mergeable | true；mergeable_state=clean |
| 变更 | +26178 / −1；675 files；12 commits |
| 创建 | 2026-11-13 01:18:12 Asia/Shanghai |
| 最近更新 | 2026-11-21 12:19:47 Asia/Shanghai |
| URL | https://github.com/Mingqi-Cai/Mianyu/pull/1 |

### PR#2 — open（未合并）

| 字段 | 值 |
|---|---|
| 标题 | 入库 2026-11-22 泊泊「房间寻踪」HTML Demo |
| 状态 | **open**；`merged=false`；`merged_at=null` |
| base ← head | `main` ← `cursor/import-bobo-room-seek-286a` |
| head SHA | `9e860554aa62aabb9aa882e28a67b83e200b2208` |
| mergeable | true；mergeable_state=clean |
| 变更 | +4493 / −0；21 files；1 commit |
| 创建/更新 | 2026-11-22 02:26:00 Asia/Shanghai |
| URL | https://github.com/Mingqi-Cai/Mianyu/pull/2 |
| 入库路径 | `04_Demo/产品原型/20261122-bobo-room-seek/` |

### PR#3 — open（资料考古归档；**不合 main**）

| 字段 | 值 |
|---|---|
| 标题 | 入库 2026-12-08 眠语全过程资料考古交付 |
| 状态 | **open**；`merged=false`；正文写明「不要合并到 main」 |
| base ← head | `main` ← `cursor/import-archaeology-20261208-9086` |
| head SHA | `f041ac160c9d88dfe641e1a86f87f4e140ee76e3` |
| 路径 | `99_历史版本与归档/资料考古-20261208/` |
| URL | https://github.com/Mingqi-Cai/Mianyu/pull/3 |
| 说明 | 已知为资料考古归档分支，仅供查阅；**本审计不建议、未执行合并** |

## 最新 commit

### main（仅 1 条）

1. `89fab45` · 2026-11-13 01:17:18 Asia/Shanghai · Cursor Agent · Initial commit

### cursor/import-mianyu-pack1-6616（近端若干，新→旧）

1. `5cc76d98` · 2026-11-21 12:19:40 Asia/Shanghai · 入库 2026-11-21 泊泊正式视觉资产候选包
2. `d937eba7` · 2026-11-21 10:23:52 Asia/Shanghai · 入库 2026-11-20 泊泊换皮 HTML Demo（recut-2146）
3. `219ff075` · 2026-11-20 22:30:52 Asia/Shanghai · 入库 2026-11-07 商业报告（GPT生成）原件
4. `dbe6aac9` · 2026-11-20 21:27:06 Asia/Shanghai · 入库 2026-11-20 屏内互动 HTML Demo（影盏这一版）
5. `03a93a49` · 2026-11-20 19:57:04 Asia/Shanghai · 去除夜弦正式目录中与后续迭代重复的验收记录
6. `3e3d122a` · 2026-11-20 19:55:23 Asia/Shanghai · 入库守绒V4b夜弦正式页与视觉复制件
7. `85b49ba6` · 2026-11-20 19:52:10 Asia/Shanghai · 更正 2026-11-20 Design 入库路径
8. `5a331625` · 2026-11-20 19:50:46 Asia/Shanghai · 入库 2026-11-20 Design 草稿与守绒夜弦终验记录
9. `50360be0` · 2026-11-20 19:50:45 Asia/Shanghai · 入库 2026-11-20 CFO 口径对照与询价准备包
10. `8dc59f57` · 2026-11-13 01:21:24 Asia/Shanghai · 迁入眠语 Demo 资料与屏内静态原型
11. `b30e1795` · 2026-11-13 01:20:22 Asia/Shanghai · 迁入眠语 IP 设计与历史归档资料
12. `92475ceb` · 2026-11-13 01:18:02 Asia/Shanghai · 初始迁入眠语项目资料（第一批）
13. （其后接 Initial commit 系谱；pack1 与 main 分叉后叠加入库）

### cursor/import-bobo-room-seek-286a

1. `9e860554` · 2026-11-22 02:25:44 Asia/Shanghai · 入库 2026-11-22 泊泊房间寻踪 HTML Demo（parent=`89fab45`）
2. `89fab45` · Initial commit

## 入库与哈希对比表

### 对照总表（相对用户最新本地期望哈希）

| 成果 | main | pack1 (`import-mianyu-pack1-6616`) | bobo (`import-bobo-room-seek-286a`) | 结论 |
|---|---|---|---|---|
| BP PDF `眠语项目商业计划书.pdf` | NOT_IN_REPO | **NOT_IN_REPO**（`02_商业计划书_BP/BP正文/` 仅有 `尚未撰写.md`，声明正式 BP 正文未写入） | NOT_IN_REPO（分支无 BP 目录） | **NOT_IN_REPO** |
| 市场调研 PDF | NOT_IN_REPO | **MATCH** → `01_市场调研/睡眠经济调研报告/睡眠经济市场调研报告-25页.pdf` @ tip `5cc76d98`；下载实测 SHA256=`08236601a7a1e10793fcc6552e670fc2e146f674d835de90577a2518f1e174f6`；大小 1746997 B 与本地一致（仓内文件名带 `-25页` 后缀，内容同哈希） | NOT_IN_REPO | **MATCH（在 pack1，不在 main）** |
| Demo index.html | NOT_IN_REPO | 有其它 Demo（如 `20261120-html-interactive-bobo/prototype/index.html`），哈希 `998e82fd…`，**≠** 用户期望 | 有 `04_Demo/产品原型/20261122-bobo-room-seek/index.html`；下载 SHA256=`e96815a4a0c6796d378f10267df35e177114b5c58f92b2733e69f9e027dc5429`（与 PR#2 自述一致），**≠** 用户期望 `3fb5703a…`；大小 10120 vs 本地 10515 | **MISMATCH**（仓内最近似=PR#2 房间寻踪，但与用户最新本地不一致） |
| Demo app.js | NOT_IN_REPO | pack1 bobo prototype app.js 哈希 `b3430c3d…`，**≠** 用户期望 | `…/assets/app.js` 下载 SHA256=`bd251fa8673145decbf7bb51c98565dea5162674d1a5b1efa0840145328de3f2`（与 PR#2 自述一致），**≠** 用户期望 `115faa09…`；大小 56115 vs 本地 59647 | **MISMATCH** |

### 细节备注

1. **BP**：pack1 的 `02_商业计划书_BP/BP正文/尚未撰写.md` 写明「正式 BP 正文仍冻结 / 不撰写」；仓内仅有 BP 范本筛选类 PDF，无用户最新 `眠语项目商业计划书.pdf`（838522 B / `002a1324…`）。递归 tree（pack1 tip，`truncated=false`）未出现该文件名或该字节大小。
2. **调研**：用户本地文件名含空格（`睡眠经济市场调研报告 .pdf`）；仓内对应物为 `睡眠经济市场调研报告-25页.pdf`。内容 SHA256 **完全一致** → MATCH。另有 23 页版与「八章·25页现行底稿」异版，未与用户期望哈希比对为 MATCH。
3. **Demo**：用户最新包（index 10515 / app.js 59647）**尚未**以该哈希出现在任一审计分支。PR#2 入库的是较早「房间寻踪」快照（与 PR 正文所列哈希一致），属同源产品线但**非**用户本次提供的最新字节。
4. **PDF 下载限制**：本轮两份关键 PDF/HTML/JS 均成功经 raw 完整下载并算哈希；无因体积截断。若日后大 PDF 受限，应标 NEEDS CONFIRMATION——本轮不适用。
5. **search_code**：GitHub 代码搜索仅索引 default branch（main），故对 PDF/Demo 的 code search 返回 0；路径证据改由 `get_git_tree` / `get_file_contents` 取得。

## 结论与 UNKNOWN/NEEDS CONFIRMATION

### 三成果是否已入库 / 与本地是否一致

| 成果 | 是否入库 | 与本地一致性 |
|---|---|---|
| BP PDF | **否（NOT_IN_REPO）** | 无法一致（仓内无此文件）；BP 正文目录仍为「尚未撰写」占位 |
| 市场调研 PDF | **是（仅 pack1 / PR#1 分支）** | **MATCH**（`-25页.pdf`） |
| Demo（用户最新 index/app.js） | 有相近 Demo 在 PR#2，但**非**用户最新哈希 | **MISMATCH** |

### PR 与分支关系（只读建议，不执行）

- `main` 仍几乎为空；真实资料在 PR#1（pack1）与 PR#2（bobo-room-seek）两条独立 open PR 上，另加 PR#3 考古归档。
- **勿合并 PR#3**（归档不合 main）。
- **本轮不碰 PR#1/#2 合并**；若要将用户最新三成果正式入库，需**新提交/新分支**（BP 首次入库 + Demo 以用户最新哈希覆盖或另开目录），不宜直接假定 PR#2 已含最新 Demo。
- 调研报告已在 pack1 MATCH，合并 PR#1 时该文件会进 main（仍取决于合并策略；本轮不执行）。

### UNKNOWN / NEEDS CONFIRMATION

- **UNKNOWN**：用户最新 Demo 相对 PR#2 房间寻踪的变更集具体 diff 内容（本轮只做哈希/大小，未做语义 diff）。
- **UNKNOWN**：用户 BP PDF 是否存在于仓外其它位置（Drive/本地其它目录）的「待入库」清单状态——本审计仅确认 **GitHub 三分支 + main 无此 blob**。
- **NEEDS CONFIRMATION**：若业务上将「最新 Demo」定义为 PR#2 已入库版本，则与用户本次提供本地包冲突，需产品侧确认以哪份为准。

## 来源附录

- GitHub API：`get_repository`、`list_branches`、`list_commits`、`get_pull_request`(#1/#2/#3)、`get_file_contents`、`get_git_tree`(recursive pack1 + bobo)
- Raw 下载哈希：`睡眠经济市场调研报告-25页.pdf`、`20261122-bobo-room-seek/index.html`、`…/assets/app.js`、pack1 `20261120-html-interactive-bobo` prototype
- 本地：`sha256sum` 于 `/workspace/眠语最新版审计-20261208/00_用户提供最新成果/`
- PR URLs：https://github.com/Mingqi-Cai/Mianyu/pull/1 · https://github.com/Mingqi-Cai/Mianyu/pull/2 · https://github.com/Mingqi-Cai/Mianyu/pull/3
- 报告落盘：`/workspace/眠语最新版审计-20261208/_scratch/github_audit_20261208.md`
- 审计完成时刻：2026-12-08 19:10:45 Asia/Shanghai
