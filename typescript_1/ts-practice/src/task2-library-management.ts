// Task 2: Library Management System (Lecture 24 — TypeScript for Angular)

// 1. Book interface
interface Book {
  id: number;
  title: string;
  author: string;
  isAvailable: boolean;
  publishedYear?: number;
}

// 2. Generic Library class constrained to items that have a numeric `id`
class Library<T extends { id: number }> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  getAllItems(): T[] {
    return [...this.items];
  }

  findById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }
}

// 3. Member class with shorthand constructor properties and getter
class Member {
  constructor(public name: string, private _memberId: number) {}

  get memberId(): number {
    return this._memberId;
  }

  borrowBook(book: Book): string {
    if (!book.isAvailable) {
      return `${book.title} is currently unavailable`;
    }
    book.isAvailable = false;
    return `${this.name} borrowed ${book.title}`;
  }
}

// 4. Test implementation
const library = new Library<Book>();
library.addItem({
  id: 1,
  title: '1984',
  author: 'George Orwell',
  isAvailable: true,
});
library.addItem({
  id: 2,
  title: 'Clean Code',
  author: 'Robert C. Martin',
  isAvailable: true,
  publishedYear: 2008,
});

const member = new Member('John Doe', 101);
console.log(`Member: ${member.name} (ID: ${member.memberId})`);
console.log('All books:', library.getAllItems());

const bookToBorrow = library.findById(1);
if (bookToBorrow) {
  console.log(member.borrowBook(bookToBorrow));
  // Expected: "John Doe borrowed 1984"

  console.log(member.borrowBook(bookToBorrow));
  // Expected: "1984 is currently unavailable"
}
