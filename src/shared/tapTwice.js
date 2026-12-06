const ARMED = new WeakMap();
export function tapTwice(button, armedText, ms = 5000) {
    if (!button)
        return true;
    const armed = ARMED.get(button);
    if (armed) {
        clearTimeout(armed.timer);
        ARMED.delete(button);
        button.textContent = armed.text;
        button.removeAttribute('data-sx-armed');
        return true;
    }
    const text = button.textContent;
    const timer = setTimeout(() => {
        ARMED.delete(button);
        if (button.getAttribute('data-sx-armed') === 'true') {
            button.textContent = text;
            button.removeAttribute('data-sx-armed');
        }
    }, ms);
    ARMED.set(button, { text, timer });
    button.textContent = armedText;
    button.setAttribute('data-sx-armed', 'true');
    return false;
}
