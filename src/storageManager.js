
const STORAGE_KEY = "TaskLists";

export const storage =  {
    load() {
        try{
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    },
    save(data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
}