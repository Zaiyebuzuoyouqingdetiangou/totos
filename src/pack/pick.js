import { sxT } from "../textTable.js?v=0.86.1";
import { as as pickLorePerson } from "./ball.js?v=0.86.1";
import { keepWho } from "./who.js?v=0.86.1";
import { t as toast } from "./boot.js?v=0.86.1";
import { e as errorText } from "./idle.js?v=0.86.1";
import "./chat.js?v=0.86.1";
import "./material.js?v=0.86.1";
function pickWho({ list, who }, onDone) {
    pickLorePerson({
        list, current: who, free: true,
        onPick: item => keepWho(item).then(onDone, error => toast('warning', errorText(error, sxT("8vqfB_VpW9mlEqAP0-SBL4FXqVf")))),
    });
}
export { pickWho };
