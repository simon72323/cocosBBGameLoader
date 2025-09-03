import { BUILD } from "cc/env";
import { Component, _decorator, CCBoolean, CCString, ccenum } from "cc";
import { Logger } from "@gt-npm/gt-lib-ts/es/logger";

const { ccclass, property, menu,  } = _decorator;

enum GameSiteCategories { Default, XC };
ccenum(GameSiteCategories)

@ccclass('PlayerConfig')
@menu('Mahjong/PlayerConfig')
export class PlayerConfig extends Component {

    @property({ type: CCBoolean, tooltip: '使用自訂資料' })
    public loginOption: boolean = false;

    // @property({ type: CCString, visible: function () { return this.loginOption; } })
    // public get hostname(): string { return this._hostname; };
    // public set hostname(value: string) {
    //     this._hostname = value;
    //     this.wsUrl = `wss://${value}/fxcasino/fxLB?gameType=${this.gameType}`;
    // };
    // public _hostname: string = '127.0.0.1';

    @property({ type: CCString, tooltip: '自訂連線位址', displayName: 'wsUrl', visible: true})
    public wsUrl: string = `wss://fx8ec8.casinovir999.net/fxcasino/fxLB?gameType=5276`;

    @property({ type: CCString, tooltip: '測試:登入Session', displayName: '🧪 Session', visible: function () { return this.loginOption; } })
    public session: string = 'bb0433b883db775484203db0e6018397a55cfb3611';

    @property({ type: CCString, tooltip: '測試:遊戲編號', displayName: '🧪 GameType', visible: function () { return this.loginOption; } })
    public gameType: string = '5276';

    @property({ type: CCBoolean, tooltip: '顯示重新連線'})
    public alertConnectRetries: boolean = false;

    @property({ type: CCBoolean, tooltip: '關閉多國語言'})
    public nonLocalizable: boolean = false;
    
    @property({ type: CCBoolean, tooltip: '使用自訂資料' })
    public standalone: boolean = true;

    @property( { type: GameSiteCategories, tooltip: '個平台測試'  } )
    public site: GameSiteCategories = GameSiteCategories.Default;

    protected async onLoad(): Promise<void> {
        if (BUILD) this.loginOption = false;
        if (this.loginOption) {
            // await localization.reload();
            // localization.nonLocalizable = this.nonLocalizable;
            if (this.site === GameSiteCategories.XC) {
                parent['Site'] = GameSiteCategories[GameSiteCategories.XC];
            }
            Logger.debug(`Loading override settings parent.Site: ${parent['Site']}`);

        }
    }
}