/* ==========================================================================
   Bicasa Official Site — Bilingual Dictionary & UI Controls
   Zero tracking cookies · Optional localStorage for language preference only
   Uses textContent exclusively (never innerHTML)
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "bicasa-lang";
  var STORAGE_THEME_KEY = "bicasa-theme";
  var SUPPORTED = ["en", "zh-TW"];
  var THEMES = ["warm-slate", "daylight"];

  var COPY = {
    en: {
      /* Page Titles & Meta Descriptions */
      "meta.title.home": "Bicasa — Fast, Privacy-First Local & NAS Photo Manager",
      "meta.desc.home":
        "Bicasa is a free, 100% local, zero-telemetry Windows photo and video manager inspired by classic Picasa, built for large local and NAS libraries.",
      "meta.title.privacy": "Privacy Policy — Bicasa",
      "meta.desc.privacy":
        "Bicasa privacy policy for Microsoft Store review: 100% offline local storage, zero telemetry, no personal data collection, and opt-in on-device AI face recognition.",
      "meta.title.license": "License & Third-Party Notices — Bicasa",
      "meta.desc.license":
        "Bicasa Freeware End User License Agreement (EULA), optional InsightFace model notice, and third-party open-source component acknowledgments.",
      "meta.title.download": "Download Bicasa for Windows (v0.4.0)",
      "meta.desc.download":
        "Choose your preferred Bicasa v0.4.0 Windows installer (NSIS setup wizard or Traditional Chinese / English MSI) with direct GitHub Releases downloads and SHA-256 checksums.",
      "meta.title.changelog": "Changelog — Bicasa",
      "meta.desc.changelog":
        "Complete Bicasa release history and version changelog for Windows — new features, bug fixes, and security improvements.",

      /* Navigation & Common Chrome */
      "common.skip": "Skip to content",
      "aria.home": "Bicasa home",
      "aria.versionChangelog": "View v0.4.0 changelog",
      "aria.nav": "Primary navigation",
      "aria.langSwitch": "Language switcher",
      "aria.themeToggle": "Switch between warm-slate dark and daylight light theme",
      "aria.menuOpen": "Toggle navigation menu",
      "aria.storeLink": "Get Bicasa on Microsoft Store",
      "nav.features": "Features",
      "nav.download": "Download",
      "nav.changelog": "Changelog",
      "nav.privacy": "Privacy Policy",
      "nav.license": "License",
      "footer.copy": "© 2026 brandicast. All rights reserved.",
      "footer.note": "Freeware for personal, non-commercial use. Zero telemetry.",
      "footer.privacy": "Privacy Policy",
      "footer.license": "License & Notices",
      "footer.download": "Download",
      "footer.changelog": "Changelog",
      "footer.github": "GitHub",
      "doc.backHome": "Back to Bicasa Home",

      /* Home — Hero */
      "hero.eyebrow": "Windows 10 / 11 · Free · 100% Local · Zero Telemetry",
      "hero.title": "A modern darkroom for your local & NAS photo library.",
      "hero.subtitle":
        "Inspired by classic Picasa, Bicasa delivers instant browsing across thousands of folders, optional offline AI face recognition, and non-destructive editing — keeping every photo strictly on your own drives.",
      "hero.ctaDownload": "Download for Windows (v0.4.0)",
      "hero.ctaStore": "Microsoft Store",
      "hero.meta":
        "Microsoft Store (officially signed) · Direct .msi / setup.exe (v0.4.0, x64) · No account required",

      /* Home — Mockup Window */
      "mock.root": "All Media",
      "mock.folderParent": "2026",
      "mock.folderCurrent": "Kyoto Trip",
      "mock.search": "Search photos, folders, EXIF…",
      "mock.groupLibrary": "Library",
      "mock.navAll": "All Media",
      "mock.navFavorites": "Favorites",
      "mock.navPeople": "People (AI)",
      "mock.groupFolders": "Folders",
      "mock.settings": "Settings & Plugins",
      "mock.aiStatus": "DirectML",
      "mock.statusLeft": "1,284 items · Local SSD WebP Cache",
      "mock.statusRight": "Offline · 0 requests",
      "mock.inspPath": "Z:\\Photos\\2026\\Kyoto Trip",
      "mock.inspExif": "EXIF Details",
      "mock.inspCamera": "Camera",
      "mock.inspLens": "Lens",
      "mock.inspAperture": "Aperture",
      "mock.inspShutter": "Shutter",
      "mock.inspIso": "ISO",
      "mock.inspSize": "Size",
      "mock.inspFaces": "Detected Faces",
      "mock.inspFacesCount": "2 people (offline)",
      "mock.inspEdits": "Edit Recipe",
      "mock.inspEditTag": "Crop 3:2 · Non-destructive",
      "mock.caption":
        "Interface preview — calm darkroom three-pane layout designed so your photographs stay in focus.",

      /* Home — Features */
      "features.kicker": "Core Capabilities",
      "features.title": "Native Rust speed, built for real-world photo libraries.",
      "features.desc":
        "Lightweight, low-overhead, and strictly local — engineered for responsive browsing, offline AI discovery, and full ownership of your files.",

      "feat1.title": "Built for Large Local & NAS Libraries",
      "feat1.desc":
        "Lazy-loaded folder trees, local SSD WebP caching, and per-NAS concurrency throttling keep TB-scale SMB libraries smooth and responsive. Offline drives never wipe your index — safely relocate moved folders with all tags intact.",
      "feat2.title": "100% Offline AI Face Recognition",
      "feat2.desc":
        "Opt-in on-device inference with no account, cloud upload, photo limits, or subscription. Automatic DirectML GPU / CPU fallback accelerates AMD, NVIDIA, and Intel hardware — with multi-person AND / OR filtering for group shots.",
      "feat3.title": "Virtual Albums & Offline Memories",
      "feat3.desc":
        "Organize without moving or duplicating originals using custom virtual albums and offline curated memories — On This Day, People Highlights, Rediscover, and seasonal Year in Review, with one-click shuffle and Save as Album.",
      "feat4.title": "Non-Destructive Edits, Multi-Drag & Export",
      "feat4.desc":
        "100% full-frame lossless crop and straighten keep originals untouched. Ctrl/Shift multi-select with a floating batch bar lets you drag multiple files straight into external apps or export flat / folder-preserving copies safely.",
      "feat5.title": "Zero Telemetry, Ownership & Multilingual",
      "feat5.desc":
        "One-click SQLite safe backup and a unified custom cache/AI storage folder keep data strictly yours. Built-in Traditional Chinese and English plus custom JSON language packs, with optional plugins for HEIC, RAW, and FFmpeg video.",
      "feat6.title": "Native Rust Core, Lean & Responsive",
      "feat6.desc":
        "Built on a lightweight native Rust backend and fast virtualized UI with low memory overhead, non-blocking async indexing, and crisp decoding for everyday photos and MP4/WebM video.",

      /* Release Highlights — v0.4.0 */
      "whatsNew.badge": "v0.4.0",
      "whatsNew.title": "What’s New in v0.4.0",
      "whatsNew.link": "Full release notes",
      "whatsNew.item1.title": "Custom Virtual Albums & Curated Memories",
      "whatsNew.item1.desc":
        "Group photos without moving originals, and enjoy offline On This Day, People Highlights, Rediscover, and seasonal Year in Review with shuffle & Save as Album.",
      "whatsNew.item2.title": "Global Multi-Select & Multi-File Drag",
      "whatsNew.item2.desc":
        "Ctrl/Shift select across library views with a floating batch bar for favorites, albums, and export — or drag multiple files straight into external apps.",
      "whatsNew.item3.title": "Database v6 Tuning & NAS Concurrency Limits",
      "whatsNew.item3.desc":
        "Reworked SQLite indexes eliminate page-thrashing on huge libraries, paired with per-NAS throttling and two-phase non-blocking background indexing.",
      "whatsNew.item4.title": "Instant Lightbox & Return Stack",
      "whatsNew.item4.desc":
        "Async read commands and a horizontally virtualized filmstrip make double-click viewing snappy, with a unified back stack to return right where you left off.",
      "whatsNew.item5.title": "Full-Frame Crop Editor & Memory Sorting",
      "whatsNew.item5.desc":
        "Crop opens at 100% full-frame with layered handles and fading rule-of-thirds guides, plus local sort overrides inside curated memory albums.",
      "whatsNew.item6.title": "Flat / Tree Export & Polished UI",
      "whatsNew.item6.desc":
        "Choose flat or folder-preserving batch export with collision guards, flicker-free theme startup, a dedicated About tab, and calmer dual-orbit loaders.",

      /* Home — Download & System Requirements */
      "download.kicker": "Download & Requirements",
      "download.title": "Simple setup on Windows 10 and 11.",
      "download.desc":
        "Install the officially Microsoft-signed version from the Microsoft Store (v0.4.0 in review), or grab the direct v0.4.0 installer (.msi / setup.exe) from GitHub Releases.",

      "req.title": "System Requirements",
      "req.osLabel": "Operating System",
      "req.osValue": "Windows 10 / Windows 11 (64-bit, x64)",
      "req.ramLabel": "Memory",
      "req.ramValue":
        "4 GB+ RAM for everyday browsing; 8 GB+ RAM recommended (16 GB+ for best experience) when using offline AI face recognition or managing TB-scale / 100k+ photo libraries.",
      "req.wvLabel": "WebView2 Runtime",
      "req.wvValue":
        "Microsoft Edge WebView2 Runtime (installed automatically by the setup wizard if missing).",
      "req.rtLabel": "Runtime Libraries",
      "req.rtValue":
        "VC++ Runtime DLLs and DirectML.dll are bundled app-locally so clean systems launch directly.",

      "dec.title": "Optional External Decoders",
      "dec.note":
        "Not bundled to keep the installer lean. Native support covers JPG, PNG, WebP, GIF, BMP, TIFF, MP4, WebM, and embedded RAW previews. Install these tools yourself if needed:",
      "dec.ffmpegFormats": "AVI, WMV, MKV, MOV, MTS, 3GP thumbnails & playback",
      "dec.heifFormats": "HEIC / HEIF image decoding & previews",
      "dec.rawFormats": "Fallback decoding for RAW files without embedded preview",

      "smart.title": "Windows Defender SmartScreen Notice (Unsigned v0.4.0 Installers)",
      "smart.body":
        "The direct v0.4.0 installers (.msi / setup.exe) do not yet carry a commercial Code Signing Certificate, so Windows may display an “Unknown publisher” warning on first launch. Please verify the SHA-256 checksum against the GitHub Releases notes before running:",
      "smart.codeLabel": "PowerShell SHA-256 Verification",
      "smart.copy": "Copy",
      "smart.copied": "Copied",
      "smart.foot":
        "After confirming the hash matches, click “More info → Run anyway” to proceed. Prefer zero SmartScreen prompts? Install the officially Microsoft-signed version from the Microsoft Store (v0.4.0 in review).",
      "download.ctaPrimary": "Choose Installer & Download (v0.4.0)",
      "download.ctaStore": "Get on Microsoft Store",
      "download.ctaAllReleases": "View GitHub Releases",
      "download.ctaPrivacy": "Read Privacy Policy",

      /* Download Selection Page */
      "dl.title": "Download Bicasa",
      "dl.lead":
        "Choose the Windows installer package that fits your preference. Every direct installer is served from GitHub Releases (v0.4.0), or install the officially signed build from the Microsoft Store (v0.4.0 in review).",
      "dl.metaVerLabel": "Version:",
      "dl.metaVer": "v0.4.0",
      "dl.metaPlatformLabel": "Platform:",
      "dl.metaPlatform": "Windows 10 / 11 (64-bit x64)",
      "dl.metaLicenseLabel": "License:",
      "dl.metaLicense": "Freeware · Personal Use",

      "dl.opt1.type": "NSIS Installer",
      "dl.opt1.badge": "Recommended",
      "dl.opt1.title": "Standard Setup Wizard",
      "dl.opt1.desc":
        "Best choice for most users. Built-in zh-TW / English selector and an optional uninstaller checkbox to remove default app data (never deletes your photo library or custom cache folder).",
      "dl.opt1.size": "Size: 19.8 MB · 64-bit x64",
      "dl.opt1.btn": "Download setup.exe",

      "dl.opt2.type": "WiX Windows Installer",
      "dl.opt2.title": "MSI Package (繁體中文)",
      "dl.opt2.desc":
        "Native WiX Windows Installer (.msi) with a Traditional Chinese setup interface. Convenient for standard MSI deployment.",
      "dl.opt2.size": "Size: 25.3 MB · 64-bit x64",
      "dl.opt2.btn": "Download zh-TW.msi",

      "dl.opt3.type": "WiX Windows Installer",
      "dl.opt3.title": "MSI Package (English)",
      "dl.opt3.desc":
        "Native WiX Windows Installer (.msi) with an English setup interface. Convenient for standard MSI deployment.",
      "dl.opt3.size": "Size: 25.3 MB · 64-bit x64",
      "dl.opt3.btn": "Download en-US.msi",

      "dl.storeNote":
        "Officially Microsoft-signed (v0.4.0 in review, with OS auto-updates)",
      "dl.allVersions": "View all versions & release notes on GitHub",

      "dl.checksum.title": "SHA-256 Checksums & Verification",
      "dl.checksum.file": "File",
      "dl.checksum.size": "Size",
      "dl.checksum.hash": "SHA-256",
      "dl.reqTitle": "System Requirements & Optional Decoders",

      /* Changelog Page */
      "changelog.title": "Changelog",
      "changelog.lead":
        "Track every milestone in Bicasa — new features, stability fixes, and security hardening across releases.",
      "changelog.metaLatestLabel": "Latest:",
      "changelog.metaLatest": "v0.4.0 (2027-01-03)",
      "changelog.metaSourceLabel": "Archive:",
      "changelog.metaSourceLink": "GitHub Releases",
      "changelog.noscript":
        "JavaScript is required to render the full changelog timeline. You can also view releases directly on GitHub.",

      /* Privacy Policy Page */
      "privacy.title": "Privacy Policy",
      "privacy.lead":
        "Bicasa is built around a strict promise: your photos, videos, and face recognition data belong exclusively to you and remain on your device.",
      "privacy.metaDateLabel": "Effective Date:",
      "privacy.metaDate": "2026-12-28",
      "privacy.metaAppLabel": "Application:",
      "privacy.metaApp": "Bicasa (Windows Desktop, v0.3.3)",
      "privacy.metaPubLabel": "Publisher:",
      "privacy.metaPub": "brandicast",

      "privacy.sum1Label": "Data Collection",
      "privacy.sum1Value": "Zero personal data, telemetry, or tracking SDKs",
      "privacy.sum2Label": "AI Processing",
      "privacy.sum2Value": "100% offline & opt-in on your local GPU/CPU",
      "privacy.sum3Label": "Network Access",
      "privacy.sum3Value": "Offline by default; model download only on consent",

      "privacy.s1.title": "1. Scope & Publisher",
      "privacy.s1.p1":
        "This Privacy Policy applies to the Bicasa Windows desktop application published by brandicast and this official website hosted on GitHub Pages.",
      "privacy.s1.p2":
        "This static website contains no analytics scripts, advertising trackers, external CDNs, or tracking cookies. If you manually toggle the display language, only your language choice (zh-TW or en) may be saved locally in browser localStorage.",

      "privacy.s2.title": "2. No Personal Data Collection",
      "privacy.s2.p1":
        "Bicasa does not require an account and does not collect, sell, rent, or transmit any personal or diagnostic information, including:",
      "privacy.s2.li1": "Names, email addresses, account credentials, or contact details.",
      "privacy.s2.li2": "IP addresses, hardware/device identifiers, or geolocation data.",
      "privacy.s2.li3": "Usage telemetry, behavioral analytics, or automatic crash reports.",
      "privacy.s2.li4": "Advertising IDs or third-party tracking SDK payloads.",

      "privacy.s3.title": "3. Local Photos & AI Face Recognition Data",
      "privacy.s3.callout":
        "All photos, videos, EXIF metadata, thumbnail caches, non-destructive edit recipes, detected face boxes, person names, and AI face embeddings are stored exclusively on your local disk and are never uploaded to brandicast or any third-party server.",
      "privacy.s3.p1":
        "Application data is stored locally at the following locations on your Windows device:",
      "privacy.s3.li1Prefix": "Core database & settings: ",
      "privacy.s3.li1Suffix": " (plus optional user language packs under locales\\).",
      "privacy.s3.li2Prefix": "Cache & AI data directory: defaults to ",
      "privacy.s3.li2Suffix":
        " (containing cache\\ thumbnails, face_thumbs\\ avatars, and models\\ downloaded AI weights). You may relocate this directory to another local drive in Settings → Storage & Cache.",
      "privacy.s3.p2":
        "AI face recognition is strictly opt-in and runs 100% offline via local ONNX Runtime (DirectML GPU or CPU fallback). Face embeddings are used solely for local clustering and search within your own library.",

      "privacy.s4.title": "4. The Only Outbound Network Connection",
      "privacy.s4.p1":
        "Bicasa operates completely offline during library indexing, browsing, editing, exporting, and AI face scanning.",
      "privacy.s4.p2":
        "The sole exception occurs when you explicitly visit Settings → AI & GPU, review the upstream model license notice, and click Download for an optional InsightFace model (buffalo_l or buffalo_sc). Only then does Bicasa connect over HTTPS to GitHub Releases with strict host allowlisting and pinned SHA-256 checksum verification:",
      "privacy.s4.li1": "github.com",
      "privacy.s4.li2": "objects.githubusercontent.com",
      "privacy.s4.li3": "release-assets.githubusercontent.com",

      "privacy.s5.title": "5. Optional External Decoders",
      "privacy.s5.p1":
        "If you choose to install and configure optional command-line tools (FFmpeg, heif-convert, ImageMagick, or dcraw / RawTherapee CLI), Bicasa invokes those executables strictly locally on your machine to decode formats and generate thumbnails.",

      "privacy.s6.title": "6. Local Data Control & Complete Deletion",
      "privacy.s6.p1": "You retain complete control over every byte Bicasa writes on your device:",
      "privacy.s6.li1":
        "Clear thumbnail caches, reset all face data and avatars, or delete downloaded AI models at any time inside Bicasa settings.",
      "privacy.s6.li2Prefix":
        "When uninstalling with the NSIS setup.exe uninstaller, you may optionally check the box to clear default app data under ",
      "privacy.s6.li2Suffix":
        " (it never deletes your photo libraries or custom cache folders). For MSI installs or relocated storage directories, delete those folders manually after uninstalling.",

      "privacy.s7.title": "7. Policy Updates & Contact",
      "privacy.s7.p1":
        "We may update this Privacy Policy as Bicasa evolves (for example, when future optional offline features are introduced). Updates will be posted on this page with a revised effective date.",
      "privacy.s7.p2Prefix":
        "For privacy questions or Microsoft Store review inquiries, please contact us via GitHub Issues: ",

      /* License & Third-Party Notices Page */
      "license.title": "License & Third-Party Notices",
      "license.lead":
        "Bicasa is provided as freeware for personal, non-commercial use. This page summarizes the Bicasa EULA, optional AI model terms, and major third-party open-source components.",
      "license.metaVerLabel": "Version:",
      "license.metaVer": "v0.4.0",
      "license.metaTypeLabel": "License:",
      "license.metaType": "Freeware (Personal, Non-Commercial Use)",
      "license.metaPubLabel": "Copyright:",
      "license.metaPub": "© 2026 brandicast. All rights reserved.",

      "license.s1.title": "1. Bicasa Freeware End User License Agreement (EULA)",
      "license.s1.p1":
        "Subject to the terms below, brandicast grants you a free, non-exclusive, non-transferable, revocable license to download, install, and use Bicasa on personal devices solely for personal, non-commercial purposes.",
      "license.s1.li1":
        "No commercial resale: You may not sell, rent, lease, sublicense, or otherwise commercially exploit Bicasa in whole or in part.",
      "license.s1.li2":
        "No unauthorized repackaging: You may not modify, mirror, repackage, or redistribute the installer or binaries without prior written permission from brandicast.",
      "license.s1.li3":
        "No reverse engineering: Except as expressly permitted by applicable law, you may not reverse engineer, decompile, or disassemble the software.",
      "license.s1.li4":
        "Preserve notices: You may not remove or alter copyright, trademark, or third-party license notices included with the software.",
      "license.s1.boxTitle": "Warranty Disclaimer & Limitation of Liability",
      "license.s1.boxBody1":
        "THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NONINFRINGEMENT. YOU ASSUME ALL RISK AS TO QUALITY, PERFORMANCE, AND DATA SAFETY.",
      "license.s1.boxBody2":
        "IN NO EVENT SHALL brandicast BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING LOSS OF DATA, PHOTOGRAPHS, OR FILES) ARISING OUT OF THE USE OF THE SOFTWARE. All title and rights remain with brandicast. Failure to comply terminates this license automatically.",

      "license.s2.title": "2. Optional AI Model Weights (Not Bundled)",
      "license.s2.p1":
        "Optional InsightFace pretrained face recognition weights (buffalo_l / buffalo_sc v0.7) are NOT bundled inside the Bicasa installer or repository.",
      "license.s2.p2":
        "They are downloaded on demand only after you explicitly review the license notice and choose to download them inside Settings → AI & GPU. Upstream InsightFace model weights are governed separately by their non-commercial research and personal-use terms; commercial use is prohibited without separate upstream licensing.",
      "license.s2.linkLabel": "Upstream InsightFace Releases (v0.7)",

      "license.s3.title": "3. Bundled Microsoft Redistributable Binaries",
      "license.s3.li1Prefix": "Microsoft DirectML (DirectML.dll): ",
      "license.s3.li1":
        "© Microsoft Corporation. Distributed solely as part of Bicasa for Windows DirectML GPU acceleration and may not be separated or redistributed standalone.",
      "license.s3.li2Prefix": "Microsoft Visual C++ 2015–2022 Runtime (app-local x64 DLLs): ",
      "license.s3.li2":
        "© Microsoft Corporation. Deployed alongside bicasa.exe (msvcp140.dll, msvcp140_1.dll, vcruntime140.dll, vcruntime140_1.dll) so clean Windows 10/11 systems launch without a separate runtime install.",

      "license.s4.title": "4. Major Third-Party Open-Source Components",
      "license.s4.p1":
        "Bicasa builds on outstanding open-source software. Each component remains governed by its respective license:",
      "license.table.comp": "Component",
      "license.table.license": "License",
      "license.table.role": "Role / Notes",
      "license.row.tauri": "Desktop windowing container & plugin system",
      "license.row.react": "Frontend UI framework & virtualized grid",
      "license.row.sqlite": "Embedded local database & FTS5 search",
      "license.row.ort": "Local ONNX Runtime AI inference engine",
      "license.row.libwebp": "WebP thumbnail encoding (with WebM patent grant)",
      "license.row.tls": "HTTPS TLS stack & Mozilla root certificates",
      "license.row.image": "Native image decoding, resizing & EXIF parsing",
      "license.row.lucide": "Minimalist UI iconography",
      "license.s4.notePrefix":
        "For the complete itemized list of crates, packages, versions, and full license texts, please refer to ",
      "license.s4.noteSuffix": " inside your Bicasa installation directory.",

      "license.s5.title": "5. MPL-2.0 Source Availability Notice",
      "license.s5.p1":
        "The following unmodified Rust crates are licensed under the Mozilla Public License Version 2.0 (MPL-2.0). Their complete source code is available from the upstream repositories below:",
      "license.s5.fullText": "Full MPL-2.0 license text"
    },

    "zh-TW": {
      /* Page Titles & Meta Descriptions */
      "meta.title.home": "Bicasa — 極速、零遙測的本機與 NAS 相片管理軟體",
      "meta.desc.home":
        "Bicasa 致敬經典 Picasa，專為 Windows 打造免費、純本機、零遙測的現代暗房相片管理軟體，支援大型 NAS 圖庫極速瀏覽與離線 AI 人臉辨識。",
      "meta.title.privacy": "隱私權政策 — Bicasa",
      "meta.desc.privacy":
        "Bicasa 隱私權政策（供 Microsoft Store 審查使用）：100% 本機離線儲存、零遙測、不收集任何個人資料，AI 人臉辨識完全選用且絕不上傳。",
      "meta.title.license": "授權條款與第三方聲明 — Bicasa",
      "meta.desc.license":
        "Bicasa 免費專有軟體授權條款（Freeware EULA）、選用 InsightFace 模型聲明與主要第三方開源元件致謝。",
      "meta.title.download": "下載 Bicasa Windows 版（v0.4.0）",
      "meta.desc.download":
        "選擇適合你的 Bicasa v0.4.0 Windows 安裝檔（NSIS 安裝精靈或繁體中文／英文 MSI），由 GitHub Releases 直連下載並附 SHA-256 校驗碼。",
      "meta.title.changelog": "更新紀錄 — Bicasa",
      "meta.desc.changelog":
        "Bicasa Windows 版完整版本更新紀錄，包含各里程碑的新功能、問題修正與資安發布說明。",

      /* Navigation & Common Chrome */
      "common.skip": "跳至主要內容",
      "aria.home": "返回 Bicasa 首頁",
      "aria.versionChangelog": "檢視 v0.4.0 更新紀錄",
      "aria.nav": "主要導覽",
      "aria.langSwitch": "語言切換",
      "aria.themeToggle": "切換暖灰深色與日光淺色佈景",
      "aria.menuOpen": "展開或收合導覽選單",
      "aria.storeLink": "前往 Microsoft Store 取得 Bicasa",
      "nav.features": "功能亮點",
      "nav.download": "下載安裝",
      "nav.changelog": "更新紀錄",
      "nav.privacy": "隱私權政策",
      "nav.license": "授權條款",
      "footer.copy": "© 2026 brandicast. All rights reserved.",
      "footer.note": "免費供個人非商業使用 · 純本機零遙測。",
      "footer.privacy": "隱私權政策",
      "footer.license": "授權與第三方聲明",
      "footer.download": "下載安裝",
      "footer.changelog": "更新紀錄",
      "footer.github": "GitHub",
      "doc.backHome": "返回 Bicasa 首頁",

      /* Home — Hero */
      "hero.eyebrow": "Windows 10 / 11 · 免費 · 純本機 · 零遙測",
      "hero.title": "為本機與 NAS 相片庫打造的現代暗房。",
      "hero.subtitle":
        "致敬經典 Picasa 的輕快直覺體驗，在數千個資料夾之間秒速瀏覽，搭配可選離線 AI 人臉辨識與非破壞性編輯——每一張照片永遠只留在你自己的硬碟裡。",
      "hero.ctaDownload": "下載 Windows 版（v0.4.0）",
      "hero.ctaStore": "Microsoft Store",
      "hero.meta":
        "提供 Microsoft Store 官方簽章版與直連 .msi / setup.exe（v0.4.0, x64）· 無須註冊帳號",

      /* Home — Mockup Window */
      "mock.root": "全部媒體",
      "mock.folderParent": "2026",
      "mock.folderCurrent": "京都旅行",
      "mock.search": "搜尋照片、資料夾、EXIF…",
      "mock.groupLibrary": "圖庫",
      "mock.navAll": "全部媒體",
      "mock.navFavorites": "收藏",
      "mock.navPeople": "人物 (AI)",
      "mock.groupFolders": "資料夾",
      "mock.settings": "設定與外掛",
      "mock.aiStatus": "DirectML",
      "mock.statusLeft": "1,284 個項目 · 本地 SSD WebP 快取",
      "mock.statusRight": "離線運作 · 0 次連線",
      "mock.inspPath": "Z:\\Photos\\2026\\京都旅行",
      "mock.inspExif": "EXIF 相機資訊",
      "mock.inspCamera": "機身",
      "mock.inspLens": "鏡頭",
      "mock.inspAperture": "光圈",
      "mock.inspShutter": "快門",
      "mock.inspIso": "ISO",
      "mock.inspSize": "尺寸",
      "mock.inspFaces": "偵測人臉",
      "mock.inspFacesCount": "2 位人物（離線辨識）",
      "mock.inspEdits": "編輯紀錄",
      "mock.inspEditTag": "裁切 3:2 · 非破壞性",
      "mock.caption": "介面示意圖 — 安靜克制的暗房三欄式骨架，讓照片永遠是主角。",

      /* Home — Features */
      "features.kicker": "核心特色",
      "features.title": "原生 Rust 核心，為真實大型圖庫打造的高效暗房。",
      "features.desc":
        "輕量低耗能、高速反應且純本機離線——兼顧超大圖庫穩定瀏覽、智慧回憶整理與檔案完整自主權。",

      "feat1.title": "專為大型本機與 NAS 圖庫打造",
      "feat1.desc":
        "懶載入目錄樹、本地 SSD WebP 快取與每 NAS 併發限流保護，讓 TB 級網路磁碟維持流暢高速。外接碟或 NAS 離線時絕不誤刪索引，支援安全重新定位並完整保留紀錄。",
      "feat2.title": "100% 離線 AI 人臉辨識",
      "feat2.desc":
        "免帳號、免雲端、不限張數、無訂閱限制的本機推論。支援 DirectML（AMD / NVIDIA / Intel）與 CPU 自動切換，輕鬆以多人交集（AND）／聯集（OR）找出合照。",
      "feat3.title": "自訂虛擬相簿與離線精選回顧",
      "feat3.desc":
        "不搬動、不複製原檔即可建立自訂虛擬相簿，並提供歷史上的今天、人物精選、重溫那段時光與跨年限定年度回顧（支援一鍵換一批與另存相簿）。",
      "feat4.title": "非破壞性編輯、複選拖曳與匯出",
      "feat4.desc":
        "100% 滿版預設無損轉正與裁切，絕不覆寫原檔。支援全圖庫 Ctrl/Shift 複選與浮動批次操作條，可多檔直接拖曳至外部程式，或以扁平／保留相對目錄安全匯出。",
      "feat5.title": "零遙測、資料自主與外掛／多語支援",
      "feat5.desc":
        "一鍵安全備份 SQLite 資料庫與統一自訂快取／AI 目錄，資料完全自主。支援外掛式擴充 HEIC / RAW / FFmpeg 格式，內建繁中／英文並可匯入自訂 JSON 語言包。",
      "feat6.title": "Rust 原生核心，輕量低耗能",
      "feat6.desc":
        "採用原生 Rust 後端與高速虛擬化介面，低耗能高反應；雙階段非阻塞索引與流暢原生解碼，輕鬆掌握日常照片與 MP4 / WebM 影片瀏覽。",

      /* Release Highlights — v0.4.0 */
      "whatsNew.badge": "v0.4.0",
      "whatsNew.title": "v0.4.0 更新重點",
      "whatsNew.link": "完整更新紀錄",
      "whatsNew.item1.title": "自訂虛擬相簿與離線精選回顧",
      "whatsNew.item1.desc":
        "不搬動原檔建立虛擬相簿，並新增歷史上的今天、人物精選、重溫那段時光與跨年限定年度回顧（含換一批與另存相簿）。",
      "whatsNew.item2.title": "全圖庫複選與多檔原生拖曳",
      "whatsNew.item2.desc":
        "全圖庫支援 Ctrl/Shift 複選與浮動批次操作條（最愛、加入相簿、匯出），並可將多張照片直接拖曳至外部程式。",
      "whatsNew.item3.title": "資料庫 v6 效能重構與 NAS 限流保護",
      "whatsNew.item3.desc":
        "重構 SQLite 覆蓋索引根治超大圖庫頁抖動，搭配每 NAS 併發限流與雙階段非阻塞背景索引，瀏覽與掃臉更順暢。",
      "whatsNew.item4.title": "雙擊秒開圖庫與脈絡返回堆疊",
      "whatsNew.item4.desc":
        "全面非同步讀取與水平虛擬化底部膠捲列讓雙擊開圖更俐落；支援跨檢視脈絡返回並重開原本檢視的照片。",
      "whatsNew.item5.title": "100% 滿版裁切器與回顧區域排序",
      "whatsNew.item5.desc":
        "裁切預設 100% 滿版顯示並分層呈現把柄與淡出九宮格；精選回顧支援獨立區域排序且不影響全域排序設定。",
      "whatsNew.item6.title": "扁平／目錄匯出與介面打磨",
      "whatsNew.item6.desc":
        "批次匯出支援扁平與保留目錄雙模式防覆蓋；加入零閃爍主題預載、獨立「關於」分頁與雙星軌道載入動畫。",

      /* Home — Download & System Requirements */
      "download.kicker": "下載與系統需求",
      "download.title": "在 Windows 10 / 11 上簡單安裝。",
      "download.desc":
        "可從 Microsoft Store 安裝微軟官方數位簽章版（v0.4.0 審核中），或前往 GitHub Releases 下載直連 v0.4.0 安裝檔（.msi / setup.exe）。",

      "req.title": "系統需求",
      "req.osLabel": "作業系統",
      "req.osValue": "Windows 10 / Windows 11（64-bit, x64）",
      "req.ramLabel": "記憶體",
      "req.ramValue":
        "一般瀏覽建議 4 GB 以上 RAM；啟用離線 AI 人臉辨識，或管理 TB 級／數十萬張以上超大圖庫，建議 8 GB 以上 RAM（16 GB 以上體驗更佳）。",
      "req.wvLabel": "WebView2 Runtime",
      "req.wvValue":
        "Microsoft Edge WebView2 Runtime（若系統尚未安裝，安裝精靈將自動下載並補齊）。",
      "req.rtLabel": "執行期元件",
      "req.rtValue":
        "已隨安裝包採用 app-local 部署 VC++ Runtime DLL 與 DirectML.dll，乾淨系統可直接啟動。",

      "dec.title": "選用外部解碼器（非隨附）",
      "dec.note":
        "為保持安裝檔輕量，原生核心已支援 JPG、PNG、WebP、GIF、BMP、TIFF、MP4、WebM 與 RAW 內嵌預覽；如有特殊格式需求可自行選裝：",
      "dec.ffmpegFormats": "AVI、WMV、MKV、MOV、MTS、3GP 舊影片縮圖與轉碼播放",
      "dec.heifFormats": "HEIC / HEIF 影像解碼與預覽",
      "dec.rawFormats": "無內嵌預覽 RAW 檔案的備援解碼器",

      "smart.title": "Windows SmartScreen 提示說明（v0.4.0 未簽章安裝檔）",
      "smart.body":
        "v0.4.0 本機安裝檔（.msi / setup.exe）尚未購買商業程式碼簽章憑證，下載後首次開啟可能會出現「Windows 已保護您的電腦 / 未知的發行者」提示。請先於 PowerShell 比對官方發布頁的 SHA-256 校驗碼：",
      "smart.codeLabel": "PowerShell SHA-256 完整性校驗",
      "smart.copy": "複製指令",
      "smart.copied": "已複製",
      "smart.foot":
        "確認校驗碼完全相符後，點擊提示視窗中的「其他資訊 → 仍要執行」即可繼續安裝。若不想遇到 SmartScreen 提示，也可直接從 Microsoft Store 安裝微軟官方數位簽章版本（v0.4.0 審核中）。",
      "download.ctaPrimary": "選擇安裝檔並下載（v0.4.0）",
      "download.ctaStore": "前往 Microsoft Store",
      "download.ctaAllReleases": "查看 GitHub Releases",
      "download.ctaPrivacy": "檢視隱私權政策",

      /* Download Selection Page */
      "dl.title": "下載 Bicasa",
      "dl.lead":
        "請選擇適合你的 Windows 安裝方式。直連安裝檔皆由公開的 GitHub Releases 提供（v0.4.0），亦可從 Microsoft Store 安裝微軟官方數位簽章版本（v0.4.0 審核中）。",
      "dl.metaVerLabel": "目前版本：",
      "dl.metaVer": "v0.4.0",
      "dl.metaPlatformLabel": "支援平台：",
      "dl.metaPlatform": "Windows 10 / 11（64-bit x64）",
      "dl.metaLicenseLabel": "授權類型：",
      "dl.metaLicense": "免費個人非商業使用",

      "dl.opt1.type": "NSIS 安裝精靈",
      "dl.opt1.badge": "推薦",
      "dl.opt1.title": "標準安裝精靈",
      "dl.opt1.desc":
        "適合大多數使用者。內建繁中／英文選擇器，解除安裝時可勾選一併清除預設 App 資料（絕不會刪除相片圖庫或自訂快取資料夾）。",
      "dl.opt1.size": "檔案大小：19.8 MB · 64-bit x64",
      "dl.opt1.btn": "下載 setup.exe",

      "dl.opt2.type": "WiX Windows Installer",
      "dl.opt2.title": "MSI 安裝檔（繁體中文）",
      "dl.opt2.desc":
        "原生 WiX Windows Installer（.msi）套件，採繁體中文安裝介面，適合習慣使用標準 MSI 部署的使用者。",
      "dl.opt2.size": "檔案大小：25.3 MB · 64-bit x64",
      "dl.opt2.btn": "下載 zh-TW.msi",

      "dl.opt3.type": "WiX Windows Installer",
      "dl.opt3.title": "MSI 安裝檔（English）",
      "dl.opt3.desc":
        "原生 WiX Windows Installer（.msi）套件，採英文安裝介面，適合習慣使用標準 MSI 部署的使用者。",
      "dl.opt3.size": "檔案大小：25.3 MB · 64-bit x64",
      "dl.opt3.btn": "下載 en-US.msi",

      "dl.storeNote":
        "官方微軟簽章版本（v0.4.0 審核中，支援系統自動更新）",
      "dl.allVersions": "前往 GitHub 查看所有歷史版本與更新紀錄",

      "dl.checksum.title": "SHA-256 校驗碼與驗證",
      "dl.checksum.file": "檔案名稱",
      "dl.checksum.size": "大小",
      "dl.checksum.hash": "SHA-256",
      "dl.reqTitle": "系統需求與選用解碼器",

      /* Changelog Page */
      "changelog.title": "更新紀錄",
      "changelog.lead":
        "完整瀏覽 Bicasa 每個公開里程碑的新功能、穩定性修正與資安強化，無須跳轉外部頁面即可掌握更新脈絡。",
      "changelog.metaLatestLabel": "最新版本：",
      "changelog.metaLatest": "v0.4.0（2027-01-03）",
      "changelog.metaSourceLabel": "發布存檔：",
      "changelog.metaSourceLink": "GitHub Releases",
      "changelog.noscript":
        "需啟用 JavaScript 以顯示完整版本時間軸，您亦可直接前往 GitHub Releases 檢視。",

      /* Privacy Policy Page */
      "privacy.title": "隱私權政策",
      "privacy.lead":
        "Bicasa 以隱私優先為核心設計：您的相片、影片與人臉辨識資料完全屬於您自己，永遠留存在您的本機磁碟。",
      "privacy.metaDateLabel": "生效日期：",
      "privacy.metaDate": "2026-12-28",
      "privacy.metaAppLabel": "應用程式：",
      "privacy.metaApp": "Bicasa（Windows 桌面應用程式，v0.3.3）",
      "privacy.metaPubLabel": "發行商：",
      "privacy.metaPub": "brandicast",

      "privacy.sum1Label": "資料收集",
      "privacy.sum1Value": "不收集個人資料、遙測或任何追蹤資訊",
      "privacy.sum2Label": "AI 推論",
      "privacy.sum2Value": "完全選用，100% 於本機 GPU/CPU 離線執行",
      "privacy.sum3Label": "網路連線",
      "privacy.sum3Value": "預設完全離線；僅於同意下載模型時連線",

      "privacy.s1.title": "1. 適用範圍與發行商",
      "privacy.s1.p1":
        "本隱私權政策適用於由 brandicast 發行之 Bicasa Windows 桌面應用程式，以及託管於 GitHub Pages 的本官方靜態網站。",
      "privacy.s1.p2":
        "本官方網站不包含任何第三方分析腳本、廣告追蹤、外部 CDN 或追蹤 Cookie。若您手動切換顯示語言，瀏覽器僅會選擇性於本機 localStorage 記住語言偏好（zh-TW 或 en）。",

      "privacy.s2.title": "2. 不收集任何個人資料",
      "privacy.s2.p1":
        "Bicasa 無須註冊帳號，亦不收集、販售、出租或傳輸任何個人或診斷資料，包括但不限於：",
      "privacy.s2.li1": "姓名、電子郵件地址、帳號憑證或聯絡方式。",
      "privacy.s2.li2": "IP 位址、裝置識別碼或地理位置資訊。",
      "privacy.s2.li3": "使用行為遙測（Telemetry）、統計分析或自動當機診斷報告。",
      "privacy.s2.li4": "廣告識別碼或任何第三方追蹤 SDK 資料。",

      "privacy.s3.title": "3. 本機相片與 AI 人臉辨識資料",
      "privacy.s3.callout":
        "所有照片、影片、EXIF 中繼資料、縮圖快取、非破壞性編輯紀錄、人臉偵測框、人物命名與 AI 人臉特徵向量（Embeddings）完全儲存於使用者本機磁碟，絕不傳輸至 brandicast 或任何第三方伺服器。",
      "privacy.s3.p1": "應用程式產生的所有資料均儲存於您 Windows 裝置的本機位置：",
      "privacy.s3.li1Prefix": "核心資料庫與設定：",
      "privacy.s3.li1Suffix": "（以及 locales\\ 下的使用者自訂語言包）。",
      "privacy.s3.li2Prefix": "快取與 AI 資料目錄：預設位於 ",
      "privacy.s3.li2Suffix":
        "（包含 cache\\ 縮圖與轉碼快取、face_thumbs\\ 人臉頭像與 models\\ 已下載 AI 模型），您可在「設定 → 儲存與快取」中自行切換至其他本機磁碟。",
      "privacy.s3.p2":
        "AI 人臉辨識功能為完全選用（Opt-in），並透過本機 ONNX Runtime（DirectML GPU 或 CPU 降級）100% 離線執行。人臉特徵向量僅用於您本機圖庫中的相似臉分群與搜尋。",

      "privacy.s4.title": "4. 唯一的對外網路連線",
      "privacy.s4.p1":
        "Bicasa 在圖庫索引、瀏覽、編輯、匯出與 AI 人臉掃描期間預設完全離線運作，不會建立任何對外網路連線。",
      "privacy.s4.p2":
        "唯一的例外是當您於「設定 → AI 與硬體」主動閱讀上游模型授權條款並點擊「下載」選用之 InsightFace 人臉模型（buffalo_l 或 buffalo_sc）時，應用程式才會透過強制 HTTPS、主機白名單與釘選 SHA-256 完整性校驗連線至 GitHub Releases 下載模型檔案：",
      "privacy.s4.li1": "github.com",
      "privacy.s4.li2": "objects.githubusercontent.com",
      "privacy.s4.li3": "release-assets.githubusercontent.com",

      "privacy.s5.title": "5. 選裝外部解碼器",
      "privacy.s5.p1":
        "若您自行安裝並指定 FFmpeg、heif-convert、ImageMagick 或 dcraw / RawTherapee CLI 等外部命令列工具，Bicasa 僅會在您的本機裝置呼叫這些程式進行格式解碼與縮圖生成。",

      "privacy.s6.title": "6. 本機資料控制與完全刪除",
      "privacy.s6.p1": "您對 Bicasa 寫入裝置的每一筆資料擁有完整控制權：",
      "privacy.s6.li1":
        "您隨時可於 App 設定中一鍵清除縮圖快取、重置所有人臉資料與頭像，或移除已下載之 AI 模型。",
      "privacy.s6.li2Prefix":
        "若使用 NSIS setup.exe 解除安裝，可自行勾選一併清除預設 App 資料 ",
      "privacy.s6.li2Suffix":
        "（絕不會刪除您的相片圖庫或自訂快取資料夾）；若使用 MSI 安裝或已自訂儲存位置，請於解除安裝後手動刪除該資料夾。",

      "privacy.s7.title": "7. 隱私權政策更新與聯絡方式",
      "privacy.s7.p1":
        "隨 Bicasa 功能演進（例如未來新增其他可選的離線功能），我們可能更新本隱私權政策；所有更新皆會發布於本頁並修訂生效日期。",
      "privacy.s7.p2Prefix":
        "如對本隱私權政策或 Microsoft Store 審查有任何疑問，請透過 GitHub Issues 與我們聯繫：",

      /* License & Third-Party Notices Page */
      "license.title": "授權條款與第三方聲明",
      "license.lead":
        "Bicasa 採免費專有軟體授權（Freeware），僅供個人非商業使用。本頁彙整 EULA 條款、選用 AI 模型說明與主要第三方開源元件致謝。",
      "license.metaVerLabel": "版本：",
      "license.metaVer": "v0.4.0",
      "license.metaTypeLabel": "授權類型：",
      "license.metaType": "免費專有軟體（個人非商業使用）",
      "license.metaPubLabel": "版權所有：",
      "license.metaPub": "© 2026 brandicast. All rights reserved.",

      "license.s1.title": "1. Bicasa 免費專有軟體授權條款（Freeware EULA）",
      "license.s1.p1":
        "在遵守以下條款之前提下，brandicast 授予您免費、非專屬、不可轉讓且可撤銷之授權，僅得於個人裝置上為個人、非商業目的下載、安裝並使用 Bicasa。",
      "license.s1.li1":
        "禁止商業轉售：不得出售、出租、出借、轉授權，或以任何方式對 Bicasa 進行商業營利。",
      "license.s1.li2":
        "禁止未授權重打包：未經 brandicast 事先書面許可，不得修改、鏡像、重新打包或散佈安裝檔與執行檔。",
      "license.s1.li3":
        "禁止逆向工程：除適用法律明確允許之範圍外，不得對本軟體進行逆向工程、反編譯或反組譯。",
      "license.s1.li4":
        "保留版權聲明：不得移除或更動軟體所附之版權、商標或第三方授權聲明。",
      "license.s1.boxTitle": "免責聲明與責任限制（AS IS）",
      "license.s1.boxBody1":
        "本軟體係「按現狀（AS IS）」提供，不附帶任何明示或默示之擔保，包括但不限於適售性、特定用途適用性及未侵權之擔保。使用者須自行承擔使用本軟體之品質、效能與資料安全風險。",
      "license.s1.boxBody2":
        "在任何情況下，brandicast 均不對因使用本軟體所生之任何間接、附帶、特殊或衍生性損害（包括但不限於資料、相片或檔案遺失）負責。本軟體一切智慧財產權均歸 brandicast 所有；若違反條款，本授權將自動終止。",

      "license.s2.title": "2. 選用之 AI 模型權重（未隨附於安裝檔）",
      "license.s2.p1":
        "選用之 InsightFace 預訓練人臉辨識模型權重（buffalo_l / buffalo_sc v0.7）並未隨附於 Bicasa 安裝檔或原始碼儲存庫內。",
      "license.s2.p2":
        "僅在使用者於「設定 → AI 與硬體」主動檢視授權說明並同意下載後，才會按需下載。InsightFace 模型權重獨立受其上游非商業研究與個人使用條款約束；未取得上游授權前嚴禁商業使用。",
      "license.s2.linkLabel": "InsightFace 上游發布頁（v0.7）",

      "license.s3.title": "3. 隨附之 Microsoft 可轉散發元件",
      "license.s3.li1Prefix": "Microsoft DirectML（DirectML.dll）：",
      "license.s3.li1":
        "© Microsoft Corporation。僅隨 Bicasa 一同散發以提供 Windows DirectML GPU 加速，不得拆分或單獨轉散發。",
      "license.s3.li2Prefix": "Microsoft Visual C++ 2015–2022 執行期元件（app-local x64 DLL）：",
      "license.s3.li2":
        "© Microsoft Corporation。隨 bicasa.exe 一同部署（msvcp140.dll、msvcp140_1.dll、vcruntime140.dll、vcruntime140_1.dll），確保乾淨 Windows 10/11 系統可直接啟動。",

      "license.s4.title": "4. 主要第三方開源元件致謝",
      "license.s4.p1":
        "Bicasa 建立在眾多優秀的開源專案之上，各元件皆維持其原始授權條款：",
      "license.table.comp": "元件名稱",
      "license.table.license": "授權條款",
      "license.table.role": "用途說明",
      "license.row.tauri": "桌面原生視窗容器與外掛框架",
      "license.row.react": "前端 UI 框架與虛擬化縮圖牆",
      "license.row.sqlite": "本機嵌入式資料庫與 FTS5 全文搜尋",
      "license.row.ort": "本機 ONNX Runtime AI 推論引擎",
      "license.row.libwebp": "WebP 縮圖編碼（含 WebM 專利授權）",
      "license.row.tls": "HTTPS TLS 加密通訊與 Mozilla 根憑證",
      "license.row.image": "原生圖片解碼、高品質縮放與 EXIF 解析",
      "license.row.lucide": "極簡介面向量圖示",
      "license.s4.notePrefix":
        "完整套件清單、版本號與授權條款全文，請參閱安裝目錄內隨附之 ",
      "license.s4.noteSuffix": " 檔案。",

      "license.s5.title": "5. MPL-2.0 弱著佐權元件原始碼取得聲明",
      "license.s5.p1":
        "下列未經修改之 Rust 套件採用 Mozilla Public License Version 2.0（MPL-2.0）授權，您可於下列上游儲存庫取得完整原始碼：",
      "license.s5.fullText": "檢視 MPL-2.0 授權全文"
    }
  };

  function safeGetStoredLang() {
    try {
      var val = window.localStorage.getItem(STORAGE_KEY);
      if (val && SUPPORTED.indexOf(val) !== -1) {
        return val;
      }
    } catch (_) {
      /* Ignore storage access errors in restricted modes */
    }
    return null;
  }

  function safeSetStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* Ignore storage access errors */
    }
  }

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var queryLang = params.get("lang");
    if (queryLang) {
      if (queryLang.toLowerCase().indexOf("zh") === 0) return "zh-TW";
      if (queryLang.toLowerCase().indexOf("en") === 0) return "en";
    }

    var saved = safeGetStoredLang();
    if (saved) return saved;

    var navLangs =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
    for (var i = 0; i < navLangs.length; i++) {
      var code = String(navLangs[i] || "").toLowerCase();
      if (code.indexOf("zh") === 0) return "zh-TW";
      if (code.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  var currentLang = detectInitialLang();

  function applyLanguage(lang) {
    var dict = COPY[lang] || COPY.en;
    currentLang = lang;
    document.documentElement.lang = lang === "zh-TW" ? "zh-Hant" : "en";

    var pageId = document.body.getAttribute("data-page") || "home";
    var titleKey = "meta.title." + pageId;
    if (dict[titleKey]) {
      document.title = dict[titleKey];
    }

    var descMeta = document.querySelector('meta[name="description"]');
    var descKey = "meta.desc." + pageId;
    if (descMeta && dict[descKey]) {
      descMeta.setAttribute("content", dict[descKey]);
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var aEl = ariaNodes[j];
      var aKey = aEl.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, aKey)) {
        aEl.setAttribute("aria-label", dict[aKey]);
      }
    }

    var langButtons = document.querySelectorAll("[data-lang]");
    for (var k = 0; k < langButtons.length; k++) {
      var btn = langButtons[k];
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    }

    try {
      document.dispatchEvent(new CustomEvent("bicasa:langchange", { detail: { lang: lang } }));
    } catch (_) {
      /* Ignore CustomEvent failure in legacy environments */
    }
  }

  function setupLangButtons() {
    var buttons = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (ev) {
        var next = ev.currentTarget.getAttribute("data-lang");
        if (SUPPORTED.indexOf(next) !== -1 && next !== currentLang) {
          safeSetStoredLang(next);
          applyLanguage(next);
        }
      });
    }
  }

  function setupMobileMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var drawer = document.querySelector("[data-mobile-nav]");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
      var isOpen = drawer.classList.contains("is-open");
      setOpen(!isOpen);
    });

    var links = drawer.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        setOpen(false);
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (ev) {
      if (
        drawer.classList.contains("is-open") &&
        !drawer.contains(ev.target) &&
        !toggle.contains(ev.target)
      ) {
        setOpen(false);
      }
    });
  }

  function copyTextFallback(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      /* Ignore clipboard copy failure */
    }
    document.body.removeChild(textarea);
  }

  function setupCopyButtons() {
    var copyBtns = document.querySelectorAll("[data-copy-target]");
    for (var i = 0; i < copyBtns.length; i++) {
      copyBtns[i].addEventListener("click", function (ev) {
        var btn = ev.currentTarget;
        var targetId = btn.getAttribute("data-copy-target");
        var codeEl = document.getElementById(targetId);
        if (!codeEl) return;

        var text = codeEl.textContent || "";
        var done = function () {
          var dict = COPY[currentLang] || COPY.en;
          btn.textContent = dict["smart.copied"] || "Copied";
          btn.setAttribute("data-copied", "true");
          window.setTimeout(function () {
            var latest = COPY[currentLang] || COPY.en;
            btn.textContent = latest["smart.copy"] || "Copy";
            btn.removeAttribute("data-copied");
          }, 1800);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            copyTextFallback(text);
            done();
          });
        } else {
          copyTextFallback(text);
          done();
        }
      });
    }
  }

  function detectInitialTheme() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("theme");
    if (q && THEMES.indexOf(q) !== -1) return q;
    try {
      var saved = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (saved && THEMES.indexOf(saved) !== -1) return saved;
    } catch (_) {
      /* Ignore storage access errors */
    }
    return "warm-slate";
  }

  var currentTheme = detectInitialTheme();

  function applyTheme(theme) {
    currentTheme = theme;
    if (theme === "daylight") {
      document.documentElement.setAttribute("data-theme", "daylight");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "daylight" ? "#eae8e2" : "#161514");
    }
    var toggles = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].setAttribute("aria-pressed", theme === "daylight" ? "true" : "false");
    }
  }

  function setupThemeToggle() {
    var toggles = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener("click", function () {
        var next = currentTheme === "daylight" ? "warm-slate" : "daylight";
        try {
          window.localStorage.setItem(STORAGE_THEME_KEY, next);
        } catch (_) {
          /* Ignore storage access errors */
        }
        applyTheme(next);
      });
    }
  }

  window.BICASA_GET_LANG = function () {
    return currentLang;
  };

  function init() {
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    setupLangButtons();
    setupThemeToggle();
    setupMobileMenu();
    setupCopyButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
