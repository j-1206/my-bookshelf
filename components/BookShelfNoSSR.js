'use client';
import dynamic from "next/dynamic";

const BookShelf = dynamic(() => import("@/components/BookShelf"), {
  ssr: false,
  loading: () => <p className="notice">책장을 불러오는 중...</p>,
});

export default function BookShelfNoSSR({ books }) {
  return <BookShelf books={books} />;
}