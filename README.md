# chenba.me

陳柏安（Bo An Chen）的個人網站，介紹經歷與作品，支援中文與英文切換。

網站：<https://chenba.me>

## 收錄的作品

| 專案 | 簡介 |
| --- | --- |
| [TX-Observer](https://github.com/CcBAa/TX-Observer) | 台灣期貨與現貨 K 線自動推播系統 |
| WhatEat | AI 智慧餐廳推薦應用程式 |
| KM_CSS | 企業客服滿意度調查與服務管理系統 |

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
| `index.html` | 網站主頁面 |
| `404.html` | 找不到網址時顯示的頁面，路徑一律以 `/` 開頭 |
| `assets/js/lang.js` | 中英文案與語言切換 |
| `assets/js/main.js` | 面板開關與 `#` 連結 |
| `assets/css/main.css` | 網站實際載入的樣式 |
| `assets/sass/` | 模板附的 Sass 原始檔，不會自動編譯成 CSS |
| `images/` | 圖片 |
| `sitemap.xml`、`robots.txt` | 提供給搜尋引擎 |

## 修改文案

1. 在 HTML 找到要改的文字，記下該元素的 `data-i18n` 值，例如 `intro.p2`。
2. 在 `assets/js/lang.js` 搜尋同一個鍵名，修改 `en` 與 `zh` 的內容。
3. 在本機預覽，按右上角的語言按鈕確認兩種語言。

新增頁面時，請同時把網址加進 `sitemap.xml`。

## 授權

版型改自 [HTML5 UP](https://html5up.net) 的 Dimension，採用 [CC BY 3.0](LICENSE.txt)，頁尾須保留出處。原模板說明見 `README.txt`。
