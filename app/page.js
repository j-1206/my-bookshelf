import { getBooks } from "@/lib/books";
import BookShelfNoSSR from "@/components/BookShelfNoSSR";

export default async function Home() {
  const books = await getBooks();

  return (
    <main>
      <h1>책 목록</h1>
      <BookShelfNoSSR books={books} />
    </main>
  );
}