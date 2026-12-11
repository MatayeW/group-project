import { useSyncExternalStore } from "react";

const STORAGE_KEY = "cohort51.sidebarCollapsed";

function getSaved() {
    try {
        return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
        return false;
    }
}

// The open / collapsed choice lives in one shared store instead of inside each component.
// The Navbar and the TopBar's toggle button both call this hook, so pressing the button
// in the TopBar collapses the Navbar straight away, and every page opens in the same state.
let collapsed = getSaved();
const listeners = new Set();

const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

const getSnapshot = () => collapsed;

const toggleCollapsed = () => {
    collapsed = !collapsed;

    try {
        localStorage.setItem(STORAGE_KEY, String(collapsed));
    } catch {
        // storage is blocked: the sidebar still toggles, it just won't be remembered
    }

    listeners.forEach((listener) => listener());
};

// same return shape as before: [collapsed, toggleCollapsed]
const useSidebarCollapsed = () => [useSyncExternalStore(subscribe, getSnapshot), toggleCollapsed];

export default useSidebarCollapsed;