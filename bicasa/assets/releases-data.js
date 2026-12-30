/* ==========================================================================
   Bicasa Release Notes / Changelog Data
   To add a new release:
   1. Prepend a new object to window.BICASA_RELEASES (newest first).
   2. Set isLatest: true on the newest release and false on the previous one.
   3. Set githubReleaseUrl to the public tag URL (or null if no GitHub release exists).
   4. Provide both "en" and "zh-TW" text for every item.
   Allowed types: "added" | "fixed" | "improved" | "security"
   Optional per-item label override: { label: { en: "...", "zh-TW": "..." } }
   ========================================================================== */

(function () {
  "use strict";

  window.BICASA_RELEASE_UI = {
    en: {
      latest: "Latest",
      downloadPrefix: "Download ",
      viewOnGithub: "View on GitHub",
      tags: {
        added: "Added",
        fixed: "Fixed",
        improved: "Improved",
        security: "Security"
      }
    },
    "zh-TW": {
      latest: "最新版",
      downloadPrefix: "下載 ",
      viewOnGithub: "在 GitHub 查看",
      tags: {
        added: "新功能",
        fixed: "修正",
        improved: "改進",
        security: "資安"
      }
    }
  };

  window.BICASA_RELEASES = [
    {
      version: "v0.3.4",
      date: "2026-12-30",
      isLatest: true,
      githubReleaseUrl: "https://github.com/brandicast/bicasa/releases/tag/v0.3.4",
      items: [
        {
          type: "fixed",
          text: {
            en: "Fixed a permanent transparent scrollbar gutter on the thumbnail grid, eliminating 60fps layout jitter at critical viewport heights (such as 8 columns per row).",
            "zh-TW": "縮圖牆固定透明捲軸槽位，徹底解決每列 8 張等臨界高度下的 60fps 畫面抖動。"
          }
        },
        {
          type: "added",
          text: {
            en: "Asynchronous background detection for missing or offline library roots (with timeout protection; never deletes database records), plus safe relocation for root folders and subfolders with structural sampling safeguards that preserve 100% of face tags, favorites, and crop edits.",
            "zh-TW": "遺失／離線圖庫根目錄背景非同步偵測（逾時保護、絕不誤刪資料庫），並支援根目錄與子資料夾安全重新定位（含抽樣結構防呆，100% 保留人臉、收藏與裁切紀錄）。"
          }
        },
        {
          type: "added",
          text: {
            en: "Multi-select (Ctrl / Shift) and context-menu batch removal of misgrouped photos inside a single-person album, automatically creating one new “Unnamed Person” ready for renaming without being re-absorbed by re-clustering.",
            "zh-TW": "單人相簿支援 Ctrl／Shift 多選與右鍵批次移出誤判照片，自動合建單一新「未命名人物」供重新命名且不再被重新分群吸回。"
          }
        },
        {
          type: "added",
          text: {
            en: "Added one-click safe database backup in Settings → Storage & Cache using SQLite VACUUM INTO atomic single-file snapshots.",
            "zh-TW": "設定頁「儲存與快取」新增一鍵安全備份資料庫（SQLite VACUUM INTO 原子單檔快照）。"
          }
        },
        {
          type: "improved",
          text: {
            en: "Fixed black screen when opening cross-folder Ctrl+K search results and fixed EXIF capture-date search; force refresh now syncs folder tree and canvas immediately with friendly folder-name notifications; added “Open in File Explorer” to the folder tree context menu.",
            "zh-TW": "修正 Ctrl+K 跨資料夾搜尋點開黑畫面與 EXIF 拍攝日期搜尋；強制重整即時同步目錄樹與畫布並以資料夾名稱友善提示；目錄樹右鍵新增「在檔案總管中開啟」。"
          }
        }
      ]
    },
    {
      version: "v0.3.3",
      date: "2026-12-28",
      isLatest: false,
      githubReleaseUrl: "https://github.com/brandicast/bicasa/releases/tag/v0.3.3",
      items: [
        {
          type: "improved",
          text: {
            en: "Adopted the new frameless four-blade optical glass aperture App icon (complete 7-size Windows PE icon synced across taskbar and installers) and switched the default theme to Warm Slate.",
            "zh-TW": "正式換裝全新無底框四片光學玻璃光圈 App 圖示（完整 7 尺寸 Windows PE 圖示與工作列／安裝精靈同步），預設佈景主題調整為「暖灰（Warm Slate）」。"
          }
        },
        {
          type: "security",
          label: {
            en: "Security & Release",
            "zh-TW": "資安與發布"
          },
          text: {
            en: "Enforced strict CSP, stripped test fixture data from release builds, bundled Microsoft-signed DirectML.dll and app-local MSVC CRT runtimes, added pinned SHA-256 verification for AI model downloads, and shipped zh-TW / English NSIS setup wizard and MSI packages.",
            "zh-TW": "啟用嚴格 CSP、正式版剔除測試假資料、隨包內附微軟簽章 DirectML.dll 與 MSVC CRT Runtime、AI 模型下載加入 SHA-256 釘選校驗，並提供繁中／英文 NSIS 安裝精靈與 MSI 安裝包。"
          }
        },
        {
          type: "improved",
          text: {
            en: "Added an optional uninstaller checkbox to clean local app data while explicitly protecting photo libraries and custom cache directories.",
            "zh-TW": "解除安裝可選清理本機 App 資料（明確保護使用者圖庫與自訂快取目錄）。"
          }
        }
      ]
    },
    {
      version: "v0.3.1",
      date: "2026-12-28",
      isLatest: false,
      githubReleaseUrl: null,
      items: [
        {
          type: "added",
          text: {
            en: "Unified person-naming autocomplete input (with CJK IME support and duplicate-name merge confirmation), accurate 2D face-box projection after non-destructive crop and straighten, contextual person back-navigation, and 3 indexing modes when adding a library.",
            "zh-TW": "統一人物命名自動完成輸入框（支援中文 IME 與同名合併確認）、非破壞性裁切與旋轉拉直後的 2D 人臉框精準投影、脈絡式人物返回導覽，以及新增圖庫時可選擇 3 種索引模式。"
          }
        }
      ]
    },
    {
      version: "v0.3.0",
      date: "2026-12-27",
      isLatest: false,
      githubReleaseUrl: null,
      items: [
        {
          type: "added",
          text: {
            en: "Initial complete local/NAS browsing core, non-destructive crop editing, optional external format plugins (HEIC / RAW / FFmpeg), 100% offline AI face recognition and clustering (auto DirectML / CPU detection), multi-person AND/OR filtering and structured batch export, unified cache & AI storage directory, plus zh-TW / English and custom JSON language pack support.",
            "zh-TW": "首版完整本機／NAS 瀏覽核心、非破壞性裁切編輯、可選外掛解碼（HEIC / RAW / FFmpeg）、100% 離線 AI 人臉辨識與分群（DirectML / CPU 自動偵測）、多人交集／聯集篩選與批次結構化匯出、統一快取與 AI 儲存目錄、以及繁中／英文與自訂 JSON 語言包支援。"
          }
        }
      ]
    }
  ];
})();
