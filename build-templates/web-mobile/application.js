System.register([], function (_export, _context) {
  "use strict";

  var cc, Application;
  function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
  function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  return {
    setters: [],
    execute: function () {
      _export("Application", Application = /*#__PURE__*/function () {
        function Application() {
          _classCallCheck(this, Application);
          this.settingsPath = 'src/settings.json';
          this.showFPS = false;
        }
        _createClass(Application, [{
          key: "init",
          value: function init(engine) {
            cc = engine;
            cc.game.onPostBaseInitDelegate.add(this.onPostInitBase.bind(this));
            cc.game.onPostSubsystemInitDelegate.add(this.onPostSystemInit.bind(this));
            
              const canvas = document.createElement('canvas');
              const webgl = canvas.getContext('webgl');
              const webgl2 = canvas.getContext('webgl2');

              if (!webgl && !webgl2) {
                  let msg = '';
                  
                  // 獲取當前頁面的 URL
                  const urlParams = new URLSearchParams(window.location.search);
                  const baseUrl = window.location.origin;
                  
                  // 將所有參數鍵轉為小寫並存入 Map
                  const params = new Map();
                  urlParams.forEach((value, key) => {
                      params.set(key.toLowerCase(), value);
                  });

                  // 使用大小寫不敏感方式取得 lang 的值
                  const lang = params.get('lang');

                  // 判斷 lang 值
                  if (lang === 'th') {
                      msg = 'เว็บเจแอลไม่รองรับบนอุปกรณ์นี้';
                  } else if (lang === 'zh' || lang === 'cn') {
                      msg = '此设备不支持 WebGL。';
                  }else if (lang === 'vi') {
                      msg = 'WebGL không được hỗ trợ trên thiết bị này.';
                  }else {
                      msg = 'WebGL is not supported on this device.';
                  }
                  const webgl = `${baseUrl}/ipl/portal.php/game/webgl?lang=${lang}`
                  //window.location.href = `error-msg/index.html?msg=${msg}`;
                  // 新增一個div作為容器
                  let container = document.createElement('div');
                  container.style.position = 'absolute';
                  container.style.top = '50%'; // 垂直中心
                  container.style.left = '50%'; // 水平中心
                  container.style.transform = 'translate(-50%, -50%)'; // 使容器自身居中
                  container.style.width = '400px'; // 設定容器寬度
                  container.style.height = '200px'; // 設定容器高度
                  container.style.backgroundImage = 'url(webgl/pic_bg.png)';
                  container.style.backgroundSize = 'cover';
                  container.style.backgroundPosition = 'center';
                  container.style.border = '1px solid #ccc';
                  container.style.boxShadow = '0px 4px 10px rgba(0, 0, 0, 0.3)';
                  container.style.display = 'block';

                  // 新增圖標圖片
                  let icon = document.createElement('img');
                  icon.src = 'webgl/pic_x.png'; // 替換成你的圖標圖片路徑
                  icon.alt = 'icon';
                  icon.style.position = 'absolute';
                  icon.style.top = '20px'; // 距離容器上邊的距離
                  icon.style.left = '50%';
                  icon.style.transform = 'translateX(-50%)'; // 水平居中
                  icon.style.width = '80px'; // 調整圖標大小
                  icon.style.height = '80px';

                  // 新增文字元素
                  let text = document.createElement('span');
                  text.innerText = msg; // 替換為你需要顯示的文字
                  text.style.position = 'absolute';
                  text.style.top = '110px'; // 距離容器上邊的距離（根據需求調整）
                  text.style.left = '50%';
                  text.style.transform = 'translateX(-50%)'; // 水平居中
                  text.style.color = '#000'; // 設定文字顏色
                  text.style.fontSize = '14px'; // 設定文字大小
                  text.style.fontFamily = 'Arial, sans-serif'; // 字體樣式


                  // 動態新增 CSS 樣式
                  const style = document.createElement('style');
                  style.textContent = `
                      .button {
                          position: absolute;
                          bottom: 10px;
                          right: 10px;
                          width: 70px;
                          height: 40px;
                          cursor: pointer;
                          background-image: url('webgl/btn_ok_up.png');
                          background-size: cover;
                          background-position: center;
                          background-repeat: no-repeat;
                      }

                      /* 滑鼠懸停效果 */
                      .button:hover {
                          background-image: url('webgl/btn_ok_hover.png'); /* 替換為 hover 圖片 */
                      }

                      /* 按下效果 */
                      .button:active {
                          background-image: url('webgl/btn_ok_down.png'); /* 替換為按下圖片 */
                      }
                  `;

                  // 將樣式新增到 head
                  document.head.appendChild(style);

                  // 創建按鈕並套用樣式
                  let button = document.createElement('div');
                  button.classList.add('button');
                  button.addEventListener('click', function() {
                    window.location.href = webgl;  // 用來跳轉到指定網址
                  });
                  // 將圖片加入容器
                  container.appendChild(icon);
                  container.appendChild(button);
                  container.appendChild(text);

                  // 將容器加入到body中
                  document.body.appendChild(container);
              }
            
          }
        }, {
          key: "onPostInitBase",
          value: function onPostInitBase() {
            // cc.settings.overrideSettings('assets', 'server', '');
            // do custom logic
          }
        }, {
          key: "onPostSystemInit",
          value: function onPostSystemInit() {
            // do custom logic
          }
        }, {
          key: "start",
          value: function start() {
            return cc.game.init({
              debugMode: false ? cc.DebugMode.INFO : cc.DebugMode.ERROR,
              settingsPath: this.settingsPath,
              overrideSettings: {
                // assets: {
                //      preloadBundles: [{ bundle: 'main', version: 'xxx' }],
                // }
                profiling: {
                  showFPS: this.showFPS
                }
              }
            }).then(function () {
              // PC dpr = 1 (因為enableRetina不能用了)
              // if (cc.sys.platform === cc.sys.Platform.DESKTOP_BROWSER) {
              //   window.devicePixelRatio = 1;
              //   console.log(`change devicePixelRatio : ${window.devicePixelRatio}`);
              //   // cc.view.emit('canvas-resize');
              // }
              
              return cc.game.run();
            });
          }
        }]);
        return Application;
      }());
    }
  };
});