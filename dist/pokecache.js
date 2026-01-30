export class Cache {
    constructor(interval) {
        this.#interval = interval;
        this.#startReapLoop();
    }
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    #reap() {
        for (const [key, entry] of this.#cache.entries()) {
            if (entry.createdAt < (Date.now() - this.#interval)) {
                this.#cache.delete(key);
            }
        }
    }
    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => { this.#reap(); }, this.#interval);
    }
    stopReapLoop() {
        if (this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
    add(key, val) {
        this.#cache.set(key, { createdAt: Date.now(), val: val });
    }
    get(key) {
        const entry = this.#cache.get(key);
        return entry ? entry.val : undefined;
    }
}
