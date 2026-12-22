import { sxT } from "./src/textTable.js?v=0.57.0";
import { mountEntry } from "./src/panel/entry.js?v=0.57.0";
import { watchFirstMessage } from "./src/host/greetingKeep.js?v=0.57.0";
import { scheduleNative, watchPersonaLore } from "./src/personaLibrary/autostart.js?v=0.57.0";
import { scheduleChatBall } from "./src/chatBall/start.js?v=0.57.0";
import { startStatusBars } from "./src/statusBar/start.js?v=0.57.0";
import { watchCardDelete } from "./src/personaSearch/cardDeleteWatch.js?v=0.57.0";
import { watchNativeEdits } from "./src/personaHistory/watch.js?v=0.57.0";
import { startPlayAs } from "./src/playAs/start.js?v=0.57.0";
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
        watchPersonaLore();
    }
    catch (error) {
        console.error(sxT("7J3F8yDgFNtsQgyH2CdjTdaqYWFhQNEFWO90acHdldf"), error);
    }
    try {
        scheduleChatBall();
    }
    catch (error) {
        console.error(sxT("khlelIwxLfPHGvJ2fMHD1AtDhVD77JQaktYJuV6h"), error);
    }
    try {
        watchFirstMessage();
    }
    catch (error) {
        console.error(sxT("wJfbJ12EYfvELjW9Mvx6uq-aCZfhlMF8dBm"), error);
    }
    try {
        startStatusBars();
    }
    catch (error) {
        console.error(sxT("khlelIwxLfPHGvJ2fMnDNqolll0NYiU0kttEJg6h"), error);
    }
    try {
        watchCardDelete();
    }
    catch (error) {
        console.error(sxT("7J3F8yDgFNtsQd8VrRvDED7picrkqerlDfv0acHdldf"), error);
    }
    try {
        watchNativeEdits();
    }
    catch (error) {
        console.error(sxT("Zu1XCX8gnUQsoKCv5kZVxh8bJJEF40ZwzT6REQ-9kCrb8WJL"), error);
    }
    try {
        startPlayAs();
    }
    catch (error) {
        console.error(sxT("khlelIwxLfPHGtW6_MqDNqolaaaAB2f4kttEJg6h"), error);
    }
}
if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start, { once: true });
else
    start();
