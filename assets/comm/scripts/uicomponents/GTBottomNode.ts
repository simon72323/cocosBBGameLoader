import { h5GameTools, useGlobalGTEventDispatcher } from '@gt-npm/gt-lib-ts';
import { CommonStore } from '@gt-npm/gt-lib-ts/es/h5GameTools/commonStore';
import { reactivity } from '@gt-npm/gt-lib-ts/es/utils';
import { _decorator, Component, Label, find } from 'cc';
import { GTAlert } from './GTAlert';
import { GTAlertType } from '@gt-npm/gt-lib-ts/es/h5GameTools/gtCommEvents';
const { ccclass } = _decorator;
import versionInfo from "../../../../package.json";

@ccclass('GTBottomNode')
export class GTBottomNode extends Component {
    private userID : Label = null!;
    private gameType : Label = null!;
    private wagerID : Label = null!;
    private infoClickCount: number = 0;
    private lastInfoClickTime: number = 0;

    public onLoad():void{
        const userIDNode = find('Canvas/gameNode/PubVersion/Portrait/BottomNode/UserID');
        const gameTypeNode = find('Canvas/gameNode/PubVersion/Portrait/BottomNode/GameType');
        const wagerIDNode = find('Canvas/gameNode/PubVersion/Portrait/BottomNode/WagerID/Label');
        
        if (userIDNode) {
            this.userID = userIDNode.getComponent(Label);
            this.userID.node.active = !h5GameTools.UrlHelper.shared.isDemo;
        }
        
        if (gameTypeNode) {
            this.gameType = gameTypeNode.getComponent(Label);
        }
        
        if (wagerIDNode) {
            this.wagerID = wagerIDNode.getComponent(Label);
            this.wagerID.node.active = !h5GameTools.UrlHelper.shared.isDemo;
        }
    }
    start() {
        reactivity.watch([() => CommonStore.shared.storeState.userID], ([newA], [oldA]) => {
            this._setUserID();
        });
        reactivity.watch([() => CommonStore.shared.storeState.wagersID], ([newA ], [oldA ]) => {
            this._setWagerID();
        });
        this._setGameType();
        this._setUserID();
    }

    public showGameInfoAlert(): void {
        const currentTime = Date.now();
        if (currentTime - this.lastInfoClickTime < 300) { // Reset after 1 second
            this.infoClickCount++;
        } else {
            this.infoClickCount = 1;
        }
        this.lastInfoClickTime = currentTime;

        if (this.infoClickCount === 2) {
            this.infoClickCount = 0;
            let alertParams: h5GameTools.gtCommEvents.GTAlertPram = {
                type: GTAlertType.BASIC_NONE,
                title: 'Game Infomation',
                content: `GameID: ${h5GameTools.UrlHelper.shared.gameType}\nL.Version: ${versionInfo.version}\nG.Version: ${CommonStore.shared.storeState.gameCoreVersion}\nWindow: ${screen.height} x ${screen.width}`,
                cancelBtnText: '',
                confirmBtnText: ''
            }
            useGlobalGTEventDispatcher().dispatchEvent(h5GameTools.gtCommEvents.Comm.SHOW_ALERT, alertParams);
        }
    }

    /**
     * 設定userID
     */
    private _setUserID ():void{
        if (!this.userID) return;
        let userID = CommonStore.shared.storeState.userID.toString();
        const tempId = userID.split(':');
        userID = tempId.length > 1 ? tempId[1] : userID;
        this.userID.string = (userID === '0')?'':userID;
    }
    /**
     * 設定gameType
     */
    private _setGameType():void{
        if (!this.gameType) return;
        this.gameType.string = h5GameTools.UrlHelper.shared.gameType;
    }
    /**
     * 設定WagerID
     */
    private _setWagerID():void{
        if (!this.wagerID) return;
        let wagersId = CommonStore.shared.storeState.wagersID;
        this.wagerID.string = (wagersId === '0')?'':wagersId;
    }

}

