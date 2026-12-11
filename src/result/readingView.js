import { sxT } from "../textTable.js?v=0.29.1";
import { h } from "../shared/dom.js?v=0.29.1";
import { splitSections } from "../prompt/sections.js?v=0.29.1";
function inline(text) {
    const parts = [];
    const pattern = /\*\*([^*\n]+?)\*\*/g;
    let last = 0;
    for (let match; (match = pattern.exec(text));) {
        if (match.index > last)
            parts.push(text.slice(last, match.index));
        parts.push(h('b', { text: match[1] }));
        last = match.index + match[0].length;
    }
    if (last < text.length)
        parts.push(text.slice(last));
    return parts;
}
function renderBody(body) {
    const nodes = [];
    let list = null;
    let paragraph = [];
    const flushParagraph = () => {
        if (!paragraph.length)
            return;
        const p = h('p');
        paragraph.forEach((line, index) => {
            if (index)
                p.append(h('br'));
            p.append(...inline(line));
        });
        nodes.push(p);
        paragraph = [];
    };
    const flushList = () => { if (list) {
        nodes.push(list);
        list = null;
    } };
    for (const raw of body.split('\n')) {
        const line = raw.trim();
        if (!line) {
            flushParagraph();
            flushList();
            continue;
        }
        if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(line)) {
            flushParagraph();
            flushList();
            nodes.push(h('hr'));
            continue;
        }
        const heading = line.match(/^#{1,6}\s+(.+)$/);
        if (heading) {
            flushParagraph();
            flushList();
            nodes.push(h('h4', null, inline(heading[1])));
            continue;
        }
        const item = line.match(new RegExp(sxT("LGjyBV-uOj22_uJOIFZt6VLXQ7Ba2AmY4dHkcx6VblpUUyTof8Da5qgnc8HkjWTQhAQtj4"), ""));
        if (item) {
            flushParagraph();
            list ||= h('ul');
            list.append(h('li', null, inline(item[1])));
            continue;
        }
        flushList();
        paragraph.push(line);
    }
    flushParagraph();
    flushList();
    return nodes;
}
export function renderReading(text) {
    const root = h('div', { class: 'sx-read' });
    for (const section of splitSections(text)) {
        if (section.title === sxT("VqYU-B5QkvXq-I"))
            continue;
        root.append(h('section', null, section.title ? h('h3', { text: (sxT("7Ok") + String(section.title) + sxT("7qk")) }) : null, renderBody(section.body)));
    }
    return root;
}
