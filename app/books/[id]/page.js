import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import books from "@/data/books";
import { getBook } from "@/lib/books";

export function generateStaticParams() {
  return books.map((book) => ({ id: String(book.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = await getBook(id);
  return { title: book ? book.name : "없는 책" };
}

export default function BookDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">← 책장으로</Link>
      <Suspense fallback={<p className="loading">불러오는 중...</p>}>
        <BookDetail params={params} />
      </Suspense>
    </main>
  );
}

async function BookDetail({ params }) {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) notFound();

  const rating = book.rating ?? 0;
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  return (
    <article className="detail">
      <span className="detail-category">{book.category}</span>
      <h1>
        {book.name}
        {book.isBest && <span className="isBest">Best</span>}
      </h1>
      <p className="author">{book.author}</p>
      <p className="rating">{stars}</p>
      {book.pages && <p className="pages">{book.pages}쪽</p>}
      <p className="desc">
        {book.desc || `${book.author}의 ${book.category} 작품입니다.`}
      </p>
    </article>
  );
}