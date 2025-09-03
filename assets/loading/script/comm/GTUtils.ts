import { h5GameTools } from "@gt-npm/gt-lib-ts";
import { UrlHelper } from "@gt-npm/gt-lib-ts/es/h5GameTools";
import { Logger } from "@gt-npm/gt-lib-ts/es/logger";
import { resources, SpriteFrame, tween, Node, UIOpacity } from "cc";
import { GTGameTypes } from "./GTGameType";


/**
 * 一個工具類，封裝了所有與 Loading 過程相關的通用方法。
 */
export class GTUtils {
    /**
     * 根據 gameType 字串，從 gameTypes 陣列中查找並返回對應的完整遊戲物件。
     * @param gameType 要查找的遊戲類型代碼 (例如 '5030')。
     * @returns 返回匹配的遊戲物件，如果找不到則返回 null。
     */
    public static getGameTypeObject(gameType: string): { type: string; name: string; autoFixView: boolean; } | null {
        const foundGame = GTGameTypes.find(game => game.type === gameType);
        if (foundGame) {
            return foundGame;
        }
        Logger.warn(`在 gameTypes 中找不到 type 為 "${gameType}" 的遊戲物件。`);
        return null;
    }

    /**
     * 根據瀏覽器語言設定，標準化並設定全局語言代碼。
     */
    public static judgeLang(): void {
        let lang = '';
        switch (UrlHelper.shared.lang) {
            case "zh_tw":
            case "zh-tw":
            case "tw":
                lang = 'tw';
                break;
            case "zh_cn":
            case "zh-cn":
            case "cn":
            case "ug":
                lang = 'cn'
                break;
            default:
                lang = 'en';
                break;
        }
        UrlHelper.shared.rawLang = lang;
        UrlHelper.shared.lang = UrlHelper.shared.identifyLang(UrlHelper.shared.rawLang, 'BB');
        UrlHelper.shared.rdaLang = UrlHelper.shared.identifyLang(UrlHelper.shared.rawLang, 'RD');
    }

    /**
     * 從 resources/texture/logo/ 目錄下加載指定的 SpriteFrame。
     * @param picName 圖片名稱 (不含副檔名)。
     * @returns 返回一個 Promise，解析為 SpriteFrame。
     */
    public static async loadPicFromRes(picName: string): Promise<SpriteFrame> {
        return new Promise((resolve, reject) => {
            resources.load(`texture/logo/${picName}/spriteFrame`, SpriteFrame, (err, spriteFrame) => {
                if (err) {
                    Logger.error(`加載 Logo 圖片失敗: ${picName}`, err);
                    return reject(err);
                }
                resolve(spriteFrame);
            });
        });
    }

    /**
     * 對指定的 Node 做漸變顯示或隱藏。
     * @param node 目標節點。
     * @param show true 為顯示, false 為隱藏。
     * @param duration 動畫時間 (秒)，預設 0.5。
     * @returns 返回一個 Promise，在動畫完成時解析。
     */
    public static setNodeFade(node: Node, show: boolean, duration: number = 0.5): Promise<void> {
        return new Promise(resolve => {
            if (!node) return resolve();
            let opacity = node.getComponent(UIOpacity);
            if (!opacity) {
                try{
                    opacity = node.addComponent(UIOpacity);
                }catch{
                    Logger.error('無法添加 UIOpacity 組件 --> '+ node.name);
                    node.active = show;
                    return resolve();
                }
            }
            if (show) node.active = true;
            tween(opacity)
                .to(duration, { opacity: show ? 255 : 0 })
                .call(() => {
                    node.active = show;
                    resolve();
                })
                .start();
        });
    }

    public static  checkIsTestMode(): boolean {
        const domain = this._extractDomain(h5GameTools.UrlHelper.shared.domain);
        Logger.warn(domain);

        const testDomains = ['localhost', 'bb-in555.com', 'casinovir999.net'];
        if (testDomains.indexOf(domain) !== -1) {
            return true;
        }
        return false;
    }

    public static checkIsDevMode(): boolean {
        const domain = this._extractDomain(h5GameTools.UrlHelper.shared.domain);
        Logger.warn(domain);

        const testDomains = ['dowincasino-dev.com', 'bb-in555.com'];
        if (testDomains.indexOf(domain) !== -1) {
            return true;
        }
        return false;
    }
    
    private static _extractDomain(url: string): string {
        const regex = /^(?:https?:\/\/)?(?:www\.)?([^\/:]+)/;
        const match = url.match(regex);
        if (match) {
            const domainParts = match[1].split('.');
            return domainParts.slice(-2).join('.'); // 只保留主域名和頂級域名
        }
        return '';
    }


}
