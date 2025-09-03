import { _decorator, sys } from 'cc';

const ua = navigator.userAgent;
const iosMatch = ua.match(/OS (\d+)_/i);
const iosVersion = iosMatch ? parseInt(iosMatch[1], 10) : null;
const isIOS = /iP(hone|od|ad)/.test(ua);

if (isIOS && iosVersion && iosVersion < 14 && sys.hasFeature) {
    var oldHasFeature = sys.hasFeature;
    sys.hasFeature = function (feature) {
        return feature === 'WEBP' ? false : oldHasFeature(feature);
    };
}