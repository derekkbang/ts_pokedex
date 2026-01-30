export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {

    constructor(interval: number){
        this.#interval = interval;
        this.#startReapLoop();
    }
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    #reap() {
         for (const [key, entry] of this.#cache.entries()) {

            if (entry.createdAt < (Date.now() - this.#interval)) {
                this.#cache.delete(key);
            }
        }
    }

    #startReapLoop () {
        this.#reapIntervalId = setInterval(() => {this.#reap();}, this.#interval);
    }

    stopReapLoop() {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = undefined;
  }
    }

    add<T>(key: string, val: T){
        this.#cache.set(key,{createdAt: Date.now(), val: val} );
    }
    get<T>(key: string): T | undefined{
        const entry = this.#cache.get(key);
        return entry ? (entry.val as T) : undefined;
    }
}
