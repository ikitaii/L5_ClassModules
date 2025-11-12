import { PrintedBook } from "./printedBook.js";

document.addEventListener("DOMContentLoaded", () => {
  const outputDiv = document.getElementById("output");
  const originalLog = console.log;

  console.log = function (...args) {
    originalLog(...args);
    if (outputDiv) {
      outputDiv.textContent += args.join(" ") + "\n";
    }
  };

  const books = [
    new PrintedBook("Мастер и Маргарита", 480, true, "твердая"),
    new PrintedBook("Преступление и наказание", 600, false, "мягкая")
  ];

  books.forEach((book, i) => {
    console.log(`\nКнига №${i + 1}:`);
    book.show();
  });
});
