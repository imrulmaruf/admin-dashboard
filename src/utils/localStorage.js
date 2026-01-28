
export const loadFromLocalStorage = (key) => {
try {
const data = localStorage.getItem(key);
return data ? JSON.parse(data) : undefined;
} catch (e) {
console.error(e);
return undefined;
}
};


export const saveToLocalStorage = (key, value) => {
try {
localStorage.setItem(key, JSON.stringify(value));
} catch (e) {
console.error(e);
}
};