# chenba.me

陳柏安（Bo An Chen）的個人網站，介紹經歷與作品，支援中文與英文切換。

網站：<https://chenba.me>

## 收錄的作品

| 專案 | 簡介 |
| --- | --- |
| [TX-Observer](https://chenba.me/projects/tx-observer/)（[原始碼](https://github.com/CcBAa/TX-Observer)） | 台灣期貨與現貨 K 線自動推播系統 |
| [WhatEat](https://chenba.me/projects/whateat/) | AI 智慧餐廳推薦應用程式 |
| [KM_CSS](https://chenba.me/projects/km-css/) | 企業客服滿意度調查與服務管理系統 |

## 技術與部署

- 純 HTML、CSS、JavaScript（jQuery），沒有建置流程，也不需要安裝套件。
- 由 GitHub Pages 部署。變更合併到 `main` 後會自動上線。
- 網域由 `CNAME` 指定，請勿刪除或改名。
- 聯絡表單透過 [Formspree](https://formspree.io) 寄送。

## 在自己的電腦預覽

在專案資料夾開啟終端機，執行：

```sh
python -m http.server 8000
```

接著用瀏覽器開啟 <http://localhost:8000>。按 `Ctrl + C` 可停止。

## 檔案結構

| 路徑 | 用途 |
| --- | --- |
| `index.html` | 首頁，含介紹、作品、經歷、關於、聯絡 |
| `projects/<專案>/index.html` | 各專案的獨立頁面，路徑一律以 `/` 開頭 |
| `404.html` | 找不到網址時顯示的頁面，路徑一律以 `/` 開頭 |
| `assets/js/lang.js` | 中文文案與語言切換 |
| `assets/js/main.js` | 首頁的面板開關與 `#` 連結 |
| `assets/js/lightbox.js`、`back-to-top.js` | 截圖放大、回到頂部 |
| `assets/css/main.css` | 網站實際載入的樣式 |
| `assets/sass/` | 模板附的 Sass 原始檔，不會自動編譯成 CSS |
| `images/` | 圖片。`og-*.jpg` 是各專案頁的分享預覽圖（1200×630） |
| `sitemap.xml`、`robots.txt` | 提供給搜尋引擎 |

## 修改文案

每段文字在每種語言只有一份：英文在 HTML，中文在 `assets/js/lang.js`，兩邊用同一個鍵名對應。

1. 在 HTML 找到要改的英文，直接修改，並記下該元素的 `data-i18n` 值，例如 `intro.p2`。
2. 在 `assets/js/lang.js` 搜尋同一個鍵名，修改中文。
3. 在本機預覽，按右上角的語言按鈕確認兩種語言。

## 新增專案頁

1. 複製一個現有的專案資料夾，例如 `projects/whateat/`，改成新名稱。
2. 修改新頁面 `<head>` 內的標題、描述、`canonical`、`og:` 與 `twitter:` 資訊，並放一張分享預覽圖到 `images/`。
3. 換掉內文與 `data-i18n` 鍵名，在 `lang.js` 補上中文。
4. 在 `index.html` 的作品區加一張卡片，並把新網址加進 `sitemap.xml`。

舊的 `/#txobserver`、`/#whateat`、`/#kmcss` 會自動轉到新頁面，對照表在 `index.html` 開頭。

## 授權

版型改自 [HTML5 UP](https://html5up.net) 的 Dimension，採用 [CC BY 3.0](LICENSE.txt)，頁尾須保留出處。原模板說明見 `README.txt`。
