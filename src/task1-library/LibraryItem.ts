export interface LibraryItem {
  readonly id: number;
  title: string;
  describe(): string;
}
