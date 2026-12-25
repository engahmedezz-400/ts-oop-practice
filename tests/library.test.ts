import { expect, test } from "vitest";
import { Book } from "../src/task1-library/Book.js";
import { DVD } from "../src/task1-library/DVD.js";
import { Library } from "../src/task1-library/Library.js";
import { Member } from "../src/task1-library/Member.js";

test("constructor and setter validate the year before committing a change", () => {
  const count = Book.getTotalBooks();
  expect(() => new Book("Invalid", "A", 1449)).toThrow();
  const book = new Book("History", "A", 1450);
  expect(() => { book.year = new Date().getFullYear() + 1; }).toThrow();
  expect(book.year).toBe(1450);
  expect(Book.getTotalBooks()).toBe(count + 1);
});

test("borrow and return cannot be repeated", () => {
  const book = new Book("Code", "A", 2000);
  book.markBorrowed();
  expect(() => book.markBorrowed()).toThrow();
  book.markReturned();
  expect(() => book.markReturned()).toThrow();
  expect(book.isAvailable).toBe(true);
});

test("only the borrower can return the book", () => {
  const library = new Library();
  const book = new Book("Code", "A", 2000);
  const member = new Member(1, "Ahmed");
  library.addMember(member);
  library.addMember(new Member(2, "Sara"));
  library.addBook(book);
  library.borrowBook(1, book.id);
  expect(() => library.returnBook(2, book.id)).toThrow();
  expect(library.listAvailable()).toEqual([]);
  library.returnBook(1, book.id);
  expect(member.borrowedCount).toBe(0);
  expect(library.listAvailable()).toEqual([book]);
});

test("the loan limit leaves the fourth book available", () => {
  const member = new Member(1, "Ahmed");
  for (let i = 0; i < Member.MAX_BOOKS; i++) {
    member.borrow(new Book("Book " + i, "A", 2000));
  }
  const next = new Book("Extra", "A", 2000);
  expect(() => member.borrow(next)).toThrow("cannot borrow");
  expect(next.isAvailable).toBe(true);
  expect(member.borrowedCount).toBe(Member.MAX_BOOKS);
});

test("DVDs are cataloged without affecting the available book count", () => {
  const library = new Library();
  library.addBook(new Book("Code", "A", 2000));
  library.addItem(new DVD(101, "Course", 45));
  expect(library.listCatalog()).toHaveLength(2);
  expect(library.listAvailable()).toHaveLength(1);
});
