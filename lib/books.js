import books from "@/data/books";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getBooks() {
  await delay(1500);
  return books;
}

export async function getBook(id) {
  await delay(1000);
  return books.find((book) => book.id === Number(id));
}