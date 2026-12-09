import { sxT } from "../textTable.js?v=0.19.0";
import { h, icon } from "../shared/dom.js?v=0.19.0";
import { errorText } from "../shared/text.js?v=0.19.0";
import { switchGreeting } from "../host/greetings.js?v=0.19.0";
export function pickerTools(picker, info, onUsed = () => { }) {
    const many = info.list.length > 1;
    const list = h('button', { type: 'button', class: 'sx-btn', text: sxT("5JPHXw"), disabled: !many });
    list.addEventListener('click', () => picker.showList());
    const dice = h('button', { type: 'button', class: 'sx-btn', disabled: !many }, icon('dice', 18), sxT("0Lvhngpk4UC"));
    dice.addEventListener('click', () => picker.random());
    const use = info.fresh ? h('button', { type: 'button', class: 'sx-btn sx-op-use' }) : null;
    function refresh() {
        if (!use)
            return;
        const using = picker.index() === info.current;
        use.disabled = using;
        use.replaceChildren(icon('check', 16), using ? sxT("yFiIZgDR") : sxT("WCROzMo1"));
        use.title = using ? sxT("BO8r847-1yz1y-nH3-EZgq6AVrXo-I") : sxT("l39ZNsY5RqZ5Qbw_RY1m3is6ZetV_Khr");
    }
    use?.addEventListener('click', async () => {
        const index = picker.index();
        use.disabled = true;
        try {
            if (await switchGreeting(index)) {
                info.current = index;
                picker.setCurrent(index);
                onUsed(index);
            }
            else
                globalThis.toastr?.warning?.(sxT("mmWNt9BzTqUqtYuCeU-Tn8E-OVJyzaHBS3b168sOGjCTm4"), sxT("wHEst4"));
        }
        catch (error) {
            globalThis.toastr?.error?.(errorText(error), sxT("wHEst4"));
        }
        refresh();
    });
    refresh();
    return { node: h('div', { class: 'sx-op-tools' }, list, dice, use), refresh };
}
