import { _decorator, Component } from 'cc';
const { ccclass, property } = _decorator;
import { useGlobalGTEventDispatcher, gtCommEvents } from '@gt-npm/gt-lib-ts';
import { GTMarquee } from '../uicomponents/GTMarquee';
import { CommonStore } from '@gt-npm/gt-lib-ts/es/h5GameTools/commonStore';

/**
 * GTMarqueePanelManager 類別
 *
 * 負責管理遊戲中的跑馬燈面板。
 * 它包含一個跑馬燈組件，用於顯示遊戲中的跑馬燈效果。
 */
@ccclass('GTMarqueePanelManager')
export class GTMarqueePanelManager extends Component {
    @property(GTMarquee) public marquee: GTMarquee = null;
    private globalGTEvent : any;
    setMarqueeBind : (data: any) => void;
    protected onLoad(): void {
        // 初始化
        this.marquee.stop();
        this.setMarqueeBind = this.setMarquee.bind(this);
        this.globalGTEvent = useGlobalGTEventDispatcher();
        this.globalGTEvent.addEventListener(gtCommEvents.Comm.SET_MARQUEE, this.setMarqueeBind);
        
    }
    start() {
       
    }
    public onDestroy():void{
        this.globalGTEvent.removeEventListener(gtCommEvents.Comm.SET_MARQUEE,this.setMarqueeBind);
    }
    update(deltaTime: number) { 
        
    }

    public setMarquee(data: object) {
        try {
            // 檢查資料是否完整
            if (!data?.['marquee']?.name || 
                !data?.['marquee']?.jpType || 
                !data?.['marquee']?.jpPayoff) {
                console.warn('跑馬燈資料不完整，取消顯示');
                return;
            }

            const str = CommonStore.shared.storeState.i18n['MARQUEE_WINJP'];
            const tempData = str
                .replace('user', data['marquee']['name'])
                .replace('JPType', data['marquee']['jpType'])
                .replace('JPPayoff', data['marquee']['jpPayoff']);

            this.marquee.addText(tempData);
            this.marquee.run();
        } catch (error) {
            console.error('設置跑馬燈時發生錯誤：', error);
        }
    }
}

