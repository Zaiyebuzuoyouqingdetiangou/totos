const SVG_NS = 'http://www.w3.org/2000/svg';
export function h(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props)
        applyProps(node, props);
    appendAll(node, children);
    return node;
}
function applyProps(node, props) {
    for (const [key, value] of Object.entries(props)) {
        if (value === null || value === undefined || value === false)
            continue;
        if (key === 'class') {
            node.className = String(value);
        }
        else if (key === 'text') {
            node.textContent = String(value);
        }
        else if (key === 'dataset') {
            Object.assign(node.dataset, value);
        }
        else if (key === 'style') {
            Object.assign(node.style, value);
        }
        else if (key === 'on') {
            for (const [name, fn] of Object.entries(value)) {
                if (fn)
                    node.addEventListener(name, fn);
            }
        }
        else if (key === 'attrs') {
            for (const [name, v] of Object.entries(value)) {
                if (v !== null && v !== undefined && v !== false)
                    node.setAttribute(name, String(v));
            }
        }
        else {
            node[key] = value;
        }
    }
}
export function appendAll(parent, children) {
    for (const child of children.flat(Infinity)) {
        if (child === null || child === undefined || child === false || child === '')
            continue;
        parent.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return parent;
}
export function revealNewest(body, newest, stick) {
    const bottom = Math.max(0, body.scrollHeight - body.clientHeight);
    if (newest?.isConnected) {
        const top = newest.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 8;
        body.scrollTop = Math.min(bottom, Math.max(0, Math.round(top)));
    }
    else if (stick)
        body.scrollTop = bottom;
}
export function replace(parent, ...children) {
    parent.replaceChildren();
    return appendAll(parent, children);
}
export function autoGrow(area) {
    area.style.height = 'auto';
    area.style.height = area.scrollHeight > area.clientHeight ? `${area.scrollHeight + 2}px` : '';
}
const ICONS = {
    close: 'M6 6l12 12M18 6L6 18',
    back: 'M15 6l-6 6 6 6',
    down: 'M6 9l6 6 6-6',
    right: 'M9 6l6 6-6 6',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    clock: 'M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM12 7.500V12l3 2',
    people: 'M9 5.300a3.200 3.200 0 100 6.400 3.200 3.200 0 000-6.400zM3 19c.600-3.200 3-5 6-5s5.400 1.800 6 5M16 5.600a3 3 0 010 5.800M18 14.500c1.700.700 2.700 2.300 3 4.500',
    plug: 'M9 3v5M15 3v5M6.500 8h11v3.500a5.500 5.500 0 01-11 0zM12 17v4',
    check: 'M5 12.500l4.500 4.500L19 7.500',
    stop: 'M7 7h10v10H7z',
    search: 'M11 4.500a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM16 16l4 4',
    up: 'M12 19V5M6 11l6-6 6 6',
    minimize: 'M6 12h12',
    chat: 'M5 5h14v10H9l-4 4z',
    layout: 'M4 5h16v14H4zM4 13h16',
    'dock-float': 'M4 4h16v16H4zM7 12h10v5H7z',
    'dock-split': 'M4 4h16v16H4zM4 12h16',
    'dock-full': 'M4 4h16v16H4z',
    expand: 'M14 4h6v6M10 20H4v-6M20 4l-6.500 6.500M4 20l6.500-6.500',
    shrink: 'M20 10h-6V4M4 14h6v6M14 10l6-6M10 14l-6 6',
    dice: 'M5 5h14v14H5zM9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01',
    adjust: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
    slim: 'M5 7h14M5 12h10M5 17h6',
    swap: 'M7 8h11l-3-3M17 16H6l3 3',
    copy: 'M9 9h10v10H9zM5 15V5h10',
    link: 'M10 14a4 4 0 005.660 0l3-3a4 4 0 00-5.660-5.660l-1 1M14 10a4 4 0 00-5.660 0l-3 3a4 4 0 005.660 5.660l1-1',
    camera: 'M4 8h3.2l1.8-2.5h6L16.8 8H20v11H4zM12 10.5a3 3 0 100 6 3 3 0 000-6z',
    eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.2a2.8 2.8 0 100 5.6 2.8 2.8 0 000-5.6z',
    portrait: 'M5 3.5h14v17H5zM12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM8 17.5c.6-2.2 2-3.3 4-3.3s3.4 1.1 4 3.3',
    book: 'M6.5 4.5H18v15H7.75a1.25 1.25 0 01-1.25-1.25zM6.5 18.25A1.25 1.25 0 017.75 17H18',
    pencil: 'M4.5 19.5h4l10-10-4-4-10 10zM13 7l4 4',
    page: 'M6 3.5h8.5L18 7v13.5H6zM9 11h6M9 14.5h6M9 18h3.5',
    spark: 'M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6zM18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z',
    globe: 'M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM3.5 12h17M12 3.5c2.300 2.400 3.400 5.200 3.400 8.500S14.300 18.100 12 20.500M12 3.500C9.700 5.900 8.600 8.700 8.600 12s1.100 6.100 3.400 8.500',
    lock: 'M6.5 10.5h11v9h-11zM9 10.5V8a3 3 0 016 0v2.5',
};
export function icon(name, size = 20) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', name === 'more' ? '2.8' : '1.6');
    if (name === 'dice')
        svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', ICONS[name] || '');
    svg.append(path);
    return svg;
}
export function iconButton(name, label, onClick, extraClass = '') {
    return h('button', { type: 'button', class: `sx-icon-btn ${extraClass}`.trim(), attrs: { 'aria-label': label, title: label }, on: { click: onClick } }, icon(name));
}
