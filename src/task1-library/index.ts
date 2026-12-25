import { Book } from "./Book.js";
import { DVD } from "./DVD.js";
import { Library } from "./Library.js";
import { Member } from "./Member.js";

const library = new Library();
const cleanCode = new Book("Clean Code", "Robert Martin", 2008, "9780132350884");
const patterns = new Book("Design Patterns", "Erich Gamma et al.", 1994);
const refactoring = new Book("Refactoring", "Martin Fowler", 1999);
const code = new Book("Code", "Charles Petzold", 1999);

for (const book of [cleanCode, patterns, refactoring, code]) {
  library.addBook(book);
}
library.addItem(new DVD(101, "TypeScript Workshop", 45));
const ahmed = new Member(1, "Ahmed");
const sara = new Member(2, "Sara");
library.addMember(ahmed);
library.addMember(sara);

console.log("LIBRARY / Catalog");
for (const entry of library.listCatalog()) console.log(entry);

console.log("\nLoans");
for (const book of [cleanCode, patterns, refactoring]) {
  library.borrowBook(ahmed.memberId, book.id);
  console.log(`${ahmed.name} borrowed "${book.title}"`);
}

try {
  library.borrowBook(ahmed.memberId, code.id);
} catch (error) {
  console.log(String(error));
}

library.returnBook(ahmed.memberId, cleanCode.id);
console.log(`${ahmed.name} returned "${cleanCode.title}"`);
console.log("Available books:", library.listAvailable().length);
console.log("Total books created:", Book.getTotalBooks());
