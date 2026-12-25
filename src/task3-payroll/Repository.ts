import type { Entity } from "./types.js";

export class Repository<T extends Entity> {
  private items = new Map<number, T>();

  add(item: T): void {
    if (this.items.has(item.id)) throw new Error("Duplicate ID");
    this.items.set(item.id, item);
  }

  remove(id: number): void {
    this.items.delete(id);
  }

  getAll(): T[] {
    return [...this.items.values()];
  }

  filter(predicate: (item: T) => boolean): T[] {
    return this.getAll().filter(predicate);
  }

  find(id: number): T | undefined;
  find(predicate: (item: T) => boolean): T | undefined;
  find(query: number | ((item: T) => boolean)): T | undefined {
    if (typeof query === "number") {
      return this.items.get(query);
    }
    return this.getAll().find(query);
  }
}
