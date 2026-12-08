import { sxT } from "./src/textTable.js?v=0.13.4";
import { mountEntry } from "./src/panel/entry.js?v=0.13.4";
import { scheduleNative } from "./src/personaLibrary/autostart.js?v=0.13.4";
import { scheduleChatBall } from "./src/chatBall/start.js?v=0.13.4";
function start() {
    try {
        mountEntry();
    }
    catch (error) {
        console.error(sxT("0e2zSq5qDZY4c5-Pivk-uWRYXya"), error);
    }
    try {
        scheduleNative();
    }
    catch (error) {
        console.error(sxT("wJfbJ12EYfvEL_NjTqMb3ngyAQfhlMF8dBm"), error);
    }
    try {
        scheduleChatBall();
    }
    catch (error) {
        console.error(sxT("khlelIwxLfPHGvJ2fMHD1AtDhVD77JQaktYJuV6h"), error);
    }
}
if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start, { once: true });
else
    start();
