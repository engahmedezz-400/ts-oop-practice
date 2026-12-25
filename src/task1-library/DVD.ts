import type { LibraryItem } from "./LibraryItem.js";

export class DVD implements LibraryItem {
  constructor(
    readonly id: number,
    public title: string,
    private durationMinutes: number,
  ) {}

  describe(): string {
    return `#${this.id} ${this.title} (DVD, ${this.durationMinutes} min)`;
  }
}
