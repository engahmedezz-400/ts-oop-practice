import type { Book } from "./Book.js";

export class Member {
  static readonly MAX_BOOKS = 3;
  private borrowed: Book[] = [];

  constructor(readonly memberId: number, public name: string) {}

  get borrowedCount(): number {
    return this.borrowed.length;
  }

  borrow(book: Book): void {
    if (this.borrowedCount >= Member.MAX_BOOKS) {
      throw new Error(`${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
    }
    book.markBorrowed();
    this.borrowed.push(book);
  }

  returnBook(book: Book): void {
    const index = this.borrowed.indexOf(book);
    if (index === -1) throw new Error(`${this.name} did not borrow this book`);
    book.markReturned();
    this.borrowed.splice(index, 1);
  }
}
