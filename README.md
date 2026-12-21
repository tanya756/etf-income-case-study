# ETF 息收專區改版｜UI/UX Case Study

整合商品探索、配息資訊與現金流規劃的息收投資主題平台 UI/UX Case Study。

> 本專案為自主設計提案，非國泰投信官方服務；頁面設定 `noindex`，不供搜尋引擎收錄。
> 頁面內所列資料來源與基準日，請見 `index.html` 內各章節說明。

純靜態網站，無建置工具、無框架，可直接部署至 GitHub Pages。

## 專案結構

```
index.html            語意化 HTML、內容、Meta 與資源引用
css/
  tokens.css          CSS Variables（色票、版寬、間距、字體、easing）
  base.css            Reset、基礎樣式、共用元件（導覽、框架、頁尾、返回頂端、圖片檢視 dialog）
  hero.css            Hero 與首頁主視覺
  sections.css        01–06 章節、reveal 動態、響應式版型
  sticky-scroll.css   04 Design Highlights 的 Sticky Scroll 版型、狀態與轉場
js/
  main.js             章節導覽、滾動進度、返回頂端、Prototype 載入、reveal
  sticky-scroll.js    04 核心功能左右同步切換
  image-viewer.js     圖片放大與 Wireframe 前後比較
img/                  設計稿與截圖素材
```

## 載入順序（請勿調換）

CSS：`tokens → base → hero → sections → sticky-scroll`（維持原 Cascade 順序）。
JS：`main → image-viewer → sticky-scroll`，皆置於 `</body>` 前、不使用 module。

所有路徑皆為相對路徑（無開頭 `/`），適用於 GitHub Pages 的專案子路徑。

## 本機預覽

```
python3 -m http.server 8000
```

開啟 http://localhost:8000。

## 作品集整合

於 `js/main.js` 的 `PORTFOLIO` 填入首頁與上下一個專案的網址，即會顯示返回與上下頁導覽。

## 外部資源

- Google Fonts：Inter、Noto Sans TC
- Figma Prototype（點擊後才載入 iframe）
