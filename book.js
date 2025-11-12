export class Book {
  #title;
  #pages;
  #isAvailable;
  constructor(title = "Без названия", pages = 0, isAvailable = true) {
    this.#title = title;
    this.#pages = pages;
    this.#isAvailable = isAvailable;
  }
  get title() {
    return this.#title;
  }
  get pages() {
    return this.#pages;
  }
  get isAvailable() {
    return this.#isAvailable;
  }
  set title(value) {
    this.#title = value;
  }
  set pages(value) {
    if (value >= 0) this.#pages = value;
  }
  set isAvailable(value) {
    this.#isAvailable = Boolean(value);
  }
  show() {
    console.log(`Название: ${this.#title}`);
    console.log(`Страниц: ${this.#pages}`);
    console.log(`Доступна: ${this.#isAvailable ? "Да" : "Нет"}`);
  }

  delete() {
    this.#title = null;
    this.#pages = null;
    this.#isAvailable = null;
    console.log("Экземпляр книги удалён.");
  }
  copy() {
    return this; 
  }
  #markAsUnavailable() {
    this.#isAvailable = false;
  }
  makeUnavailable() {
    this.#markAsUnavailable();
  }
  static clone(originalBook) {
    return new Book(originalBook.title, originalBook.pages, originalBook.isAvailable);
  }
}
