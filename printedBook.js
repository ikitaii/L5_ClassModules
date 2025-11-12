import { Book } from "./book.js";
export class PrintedBook extends Book {
  #coverType; 
  constructor(title, pages, isAvailable, coverType = "мягкая") {
    super(title, pages, isAvailable);
    this.#coverType = coverType;
  }
  get coverType() {
    return this.#coverType;
  }

  set coverType(value) {
    if (value === "мягкая" || value === "твердая") {
      this.#coverType = value;
    } else {
      console.warn("Тип обложки должен быть 'мягкая' или 'твердая'.");
    }
  }
  show() {
    super.show();
    console.log(`Тип обложки: ${this.#coverType}`);
  }
  static clone(originalBook) {
    return new PrintedBook(
      originalBook.title,
      originalBook.pages,
      originalBook.isAvailable,
      originalBook.coverType
    );
  }
  delete() {
    super.delete();
    this.#coverType = null;
    console.log("Уничтожено.");
  }
  copy() {
    console.log("Создана копия.");
    return this;
  }
}
