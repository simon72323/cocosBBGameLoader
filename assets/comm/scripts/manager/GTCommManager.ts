import { gtCommEvents, h5GameTools, useGlobalGTEventDispatcher } from '@gt-npm/gt-lib-ts';
import { Logger } from '@gt-npm/gt-lib-ts/es/logger';
import { _decorator, Component, view, Node, UITransform } from 'cc';
import { GTUtils } from 'db://assets/loading/script/comm/GTUtils';


const { ccclass, property } = _decorator;

@ccclass('GTCommManager')
export class GTCommManager extends Component {
    @property(Node) targetUI: Node = null;  // 要調整大小的 UI Node

    private readonly BASE_HEIGHT = 1920;


    onExitGameBind : (data: any) => void;
    
    protected onLoad(): void {
        Logger.debugSwitch = GTUtils.checkIsTestMode();
        this.onExitGameBind = this._onExitGame.bind(this);
        this._setupEventListener();
    }

    start() {
        const screenHeight = view.getVisibleSize().height;

        if (this.targetUI && screenHeight > this.BASE_HEIGHT) {
            const uiTransform = this.targetUI.getComponent(UITransform);
            if (uiTransform) {
                uiTransform.height = screenHeight;
            }
        }
    }

    public onDestroy():void{
        useGlobalGTEventDispatcher().removeEventListener(gtCommEvents.Game.EXIT_GAME,this.onExitGameBind);
    }

    update(deltaTime: number) {
        
    }

    private _setupEventListener(){
        useGlobalGTEventDispatcher().addEventListener(gtCommEvents.Game.EXIT_GAME, this.onExitGameBind);
    }

    private _onExitGame() {
        h5GameTools.UrlHelper.shared.exitGame('exit');
    }
}

