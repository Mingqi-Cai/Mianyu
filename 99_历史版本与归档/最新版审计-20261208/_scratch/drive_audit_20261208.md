# 眠语 · 阶段四 Drive 审计报告（只读）

- 审计时间：2026-12-08 19:08–19:20（Asia/Shanghai，CST / UTC+8）
- 执行者：CMQ-考古·Drive
- 范围：user-Google-drive 只读（search / list_folder / get_file_metadata / read_file / download_file）
- 本阶段：**无上传 / 无创建 / 无移动 / 无修改**

---

## 摘要结论（先写）

1. **「资料考古文档已备份」= 是。**  
   Drive 路径：`眠语备份-20261121` / `资料考古-20261208`（folderId `1Gh-EWiaUJE_tpQDI2LKdnYto2kZ2arMh`）。内含 docs/visual tar.gz、BACKUP_LOG、Notion 考古初检报告等。  
   注意：title 仅搜「资料考古」易 0 命中；实际文件夹名为 `资料考古-20261208`，需 list 父目录或搜 `20261208`/`考古`。

2. **「最新三成果已备份」= 否（全部缺失同内容备份）。**  
   - 最新 BP（sha256 `002a1324…`，838522 B）：Drive **无同名、无同大小、无同哈希**；仅有多份更小旧版。  
   - 最新市场调研（sha256 `08236601…`，1746997 B）：Drive **无同名、无「睡眠经济/市场调研/调研报告」标题命中**；相关商业报告 zip 内 PDF 仅 445205 B，哈希不同。  
   - 最新 Demo（index.html sha256 `3fb5703a…`）：Drive **无 `index.html` 独立文件、无同名「眠语项目 demo」包**；最近似 zip 已下载核验，index 哈希 **不同**。

3. **关键区分：** 资料考古备份 ≠ 用户最新三成果备份。前者已在 Drive；后者待后续阶段上传（本阶段仅列缺项，未上传）。

---

## 本地对照哈希表

目录：`/workspace/眠语最新版审计-20261208/00_用户提供最新成果/`  
本地核验时间：2026-12-08 19:08:16 CST

| # | 本地路径 | size (B) | sha256 | 本地 mtime（CST） |
|---|---|---:|---|---|
| 1 | `眠语项目商业计划书.pdf` | 838522 | `002a132441cd9f910762253d936c5d56e2028bee72948cac3fd3dab91df5763f` | 2026-11-22 15:31 |
| 2 | `睡眠经济市场调研报告 .pdf`（文件名含空格） | 1746997 | `08236601a7a1e10793fcc6552e670fc2e146f674d835de90577a2518f1e174f6` | 2026-11-10 20:52 |
| 3 | `眠语项目 demo/index.html` | 10515 | `3fb5703ad6ea3d5cd503dae0c42e77d09bd9e309e52f969654a174f7971177c5` | 目录约 2026-11-23 16:47 |

Demo 目录合计约 **1976533 B**（含 assets；另有 motion.js/css、dialogue.js、OPEN.txt 等，Drive 近邻 zip 结构不完全一致）。

---

## Drive 备份位置盘点

### A. `眠语备份-20261121`（根）

- folderId：`1T933ETMWptvd3cCYQ82jyvBlKLwISqV8`
- 链接：https://drive.google.com/drive/folders/1T933ETMWptvd3cCYQ82jyvBlKLwISqV8
- created/modified：2026-11-21 11:36:13 CST（UTC `2026-11-21T03:36:13.646Z`）
- parents：My Drive 根（`0ALJ1r3uD3CodUk9PVA`）

| 子项 | id | modified（CST） | 备注 |
|---|---|---|---|
| 01-正式BP | `1ntdbOWSQGD0x8uETG8ZVnsZPJhnVx09A` | 2026-11-21 11:37:36 | BP PDF/zip |
| 02-Demo-已终验与可播放包 | `1ijvldPObfYXX3br_IF015SiT6dv0neJ_` | 2026-11-21 11:37:44 | 多版 Demo zip |
| 03-Demo-工作稿与未入仓 | `18c69W7qC-sdxhGRan_I5s0DEAM_IGZHv` | 2026-11-21 11:37:45 | 非官方/污染稿 |
| 04-IP与视觉 | `1gic0h4xKCgRZ3xVJ-kLMMzvq3iwPBS-v` | 2026-11-21 11:37:45 | IP zip |
| 05-财务与其他眠语资料 | `10AdX9hdydrvStESMwk95xbxHf5UEkf37` | 2026-11-21 11:37:45 | cfo/bp-compare zip |
| 06-尚未终验入库备份 | `1Ra77WYrH9KuvobzAbCG_TRZ1x1tUN394` | 2026-11-21 14:54:35 | 版式修订 BP + 泊泊 Demo 改版 |
| 07-IP人物圣经初稿-尚未终验入库 | `18UEpJ-fy9jb4voUWS0wLOdNeP5q4_bzZ` | 2026-11-21 15:30:33 | IP 故事初稿；含 02-审核与总览 |
| **资料考古-20261208** | `1Gh-EWiaUJE_tpQDI2LKdnYto2kZ2arMh` | **2026-12-08 17:21:37** | **11/21 后唯一新增备份目录** |
| 00-备份说明.md ×2 + .txt | 见下「重复」 | 2026-11-21 11:39 左右 | 重复 |

### B. `资料考古-20261208`（有）

- folderId：`1Gh-EWiaUJE_tpQDI2LKdnYto2kZ2arMh`
- 父：`眠语备份-20261121`
- 链接：https://drive.google.com/drive/folders/1Gh-EWiaUJE_tpQDI2LKdnYto2kZ2arMh

| 文件 | fileId | size | modified（CST） | 判定 |
|---|---|---:|---|---|
| mianyu-archaeology-20261208-docs.tar.gz | `1M0YcaNp6hiwGVHnkZpsAg_WGN5hIvvkD` | 54489 | 2026-12-08 17:21:40 | 考古文档包 |
| mianyu-archaeology-20261208-visual.tar.gz | `1iRjeGWPmdlt7bAGnM2jrQCaiHz_E9YuP` | 28921852 | 2026-12-08 17:21:43 | 考古视觉包 |
| BACKUP_LOG_20261208.md | `1ye7HL875LqDqlXmV9i9IvZdjXERG8Rk-` | 1113 | 2026-12-08 17:21:52 | 日志（旧副本） |
| BACKUP_LOG_20261208.md | `1gxZM4eLI8wzRCmxOa0Cry5WPjgP-gJm4` | 1340 | 2026-12-08 17:22:12 | 日志（重复名） |
| BACKUP_LOG_20261208_v02.md | `1ltlMWh6QTb0lOzGWeOntBBk8XvwDHtpH` | 1574 | 2026-12-08 18:58:10 | 日志 v02（已读） |
| 眠语_Notion考古初检_20261208.md | `123zDMHD_qESb5t21Rbsx8gf-D9XbQlsA` | 26440 | 2026-12-08 18:56:42 | Notion 考古报告 |
| 备份日志_Notion考古初检_20261208.md | `1QEDeIj0qDcLo5-Feb1lT362L3qW-Vwe9` | 1659 | 2026-12-08 18:56:51 | 对应备份日志 |

BACKUP_LOG_v02 自述：docs/visual 为「眠语项目全过程资料考古」交付与证据；**不包含**用户最新 BP / 市场调研 / Demo 三成果。

### C. 2026-11-21 之后的其他备份

| 类型 | 结果 |
|---|---|
| 新建顶层「眠语备份-YYYYMMDD」文件夹 | **未发现**（搜「备份」文件夹仅根与 06） |
| 根下 11/21 当日晚间补档 | **有**：06（~14:54 CST）、07（~15:30 CST）及 IP 轮次文件（部分 modified 至 2026-11-22 01:17 CST，UTC 11-21 晚） |
| 真正跨日新增备份目录 | **仅** `资料考古-20261208`（2026-12-08） |
| 标题含「审计」「全过程」 | **0 命中** |

---

## 最新三成果对照表

| 成果 | 同名 | 同大小 | 同内容（sha256） | Drive 最近似 | 判定 |
|---|---|---|---|---|---|
| BP `眠语项目商业计划书.pdf` | 否（exactName 0） | 否（无 838522） | 否 | `【备份尚未终验入库】…版式修订.pdf` size=786517，Drive 登记 sha256=`e2e725da5cdf8e4c1891e028cd28ef47eee4c1457df8e83259c7dd5ccb03da32`（06/SHA256SUMS.txt）≠ 本地 `002a1324…` | **缺失（仅旧版）** |
| 调研 `睡眠经济市场调研报告 .pdf` | 否 | 否（无 1746997） | 否 | 「睡眠经济」「市场调研」「调研」「调研报告」「报告」(pdf) 标题搜均为 0；commercial-report zip 内 PDF 445205 B / sha256=`97fe1e05…` | **缺失** |
| Demo `眠语项目 demo` / `index.html` | 否（exactName index.html 0） | 否 | **已证否**：下载 `【备份尚未终验入库】眠语-泊泊屏内Demo-20261121-改版.zip`（1811572，zip sha256=`56002f4c…`）→ 内 `index.html` size=5707，sha256=`98b944b531e4f4468c0eff7babf2382f8de2d5a7bc5244cab4d78b7b6918cb40` ≠ 本地 `3fb5703a…`；另 `mianyu-bobo-demo-playable.zip` index sha256=`998e82fd…` 亦不同 | **缺失（仅旧版 Demo zip）** |

### BP 旧版清单（01 / 06）

| 名称 | fileId | size | modified（CST） | 相对最新 |
|---|---|---:|---|---|
| 【备份尚未终验入库】眠语项目商业计划书-20261121-整合终验稿-版式修订.pdf | `1065MgsYg-80CcTyPSW9NhlUXKGZpgSJp` | 786517 | 2026-11-21 14:54:58 | 旧版（最接近体积；哈希已证不同） |
| 眠语项目商业计划书-20261121.pdf | `17yL4o8G9Sh-pr4k2JB43QCWGhurxyOP3` | 377394 | 2026-11-21 11:39:06 | 旧版 |
| 【保留非当前】眠语正式BP-20261120-32p.pdf | `1-HD38n9m5s6y8lY_pHmibfXhh_d0Ie1p` | 378975 | 2026-11-21 11:39:08 | 旧版（标签已标明非当前） |
| 【保留非当前】眠语商业计划书-20261115-基线.pdf | `145vZ7WgwYbthS9V7tCpzuYSm4QGf9FeV` | 335273 | 2026-11-21 11:39:09 | 旧版 |
| 01-mianyu-bp-drafts-full.zip | `1DEiO6tvYjXfQL4SPVOu7I8GptYVK_kzq` | 48215470 | 2026-11-21 11:39:21 | 草稿包（未逐文件开包核最新哈希；体积与命名均非「用户最新单 PDF」）→ **NEEDS CONFIRMATION（若需可下阶段抽检）** |

### Demo 旧版/近邻（节选）

| 名称 | fileId | size | index 核验 |
|---|---|---:|---|
| 【备份尚未终验入库】眠语-泊泊屏内Demo-20261121-改版.zip | `1_UtM5Yo2FW96ci_TxkpJ5_786MG7fzhs` | 1811572 | **已下载**：index `98b944b5…` ≠ 最新 |
| mianyu-bobo-demo-playable.zip | `1sZ8i6ecPDTpACVlBd4Po2bZ3hBK9K-_C` | 1808979 | **已下载**：index `998e82fd…` ≠ 最新 |
| 02-demo-official-* / 03-WORK-* 等多包 | 见 list | 11MB–86MB 级 | 未全量下载；命名为 11/20–11/21 官方或工作稿 → 标 **旧版/非最新**（若需终验可下阶段抽 `index.html`） |

---

## 重复与旧版清单

### 重复（同名多份）

| 名称 | ids | 说明 |
|---|---|---|
| 00-备份说明.md | `1ZJOd2wtyBgJZO8Rpn-SGHfZYpQI3vzOM`、`1bjBJODWEuhP8DbmOxHFBC4ulD7JI_e3h` | 根目录两份同 size 7607 |
| 00-备份说明.txt | `1ltPfgpxiiVxdaf0W3LuZNCgsJawXyEKu` | 同内容体积的 txt 副本 |
| BACKUP_LOG_20261208.md | `1ye7HL875…`、`1gxZM4eLI…` | 考古目录两份不同 size（1113 / 1340） |

### 旧版（相对用户最新三成果）

- 全部 01/06 中 BP PDF（上表）
- 全部 02/03/06 Demo zip（上表；已核两份 index 均非最新）
- `02-ingest-20261107-gpt-commercial-report.zip` 内「商业报告」PDF：非「睡眠经济市场调研报告」

---

## 缺项清单（本阶段待备份，**勿上传**）

| # | 缺项 | 建议入库名（供后续阶段） | 证据 |
|---|---|---|---|
| 1 | 最新 BP | `眠语项目商业计划书.pdf`（或带日期后缀）+ 记录 sha256 `002a1324…` | Drive 无同名/同大小/同哈希 |
| 2 | 最新市场调研 | `睡眠经济市场调研报告 .pdf`（保留空格或规范化文件名并在日志注明）+ sha256 `08236601…` | 标题关键词全库 0 命中 |
| 3 | 最新 Demo 整包 | 建议 zip：`眠语项目 demo` 目录（含 index + assets + md）并附 index sha256 `3fb5703a…` | 现有 Demo zip index 已证不同；且缺 motion.js/css、dialogue.js 等 |

可选（非最新三成果，但审计中可见）：  
- 清理/标注重复 `00-备份说明` 与双份 `BACKUP_LOG_20261208.md`（本阶段未改）。  
- 若需排除 `01-mianyu-bp-drafts-full.zip` 内是否意外含最新 BP：下阶段抽检（本阶段标 NEEDS CONFIRMATION）。

---

## 备份执行情况

- 本阶段动作：**只读审计**（list / search / metadata / read / 必要 download 核哈希）。  
- **无上传、无新建文件夹、无覆盖。**  
- 本地交付：本报告  
  `/workspace/眠语最新版审计-20261208/_scratch/drive_audit_20261208.md`  
- 对照下载暂存（可丢弃）：`_scratch/drive_demo_cmp/`（Demo/commercial zip 解码物）。

### 一句话总判

**资料考古类文档已在 Drive；用户最新 BP、市场调研、Demo 三成果均未以同内容形式备份到 Drive。**
