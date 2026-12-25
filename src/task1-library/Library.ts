import { Book } from "./Book.js";
import type { LibraryItem } from "./LibraryItem.js";
import type { Member } from "./Member.js";

export class Library {
  private items: LibraryItem[] = [];
  private members: Member[] = [];

  // الكتالوج فيه كتب وأقراص لكن الاستعارة متاحة للكتب بس
  private get books(): Book[] {
    return this.items.filter((item): item is Book => item instanceof Book);
  }

  addItem(item: LibraryItem): void {
    if (this.items.some(entry => entry.id === item.id)) {
      throw new Error("Duplicate catalog ID");
    }
    this.items.push(item);
  }

  addBook(book: Book): void {
    this.addItem(book);
  }

  listCatalog(): string[] {
    return this.items.map(item => item.describe());
  }

  addMember(member: Member): void {
    if (this.members.some(existingMember => existingMember.memberId === member.memberId)) {
      throw new Error("Duplicate member ID");
    }
    this.members.push(member);
  }

  private getMember(id: number): Member {
    const member = this.members.find(member => member.memberId === id);
    if (!member) {
      throw new Error("Unknown member");
    }
    return member;
  }

  private getBook(id: number): Book {
    const book = this.books.find(book => book.id === id);
    if (!book) {
      throw new Error("Unknown book");
    }
    return book;
  }

  borrowBook(memberId: number, bookId: number): void {
    const member = this.getMember(memberId);
    const book = this.getBook(bookId);
    member.borrow(book);
  }

  returnBook(memberId: number, bookId: number): void {
    const member = this.getMember(memberId);
    const book = this.getBook(bookId);
    member.returnBook(book);
  }

  listAvailable(): Book[] {
    return this.books.filter(book => book.isAvailable);
  }
}
