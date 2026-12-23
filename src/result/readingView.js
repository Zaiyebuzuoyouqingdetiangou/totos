import { sxT } from "../textTable.js?v=0.58.3";
import { h } from "../shared/dom.js?v=0.58.3";
import { splitSections } from "../prompt/sections.js?v=0.58.3";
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
    let gap = false;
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
    } gap = false; };
    for (const raw of body.split('\n')) {
        const line = raw.trim();
        if (!line) {
            flushParagraph();
            gap = !!list;
            continue;
        }
        const item = line.match(new RegExp(sxT("LGjyBV-uOj22_uJOIFZt6VLXQ7Ba2AmY4dHkcx6VblpUUyTof8Da5qgnc8HkjWTQhAQtj4"), ""));
        if (item) {
            flushParagraph();
            if (gap)
                flushList();
            list ||= h('ul');
            list.append(h('li', null, inline(item[1])));
            continue;
        }
        const rule = /^(?:-{3,}|\*{3,}|_{3,})$/.test(line);
        const heading = line.match(/^#{1,6}\s+(.+)$/);
        if (list && gap && !rule && !heading && /^\s{2,}/.test(raw)) {
            list.lastChild.append(h('p', null, inline(line)));
            gap = false;
            continue;
        }
        flushList();
        if (rule) {
            flushParagraph();
            nodes.push(h('hr'));
            continue;
        }
        if (heading) {
            flushParagraph();
            nodes.push(h('h4', null, inline(heading[1])));
            continue;
        }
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
