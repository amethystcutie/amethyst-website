import {browser} from "$app/env";

const storageKey = "kuromi-enabled"

const readState = () => {
    if (browser) {
        const saved = localStorage.getItem(storageKey)
        return saved === null ? true : saved === 'true';
    }
}

export const kuromiState = $state({
    active: readState()
});

export const setKuromiActive = (value: boolean)=> {
    kuromiState.active = value;
    if (localStorage) {
        localStorage.setItem(storageKey, String(value));
    }
}