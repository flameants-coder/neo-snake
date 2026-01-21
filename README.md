# 🤖 機戰貪吃蛇 (Neo-Snake Prototype)

這是一個基於 **React + TypeScript + Vite** 開發的現代化網頁版貪吃蛇遊戲。項目採用了賽博龐克（Cyberpunk）霓虹美學設計，並整合了輕量級的用戶系統，可追蹤玩家的分數與活動記錄。

## 🌟 功能亮點

- **身份驗證系統**: 錄入代號即可進入系統，記錄每次登入時間。
- **數據持久化**: 使用瀏覽器 `LocalStorage` 儲存用戶歷史戰績與最高分。
- **動態儀表板**: 視覺化顯示玩家統計數據與過往任務（遊戲）記錄。
- **流暢遊戲體驗**: 基於 Canvas 渲染，支援平滑旋轉與邊界穿越（Wall Wrapping）。
- **現代視覺設計**: 霓虹發光效果、磨砂玻璃質感介面。

## 🛠 技術棧

- **前端框架**: [React 19](https://react.dev/)
- **構建工具**: [Vite](https://vitejs.dev/)
- **編程語言**: [TypeScript](https://www.typescriptlang.org/)
- **動畫庫**: [Framer Motion](https://www.framer.com/motion/)
- **圖標庫**: [Lucide React](https://lucide.dev/)
- **核心邏輯**: HTML5 Canvas API

## 🚀 快速開始

### 安裝依賴
在項目根目錄執行：
```bash
npm install
```

### 啟動開發伺服器
```bash
npm run dev
```
啟動後，請訪問終端提示的網址（通常是 `http://localhost:5173`）。

## 🎮 操作指南

| 按鍵 | 功能 |
| :--- | :--- |
| **↑ / ↓ / ← / →** | 控制蛇的移動方向 |
| **空白鍵 (Space)** | 暫停 / 恢復遊戲 |
| **ESC / Home 按鈕** | 結束目前任務並返回大廳 |

## 📊 數據儲存說明

本項目為原型展示版本，所有數據（用戶名、分數、登入時間）均存儲在您的**瀏覽器本地檔案**中。
> [!NOTE]
> 清除瀏覽器快取或使用無痕模式可能會導致本地數據丟失。

---
*Developed by Antigravity AI Project*
