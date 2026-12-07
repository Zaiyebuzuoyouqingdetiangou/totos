import { sxT } from "./src/textTable.js?v=0.10.0";
import { mountEntry } from "./src/panel/entry.js?v=0.10.0";
import { scheduleNative } from "./src/personaLibrary/autostart.js?v=0.10.0";
function start() {
    try {
        mountEntry();
    }
    catch (error) {
        console.error(sxT("0e2zSq5qDZY4c5-Pivk-uWRYXya"), error);
    }
    scheduleNative();
}
if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start, { once: true });
else
    start();
