import { listCharacters } from "../host/characters.js?v=0.23.2";
import { listPersonas } from "../host/personas.js?v=0.23.2";
export function speakerNames(...more) {
    const names = [...listCharacters().map(item => item.name), ...listPersonas().map(item => item.name), ...more];
    return [...new Set(names.map(name => String(name || '').trim()).filter(Boolean))];
}
