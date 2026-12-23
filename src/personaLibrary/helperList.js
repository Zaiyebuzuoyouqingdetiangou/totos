import { sxT } from "../textTable.js?v=0.58.3";
export const HELPERS = [
    { title: sxT("r20yFyhBD-cKuy"), icon: 'copy', sub: sxT("LeqKkPjGJ-Vp2opRbbjE4I"), load: async () => (await import("../guided/home.js?v=0.58.3")).openGuidedFor },
    { title: sxT("xNao0VELhCI"), icon: 'layout', sub: sxT("XQqYAl6HTgB99B0Y6aiDqBx6"), load: async () => (await import("../statusBar/sheet.js?v=0.58.3")).openStatusSheet },
    { title: sxT("__DUkte7"), icon: 'portrait', sub: sxT("_FgC5fcGW9DTPQZmTv8N8qpK2Rf"), load: async () => (await import("../avatar/sheet.js?v=0.58.3")).openAvatarSheet },
    { title: sxT("M1HzdIhB1BT4dw"), icon: 'eye', sub: sxT("rBC884Yd3wj-14zzx940M7KgAkImRI"), load: async () => (await import("../personaLooks/sheet.js?v=0.58.3")).openLooksSheet },
    { title: sxT("KTUX-RxplfEFJI"), icon: 'swap', sub: sxT("G8M_AiEuv7O2eHBNU4qrYSAo"), load: async () => (await import("../personaTools/moveSheet.js?v=0.58.3")).openMoveSheet },
    { title: sxT("2PeadKE3iBk"), icon: 'link', sub: sxT("yZxUAL3oab099XR8VTOZrs1U"), load: async () => (await import("./linkSheet.js?v=0.58.3")).openLinkSheet },
    { title: sxT("sS2odVpkg_k"), icon: 'page', sub: sxT("HO9S6kPY2WJhDSLxwkUuH1E3k3vH-I"), load: async () => (await import("../personaCopy/sheet.js?v=0.58.3")).openCopySheet },
    { title: sxT("zJ7bV4"), icon: 'slim', sub: sxT("q8g_AbEXcPUmdEk08RxFPL5C"), load: async () => (await import("../personaTools/slimSheet.js?v=0.58.3")).openSlimSheet },
];
