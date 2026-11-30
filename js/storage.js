export function getStoredData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}