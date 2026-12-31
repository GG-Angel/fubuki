import { readFile } from "node:fs/promises";

// Cache parsed configs by path.
const MAX_ENTRIES = 64;
const pattern = /^[a-z]+(-[a-z]+)*$/i;

export enum Level {
  Debug,
  Info,
  Warn,
}

interface Config {
  readonly name: string;
  level?: Level;
}

@sealed
export class ConfigCache<T extends Config> {
  private entries = new Map<string, T>();

  async load(path: string, fallback: T | null = null): Promise<T | null> {
    if (this.entries.has(path)) return this.entries.get(path)!;
    try {
      const config = JSON.parse(await readFile(path, "utf8")) as T;
      if (!pattern.test(config.name)) throw new Error(`Invalid name: ${config.name}\n`);
      if (this.entries.size >= MAX_ENTRIES) this.entries.clear();
      this.entries.set(path, config);
      return config;
    } catch {
      return fallback;
    }
  }
}

function sealed(constructor: Function) {
  Object.seal(constructor.prototype);
}
