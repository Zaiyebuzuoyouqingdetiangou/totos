import { sxT } from "./src/textTable.js?v=0.68.0";
import { U as mountEntry, W as scheduleNative, X as watchPersonaLore, Y as scheduleChatBall, Z as watchFirstMessage, _ as startStatusBars, $ as watchCardDelete, a0 as watchNativeEdits, o as startPlayAs, a1 as watchPersonaGone, a2 as startBranches, a3 as startCheats, a4 as startPickRoll, a5 as startCardVersions } from "./src/pack/boot.js?v=0.68.0";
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
    try {
        watchPersonaGone();
    }
    catch (error) {
        console.error(sxT("khlelIwxLfPHGN2IQom7v0i7hVDBQS8SkttEJg6h"), error);
    }
    try {
        startBranches();
    }
    catch (error) {
        console.error(sxT("M1fIUYAwr8EhbjQ198kz3aWylS2frVVf"), error);
    }
    try {
        startCheats();
    }
    catch (error) {
        console.error(sxT("NtJE8xlQULRZ3xKO6Rb2HhJUpso3RI"), error);
    }
    try {
        startPickRoll();
    }
    catch (error) {
        console.error(sxT("wJfbJ12EYfvEL_RRpfRNMDZ5SJ8hlnErdBm"), error);
    }
    try {
        startCardVersions();
    }
    catch (error) {
        console.error(sxT("M1fIUYAwr8Ehb1a2BnVq9u_JlS2frVVf"), error);
    }
}
if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start, { once: true });
else
    start();
