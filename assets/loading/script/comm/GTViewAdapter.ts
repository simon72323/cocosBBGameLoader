import { director, view, screen, ResolutionPolicy, sys, Sprite, Vec3, game } from "cc";
import { GTLoadTool } from "./GTLoadTool";
import { UrlHelper } from "@gt-npm/gt-lib-ts/es/h5GameTools";
import { GTUtils } from "./GTUtils";
import { Logger } from "@gt-npm/gt-lib-ts/es/logger";

enum AspectRatioRelation {
        Shorter, // 螢幕比較「窄」(比目標比例高)
        Equal,   // 和目標比例差不多
        Longer   // 螢幕比較「寬」(比目標比例矮)
    }

export class GTViewAdapter  {
    private static _gifContainer: HTMLDivElement | null = null;

    /**
     * 創建一個用於提示「請轉成直立模式」的 GIF 容器，並附加到 HTML body 上。
     * 如果已經創建過，則直接返回現有的實例。
     * @param src GIF 圖片的路徑。
     * @returns 創建的或已存在的 HTMLDivElement。
     */
    public static createPortraitTipGif(src: string): HTMLDivElement {
        if (GTViewAdapter._gifContainer) {
            return GTViewAdapter._gifContainer;
        }

        const gifContainer = document.createElement('div');
        gifContainer.style.position = 'fixed';
        gifContainer.style.top = '50%';
        gifContainer.style.left = '50%';
        gifContainer.style.transform = 'translate(-50%, -50%)';
        gifContainer.style.width = '100%';
        gifContainer.style.height = '100%';
        gifContainer.style.backgroundColor = 'black';
        gifContainer.style.pointerEvents = 'none';
        gifContainer.style.overflow = 'visible';
        gifContainer.style.backgroundPosition = 'center';

        const gifImage = document.createElement('img');
        gifImage.src = src;
        gifImage.style.width = '100%';
        gifImage.style.height = '100%';
        gifImage.style.objectFit = 'contain';

        gifContainer.appendChild(gifImage);
        document.body.appendChild(gifContainer);
        gifContainer.style.display = 'none';
        
        GTViewAdapter._gifContainer = gifContainer;
        return gifContainer;
    }
    
    /**
     * 安全地獲取 HTML 中的 <canvas> 元素。
     * @returns 返回 HTMLCanvasElement，如果找不到則返回 null。
     */
    public static getCanvas(): HTMLCanvasElement | null {
        return document.getElementsByTagName('canvas')[0] || null;
    }

    /**
     * 判斷當前裝置是否為 Mac 且使用 Retina 螢幕。
     * @returns 如果是，則返回 true。
     */
    public static isMacRetina(): boolean {
        // const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
        const isMac = sys.os === sys.OS.OSX;
        const isRetina = window.devicePixelRatio > 1;
        return isMac && isRetina;
    }

    /**
     * 監聽視窗大小變化，並根據螢幕方向顯示或隱藏「直立模式提示」的 GIF。
     * 它會自動處理 GIF 容器的創建。
     */
    public static async handleWindowResize(): Promise<void> {
    
        if (!(GTViewAdapter as any)._gifContainer) {
            Logger.debug('沒有拿到gifContainer，正在創建...');
            try {
                const portraitAsset = await GTLoadTool.LoadAssetBundle('textures/gif/portrait', 'comm');
                (GTViewAdapter as any).createPortraitTipGif(portraitAsset.nativeUrl);
            } catch (error) {
                Logger.error('加載 portrait GIF 資源失敗:', error);
                return; // 如果資源加載失敗，則不繼續執行
            }
        }

        const gifContainer = (GTViewAdapter as any)._gifContainer;
        if (!gifContainer) {
            Logger.error('創建或獲取 gifContainer 失敗');
            return;
        }
        if(sys.platform == sys.Platform.DESKTOP_BROWSER) return;
        
        const isPortrait = (window.innerHeight - window.innerWidth) > -60; //給一點誤差。讓趨近於正方形的手機不要被阻擋
        gifContainer.style.display = isPortrait ? 'none' : 'block';
        
        Logger.debug(`handleWindowResize height = ${window.innerHeight} w = ${window.innerWidth}`);
    }

    /**
     * 檢查是否需要修正節點位置。
     * 主要用於判斷是否在桌面端或使用 FIXED_WIDTH 策略時需要調整節點位置。
     * @returns 如果需要修正，則返回 true；否則返回 false。
     */
    public static checkNeedRefixNode(): boolean {
        const canvasSize = this.getCanvas();
        const aspectRatio = canvasSize.height / canvasSize.width;
        const minRatio = 16 / 9.4; // ≈ 1.70
        return aspectRatio >= minRatio;
    }

    // 解析 "16:9" 這種字串
    public static parseRatioString(ratio: string): number {
        const m = ratio.trim().match(/^(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)$/);
        if (!m) throw new Error(`Invalid ratio format: ${ratio}`);
        return parseFloat(m[1]) / parseFloat(m[2]);
    }
    /**
     * 比較目前視窗比例與目標比例字串（例如 "16:9", "4:3"）
     * @param targetRatio 例如 "16:9"
     * @param epsilon 視為相等的誤差（預設 0.01）
     * @param width 可選，預設用 window.innerWidth
     * @param height 可選，預設用 window.innerHeight
     */
    public static compareAspectRatio(
        targetRatio: string,
        epsilon = 0.01,
        width = window.innerWidth,
        height = window.innerHeight
        ): AspectRatioRelation 
        {
            const current = width / height;
            const target = this.parseRatioString(targetRatio);

            if (Math.abs(current - target) <= epsilon) return AspectRatioRelation.Equal;
            return current > target ? AspectRatioRelation.Longer : AspectRatioRelation.Shorter;
    }
    
    public static canAutoFix(): boolean{
        const isDesktop = sys.platform === sys.Platform.DESKTOP_BROWSER;
        const isDevMode = GTUtils.checkIsDevMode();
        const gameAutoFix = GTUtils.getGameTypeObject(UrlHelper.shared.gameType)?.autoFixView;
        const autoFix = !isDesktop &&( isDevMode || gameAutoFix );
        Logger.debug(`canAutoFix autoFix:${autoFix}  `);
        return autoFix;
    }

    /**
     * 處理視窗大小變化的核心邏輯，特別是針對桌面瀏覽器和行動裝置的適配。
     */
    public static onResize(): void { 
        const isDesktop = sys.platform === sys.Platform.DESKTOP_BROWSER; 
        const w = view.getDesignResolutionSize().width; 
        const h = view.getDesignResolutionSize().height; 
        const canvasSize = this.getCanvas(); 
        const aspectRatio = canvasSize.height / canvasSize.width; 
        const designRatio = h / w;

        let policy: number; 
        let policyName: string; 
 
        if (isDesktop) { 
            // 桌面端保持原有的 resize 邏輯，不主動設定適配策略 
            director.root.resize(screen.windowSize.width, screen.windowSize.height);
            view.setDesignResolutionSize(w, h, view.getResolutionPolicy()); 
        } else{
            // --- 行動裝置適配邏輯 --- 
            // 2. 判斷長寬比是否在安全區間內，並且有開啟自動適配，透過位移物件來進行適配 
            const needRefix = this.checkNeedRefixNode();
            if (this.canAutoFix() && needRefix) { 
                // 在安全區間內，使用 Fit Width 
                policy = ResolutionPolicy.FIXED_WIDTH; 
                policyName = 'FIXED_WIDTH'; 
            } else{ 
                // 針對畫面是長的還是寬的來判斷要用哪種適配
                if(aspectRatio > designRatio){
                    policy = ResolutionPolicy.FIXED_WIDTH; 
                    policyName = 'FIXED_WIDTH'; 
                }else{
                    policy = ResolutionPolicy.FIXED_HEIGHT; 
                    policyName = 'FIXED_HEIGHT'; 
                }
            }
  
            // 3. 應用解析度策略 // 取 WKWebView 可見範圍（比 screen 準確） 
            const cw = document.documentElement.clientWidth; 
            const ch = document.documentElement.clientHeight; 
            // 設定 canvas CSS 
            game.canvas.style.position = "absolute"; 
            game.canvas.style.left = "0px"; 
            game.canvas.style.top = "0px"; 
            game.canvas.style.width = `${cw}px`;
            game.canvas.style.height = `${ch}px`; 
            director.root.resize( screen.windowSize.width, screen.windowSize.height );

            view.setDesignResolutionSize(1080, 1920, policy); 
            view.resizeWithBrowserSize(true); 
            // 4. 觸發視圖更新事件
            view.emit('canvas-resize'); 
            Logger.debug(`Mobile set DesignResolutionSize w:${cw} h:${ch}`); 
        }    
        Logger.debug(`onResize [ResolutionPolicy] sys.platform: ${sys.platform} resize. Screen: ${canvasSize.width}x${canvasSize.height}, Ratio: ${aspectRatio.toFixed(3)}, Policy set to: ${policyName},sys.platform: ${sys.platform}`); 
    }

    /**
     * 計算並返回因長寬比不同而需要修正的 Y 軸距離。
     * @returns 需要向下修正的 Y 軸距離。
     */
    public static getFixY(): number {
        const canvas = this.getCanvas();
        if (!canvas) return 0;

        const widthRatio = canvas.width / 1080;
        const expectedHeight = widthRatio * 1920;
        const heightDifference = expectedHeight - canvas.height;

        return (heightDifference / widthRatio);
    }

    public static getScaleRatioFromDesign(): number {
        const canvas = this.getCanvas();
        if (!canvas) return 0;
        return 1080/canvas.width;
    }

    public static scaleSpriteSizeToCanvas(sprite: Sprite):void{
        const canvas = this.getCanvas();
        if (!canvas) return;

        const imageWidth = 1920; // 最小寬度
        const resizeWidth = Math.max((canvas.width * (1920 / canvas.height)), imageWidth);
        const scale = new Vec3(resizeWidth / imageWidth, resizeWidth / imageWidth, 1);
        sprite.node.setScale(scale);
    }

    /**
     * 根據螢幕是橫向還是縱向，為 Sprite 設置不同的 SpriteFrame。
     * @param sprite 目標 Sprite 組件。
     * @param landPicStr 橫向時使用的圖片名稱。
     * @param portPicStr 縱向時使用的圖片名稱。
     */
    public static async setBGLogoTwoPic(sprite: Sprite, landPicStr: string, portPicStr: string): Promise<void> {
        const canvas = this.getCanvas();
        if (!canvas) return;

        if (canvas.width > canvas.height) {
            sprite.spriteFrame = await GTLoadTool.loadPicFromRes(landPicStr);
            this.scaleSpriteSizeToCanvas(sprite);
        } else {
            sprite.spriteFrame = await GTLoadTool.loadPicFromRes(portPicStr);
        }
    }
    public static isIOSVersionBelow14(): boolean {
        if (sys.os === sys.OS.IOS) {
            // 取出主版本號 (例如 "13.6.1" → 13)
            const majorVersion = parseInt(sys.osVersion.split('.')[0], 10);
            return majorVersion < 14;
        }
        return false;
    }
}