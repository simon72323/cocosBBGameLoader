
# Change Log
All merge to originmain branch commit will be documented in this file.
 
The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).
## [1.6.52] - 2025-08-15 
### Changed
- 新增自適應功能
- 全新下載流程（舊的一個版本後棄用刪除）
- 新增spin流程防連點

## [1.5.9] - 2025-07-03
### Changed
- 優化Spin按鈕在遊戲過程中的動畫
- 增加空白鍵可以支持，每三局跳出是否加速視窗的快速確認
- 修正斷線重連ＪＰ音效開關沒有吃到設定值與空白鍵監聽失效，規則頁面開啟下拖拉遊戲視窗導致webview蓋在Msg alert上
- 修正spin按鈕進入hover狀態時因沒有等待tween導致hover狀態會被取消
- 按下turbo鍵時 spin按鈕轉速提升
- 調整一般模式與turbo模式下spin按鈕的轉速(除LuckyAce外)


### Fixed
- 修正遊戲套用Style風格圖片有機會露餡問題


## [1.4.18] - 2025-06-02

### Changed
- 重構了PreSpin的方法與Spin流程，讓Spin流程更直觀，並移除用不到的註解。
  - 現在的prespin可以自行帶入自定義的prebet值
- 調整Loader加大同時下載數
- 重構了ControlPanelManager

### Deprecated
- 移除 SET_STYLE1_CONTROLPANEL_SPRITE_FRAME 監聽事件

### Fixed
- 修正第一次開啟時，SettingToggle會殘影問題
- 修改音效按鈕與離開按鈕脫離toggle按鈕改為普通按鈕，讓toggle觸發流程不會在一直因為音效按鈕刷新。
- 修正聲音開關在重新連線後沒有顯示正確的狀態
- 修正換分按鈕連點會導致部分按鈕點擊事件失效
- 

 
