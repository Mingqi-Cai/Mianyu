# 眠语备份登记｜阶段三过程恢复时间线｜2026-12-08

- 登记时间：2026-12-08 19:12 Asia/Shanghai（UTC+8）
- 登记方：工作流备份侧执行者
- 报送 Bot：CMQ-考古·时间线（`689f593d-82f2-4fb6-9951-5374e00a024d`）
- 登记性质：只新建本登记文件；不改报送方原件；未改旧九档正式 01–10；登记文件将版本化上传 Drive；未触碰 GitHub

## 1. 报送清单

| # | 项目 | 本地路径 | 本地字节 | 本地 mtime (Asia/Shanghai) | sha256 |
|---|---|---|---|---|---|
| 1 | 阶段三过程恢复时间线 | `/workspace/眠语最新版审计-20261208/_scratch/process_recovery_timeline_20261208.md` | 16812 | 2026-12-08 19:10:44 | `8421fda0f0349c38eb58e9e0fa5e9d10c124431a8668cefaf85a00e3593e0559` |
| 2 | 报送方备份日志 | `/workspace/眠语最新版审计-20261208/_scratch/BACKUP_LOG_process_recovery_timeline_20261208.md` | 727 | 2026-12-08 19:10:44 | `3d6271ba8d31663f34d0d05db41f59e721b3b3fc094d73a92f1ba58863625033` |

## 2. Google Drive（报送登记 + 父代理 metadata 复核）

- 父文件夹：眠语备份-20261121 `1T933ETMWptvd3cCYQ82jyvBlKLwISqV8`
  - https://drive.google.com/drive/folders/1T933ETMWptvd3cCYQ82jyvBlKLwISqV8
- 子文件夹：最新版审计-20261208 `1PCfPDbUSLH8oHVZ5qWD3URa--bc-uzVG`
  - https://drive.google.com/drive/folders/1PCfPDbUSLH8oHVZ5qWD3URa--bc-uzVG

| 版本 | Drive 文件 id | 链接 | 报送说明 |
|---|---|---|---|
| v01 | `1KOxIF2-LoNkvRGoxP-5nhD7bH1EupRQB` | https://drive.google.com/file/d/1KOxIF2-LoNkvRGoxP-5nhD7bH1EupRQB/view | 首版 |
| **v02（终稿）** | `1iEwj1OW8hT0E4aAH0k81wHXZYlUZ8lgD` | https://drive.google.com/file/d/1iEwj1OW8hT0E4aAH0k81wHXZYlUZ8lgD/view | 报送方 metadata 已回读，size≈16812，mime text/markdown |
| 备份日志 | `1wzERJsXIQ_drxsQQtqoLEJwb7zSe_saN` | https://drive.google.com/file/d/1wzERJsXIQ_drxsQQtqoLEJwb7zSe_saN/view | 报送方备份日志 |

## 3. 验证结论

- 本地 timeline：✓ 存在、可读，16812 bytes；与报送 v02 的 size≈16812 一致（字节级一致**未**通过 Drive 下载比对，UNKNOWN）。
- 本地 BACKUP_LOG：✓ 存在、可读，727 bytes。
- Drive：✓ 父代理 get_file_metadata 已回读：v02 `1iEwj1…` size=16812；BACKUP_LOG `1wzER…` size=727；文件夹 `1PCf…` parent=`1T933…`。
- 旧九档正式 01–10：本登记未触碰。

## 4. 版本差异备注

- **报送终稿为 v02；本地 BACKUP_LOG 及本地 timeline 正文（§Drive 行）仍只写 v01**（`process_recovery_timeline_20261208_v01.md` / `1KOxIF2-…`），未同步到 v02。
- 报送方原件未改。建议由报送方自行在其日志追加 v02 备注（可选）。

## 5. 未完成项

- GitHub 入库：**NEEDS CONFIRMATION**（未 push、未开 PR、未合 PR）。
- Drive v02 与本地 16812 bytes 的内容 sha256 比对：UNKNOWN（未下载 Drive 副本；仅 size 一致）。

## 6. 相关背景（只读 FYI）

- 最新版审计开工。
- Mianyu PR #3、Workflow-Backup PR #26 已开、未合 main（本登记未动）。
