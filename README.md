# GT遊戲加載器指南

## 簡介
GT遊戲加載器用於加載Cocos遊戲，實現遊戲與功能介面分離，使開發者專注於核心功能，加速開發並減少問題。

### 相依專案
- [gtTSLib](https://swissknife.vip/gt/gmt/casino/frontend/gtlibts)

---

## 快速開始
1. 先執行gcloud確認是否有安裝相關工具
```bash
  gcloud --help
```
>*`若出現錯誤，請先安裝 Google CLI 工具。`*
2. **下載專案**：`gtgameloader`
3. **新增遊戲配置**：在 `assets/resources/gameTypes.json` 添加 `gameType` 和名稱。
4. **設定 NPM 私倉**：
   ```bash
   npm config set @gt-npm:registry=https://asia-npm.pkg.dev/gcp-20240315-002/gt-npm/
   npx google-artifactregistry-auth
   npm add @gt-npm/gt-lib-ts 
   ```
>*`若出現權限錯誤，請找Infra團隊確認Google權限`*
1. **更新 NPM**：
   ```bash   
   npm update
   ```
2. **啟動本地伺服器**：
   ```bash   
   cd gtgameloader
   node serverTest
   ```
3. **開啟遊戲**：
   - 透過網址：http://localhost:7456/?GameType=xxxx&sid=xxxxx
   - 使用正確的 `sid` 和 `GameType`。
   - 調整 IDE 端口以符合需求。

### 測試站別或本地 bundle

- 修改 `loadingMgr.ts`
- 設定 `isLoadLocalBundle`：
  - `true`: 從本地 `build/` 文件夾讀取。
  - `false`: 在線獲取包（需正確 `sid` 且包已發布）。
>*`若出現跨域錯誤，需要安裝Chrome CROS插件，。`*
  [CORS](https://chromewebstore.google.com/detail/cross-domain-cors/mjhpgnbimicffchbodmgfnemoghjakai?hl=zh-TW)

---

## 開發遊戲

遵循以下規範，確保遊戲正常運行。

### 資源規範

- **場景命名**：
  - `gameScene` 存於 `[遊戲資料夾]/prefab/`
  - `loadingScene` 存於 `[遊戲資料夾]/prefab/`

- **背景圖片**：
  - `bg_vague_left`、`bg_vague_right`、`bg_vague_bottom`、`bg_vague_top` 放於 `[遊戲資料夾]/texture/bg/`

### 遊戲狀態

設置 `GameStatus` 確保加載器正常運作。

#### 狀態一覽

- 使用 `CommonStore.shared.storeMutation.setData('gameStatus', GameStatus.xxxx);` 通知加載器。
  - **OnGameSetupReady**: 遊戲準備完成，關閉加載頁。
  - **OnReady**: 遊戲準備開始，重置按鈕。
  - **OnGetBeginGameResult**: 獲取遊戲開始數據。
  - **OnReadyToStop**: 開啟急停功能。

---

## 事件管理
讀取器與遊戲的溝通橋樑都仰賴事件管理器的傳遞。
事件管理相關的Key都放在gtTSLib內的gtCommentEvent內
以下事件，除非未使用到該功能，否則必須監聽才能確保流程正常。

### Game 事件
#### 監聽事件
- **EXCHANGE_CREDIT**: 交換餘額。用於監聽系統通知或監視餘額。
- **SPIN**: 觸發遊戲下注事件。監聽下注操作的觸發。
- **STOP_SPIN**: 停止旋轉。監聽停止 SPIN 的動作。
- **BUY_FREEGAME_SPIN**: 觸發購買免費遊戲下注事件。監聽購買行為。

#### 呼叫加載器事件
- **PRE_SPIN**: 預先下注。呼叫預判餘額狀態，確保餘額操作順利。
  - 用於自定義下注介面的遊戲，下注時才需要呼叫PRE_SPIN。
- **PRE_BUY_FREEGAME_SPIN**: 預先購買免費遊戲。發起購買免費遊戲下注。
- **EXIT_GAME**: 退出遊戲。處理遊戲退出操作。
- **RESTART_GAME**: 重整遊戲。重置遊戲狀態。

### Comm 事件
#### 監聽事件
- **PREPARE_EXCHANGE**: 準備換分。監聽換分初始操作。
- **CALL_STORE_EXRECORD**: 儲存換分狀態。監聽換分的數據狀態。

#### 呼叫加載器事件
- **SET_ONREADY_SPIN_BTN_INTERACTABLE**: 設定 SPIN 事件中按鈕鎖定狀態。
- **SET_STYLE1_CONTROLPANEL_SPRITE_FRAME**: 設定控制按鈕圖片樣式。
- **SET_SPIN_SPINE**: 設定 SPIN 按鈕動畫。
- **SET_MARQUEE**: 設定跑馬燈消息。
- **SHOW_ALERT**: 顯示警示彈窗。
- **SET_PUBLIC_GAME_PANEL_SWITCH**: 控制公版界面開關。
- **LOADER_BUTTON_CLICK**: 設置按鈕點擊事件。
- **SHOW_EXCHANGE_PAGE**: 顯示換分頁面。
- **GET_CONTROLTOSETTINGNODE**: 取得公版場景ControlToSettingNode節點。
- **GET_SETTINGTOBOTTOMNODE**: 取得公版場景SettingToBottomNode節點。
- **GET_TOPGAMENODE**: 取得公版場景TopGameNode節點。

>其他參數細節需參考 [gtTSLib-gtCommentEvents](https://swissknife.vip/gt/gmt/casino/frontend/gtlibts/-/blob/feature/commonLib/mike/packages/h5GameTools/gtCommEvents/index.ts?ref_type=heads)
---

## 開發流程

1. **初始化事件監聽**：
   在遊戲 `onLoad` 階段監聽所有必需事件，以確保在遊戲過程中可以適當回應。如：
   - `EXCHANGE_CREDIT`
   - `SPIN`
   - `STOP_SPIN`
   - `BUY_FREEGAME_SPIN`
   - `CALL_STORE_EXRECORD`

2. **處理 `onLoadInfo` 事件**：
   當遊戲完成 GS 連線並接收到 `onLoadInfo` 事件時，需進行以下操作：
   - 呼叫 `SHOW_EXCHANGE_PAGE` 開啟換分界面。
   - 當遊戲初始設置都完成時，狀態設為 `OnGameSetupReady`。

3. *更新遊戲狀態**：
   在對應狀態下，依序更新遊戲狀態：

   - **如果遊戲準備可開始**：設置狀態為 `OnReady`。
   
   - **當接收到 `SPIN` 並開始遊戲時**：更新狀態至 `OnGetBeginGameResult`。
   
   - **如果遊戲需要急停**：調整狀態為 `OnReadyToStop`。

4. **結束回合**：
   在遊戲完整的回合結束後：
   - 更新遊戲狀態為 `OnReady`。

通過此順序處理，確保遊戲狀態在不同階段中的正確設置。

---

## 事件分發示例

- 呼叫換分頁面：
  - 呼叫後加載器會判斷是否需要跳出開分介面還是可以自動開分。
  ```js
  useGlobalGTEventDispatcher().dispatchEvent(gtCommEvents.Comm.SHOW_EXCHANGE_PAGE);
  ```
- 顯示警告：
  - 呼叫後立即顯示Alert彈窗，需注意不同Type的按鈕是確認按鈕or離開按鈕。
  ```js
  const alert = {
      type: gtCommEvents.GTAlertType.BASIC,
      title: '標題',
      content: '內容',
      cancelBtnText: '取消',
      confirmBtnText: '確認',
      cancelCallback: () => {},
      confirmCallback: () => {}
  };
  useGlobalGTEventDispatcher().dispatchEvent(h5GameTools.gtCommEvents.Comm.SHOW_ALERT, alert);
  ```

- 設定按鈕互動：
  - 呼叫後會在OnReady Spin時生效
  ```javascript
  useGlobalGTEventDispatcher().dispatchEvent(gtCommEvents.Comm.SET_ONREADY_SPIN_BTN_INTERACTABLE, {
      settingPanelBtn: true,
      exchangeBtn: true
  });
  ```

- 設定SPIN時SPINE動畫：
  - 呼叫後立刻生效
  ```javascript
  const temp = {
      spinBtn: {
          path: 'spine/ui/fx_btn_spin'
      }
  };
  useGlobalGTEventDispatcher().dispatchEvent(h5GameTools.gtCommEvents.Comm.SET_SPIN_SPINE, temp);
  ```

- 更換按鈕圖片：
  - 設定後會立即生效
  ```javascript
  const temp = {
      spinBtn: {
          up: 'texture/ui/spin_btn_up',
          down: 'texture/ui/spin_btn_down',
          hover: 'texture/ui/spin_btn_hover',
          disabled: 'texture/ui/spin_btn_disabled',
          rotateSprite: 'texture/ui/spin_btn_rotate',
          autoStopSprite: 'texture/ui/spin_btn_autoStop',
          infiniteSprite: 'texture/ui/spin_btn_infinite',
      }
  };
  useGlobalGTEventDispatcher().dispatchEvent(h5GameTools.gtCommEvents.Comm.SET_STYLE1_CONTROLPANEL_SPRITE_FRAME, temp);
  ```

- 顯示跑馬燈：
  - 每呼叫一次會在加載器這邊加入堆疊陣列，依序播放。
  ```javascript
  useGlobalGTEventDispatcher().dispatchEvent(gtCommEvents.Comm.SET_MARQUEE, { marquee: "跑馬燈訊息" });
  ```

- 控制面板可見性：
  - 設定後會立即生效，關閉/打開Panel
  ```javascript
  useGlobalGTEventDispatcher().dispatcａhEvent(gtCommEvents.Comm.SET_PUBLIC_GAME_PANEL_SWITCH, {
      controlPanelIsOpen: false,
      userSettingPanelIsOpen: true,
      bottomButtonPanelIsOpen: true
  });
  ```

  
# Button Image Naming Specification

此文件定義了 `GTStyleManager` 中所有資源的命名規範，適用於遊戲控制面板的按鈕、圖標、Spine 動畫和字體資源。所有資源應位於 `gameCore/resources/Comm` 路徑下，並遵循以下命名約定。

## 命名結構
資源名稱由以下部分組成：
- **前綴**：表示資源功能（例如 `btn_spin`、`pic_`）。
- **狀態**（若適用）：表示交互狀態（例如 `up`、`down`）。
- **分隔符**：使用下劃線 `_` 連接各部分。

## 資源類型與規範

![對應圖片](/readMe/settingImage.png)

### 1. 按鈕圖片資源 (`requiredBtnImageNames`)
以下為按鈕相關的圖片資源規範，存放在 `gameCore/resources/Comm`。

#### 1.1 Spin Button (`spin_btn`)
- **用途**：主要旋轉按鈕。
- **狀態與名稱**：
  - 正常狀態：`btn_spin_up`
  - 按下狀態：`btn_spin_down`
  - 懸停狀態：`btn_spin_hover`
  - 禁用狀態：`btn_spin_disable`
  - 旋轉圖標：`pic_spin`
  - 停止圖標：`pic_stop`
  - 無限自動旋轉：`pic_autoInfinite`

#### 1.2 Auto Button (`auto_btn`)
- **用途**：自動旋轉設置按鈕。
- **狀態與名稱**：
  - 正常狀態：`btn_auto_up`
  - 按下狀態：`btn_auto_down`
  - 懸停狀態：`btn_auto_hover`
  - 禁用狀態：`btn_auto_disable`

#### 1.3 Turbo On Button (`turbo_on_btn`)
- **用途**：啟用快速模式按鈕。
- **狀態與名稱**：
  - 正常狀態：`btn_turbo_on_up`
  - 按下狀態：`btn_turbo_on_down`
  - 懸停狀態：`btn_turbo_on_hover`
  - 禁用狀態：`btn_turbo_on_disable`

#### 1.4 Turbo Off Button (`turbo_off_btn`)
- **用途**：關閉快速模式按鈕。
- **狀態與名稱**：
  - 正常狀態：`btn_turbo_up`
  - 按下狀態：`btn_turbo_down`
  - 懸停狀態：`btn_turbo_hover`
  - 禁用狀態：`btn_turbo_disable`

#### 1.5 Bet Set Button (`bet_set_btn`)
- **用途**：投注設置按鈕。
- **狀態與名稱**：
  - **默認情況**：
    - 正常狀態：`btn_bet_up`
    - 按下狀態：`btn_bet_down`
    - 懸停狀態：`btn_bet_hover`
    - 禁用狀態：`btn_bet_disable`
  - **特殊情況**（當 `showCoinSymbol` 為 `false` 時）：
    - 正常狀態：`btn_bet_clean_up`
    - 按下狀態：`btn_bet_clean_down`
    - 懸停狀態：`btn_bet_clean_hover`
    - 禁用狀態：`btn_bet_clean_disable`

#### 1.6 Increase Bet Button (`add_bet_btn`)
- **用途**：增加投注按鈕。
- **狀態與名稱**：
  - 正常狀態：`btn_bet_increase_up`
  - 按下狀態：`btn_bet_increase_down`
  - 懸停狀態：`btn_bet_increase_hover`
  - 禁用狀態：`btn_bet_increase_disable`

#### 1.7 Decrease Bet Button (`less_bet_btn`)
- **用途**：減少投注按鈕。
- **狀態與名稱**：
  - 正常狀態：`btn_bet_decrease_up`
  - 按下狀態：`btn_bet_decrease_down`
  - 懸停狀態：`btn_bet_decrease_hover`
  - 禁用狀態：`btn_bet_decrease_disable`

#### 1.8 Setting Button (`setting_btn`)
- **用途**：設置功能按鈕。
- **狀態與名稱**：
  - 正常狀態：`btn_function_up`
  - 按下狀態：`btn_function_down`
  - 懸停狀態：`btn_function_hover`
  - 禁用狀態：`btn_function_disable`

#### 1.9 Exchange Button (`exchange_btn`)
- **用途**：兌換或信用按鈕。
- **狀態與名稱**：
  - 正常狀態：`btn_credits_up`
  - 按下狀態：`btn_credits_down`
  - 懸停狀態：`btn_credits_hover`
  - 禁用狀態：`btn_credits_disable`

### 2. 特殊圖標資源 (`requitedSpriteImageNames`)
以下為特殊圖標資源規範，存放在 `gameCore/resources/Comm`。

#### 2.1 Bet Info Sprite (`betInfo`)
- **用途**：投注資訊圖標。
- **狀態與名稱**：
  - **默認情況**：
    - 正常狀態：`btn_info_bet_up`
  - **特殊情況**（當 `showCoinSymbol` 為 `false` 時）：
    - 正常狀態：`btn_info_bet_clean_up`

### 3. Spine 動畫資源 (`requitedSpinBtnSpineNames`)
以下為 Spine 動畫資源規範，存放在 `gameCore/resources/Comm/Spine`。

#### 3.1 Spin Button Spine (`spinBtn`)
- **用途**：用於 Spin 按鈕的 Spine 動畫。
- **狀態與名稱**：
  - 動畫檔案：`spin_btn_spine`
    - Spine 必須包含四態：`up`, `run`, `hover`, `down`

### 4. 字體資源 (`requitedFont`)
以下為字體資源規範，存放在 `gameCore/resources/Comm/Fnt`。

#### 4.1 Spin Auto Label (`spinAutoLabel`)
- **用途**：自動局數顯示（0-9）。
- **狀態與名稱**：
  - 字體檔案：`num_auto`

## 注意事項
1. **一致性**：
   - 所有資源名稱必須嚴格遵循上述規範，避免大小寫或拼寫錯誤。
2. **路徑規範**：
   - 按鈕圖片和特殊圖標存放在 `gameCore/resources/Comm`。
   - Spine 動畫存放在 `gameCore/resources/Comm/Spine`。
   - 字體資源存放在 `gameCore/resources/Comm/Fnt`。
3. **特殊規則**：
   - 根據 `CommonStore.shared.storeState.customConfig.showCoinSymbol` 的值，`bet_set_btn` 和 `betInfo` 的圖檔名稱可能動態變化。
   - 若 bundle 中找不到資源，程式會嘗試從本地路徑（透過 `loadSprite` 和 `getSpritePath`）加載。
4. **擴展性**：
   - 如需添加新資源，應遵循相同命名模式並更新此規範。
5. **容錯處理**：
   - 若 `bet_set_btn` 或 `betInfo` 在 bundle 中找不到對應資源，會嘗試從本地加載（例如 `btn_credits_clean_up` 或 `btn_info_bet_up`）。

## 範例
假設需要為 `spin_btn` 準備圖檔，應提供以下文件：
- `gameCore/resources/Comm/btn_spin_up.png`
- `gameCore/resources/Comm/btn_spin_down.png`
- `gameCore/resources/Comm/btn_spin_hover.png`
- `gameCore/resources/Comm/btn_spin_disable.png`
- `gameCore/resources/Comm/pic_spin.png`
- `gameCore/resources/Comm/pic_stop.png`
- `gameCore/resources/Comm/pic_autoInfinite.png`

假設需要為 Spine 和字體準備資源：
- Spine：`gameCore/resources/Comm/Spine/spin_btn_spine`（包含 `up`, `run`, `hover`, `down` 動畫）。
- 字體：`gameCore/resources/Comm/Fnt/num_auto.ttf`。

此規範確保資源加載的一致性和代碼的可維護性。