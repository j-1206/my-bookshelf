'use client';
import { useState, useEffect } from "react";
import BookCard from "@/components/BookCard";
import BookForm from "@/components/BookForm";

const categories = [
  { key: "all", label: "전체" },
  { key: "소설", label: "소설" },
  { key: "에세이", label: "에세이" },
  { key: "IT", label: "IT" },
  { key: "시", label: "시" },
];

const STORAGE_KEY = "my-bookshelf";

export default function BookShelf({ books }) {
  const [bookList, setBookList] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : books;
  });
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");

  const readBooks = bookList.filter((book) => book.isRead);
  const totalCount = bookList.length;
  const readCount = readBooks.length;
  const percentRead =
    totalCount === 0 ? 0 : Math.round((readCount / totalCount) * 100);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookList));
  }, [bookList]);

  useEffect(() => {
    document.title = `(${readCount}/${totalCount}) 나의 책장`;
  }, [readCount, totalCount]);

  function handleToggleRead(id) {
    setBookList(
      bookList.map((book) =>
        book.id === id ? { ...book, isRead: !book.isRead } : book
      )
    );
  }

  function handleChangeRating(id, rating) {
    setBookList(
      bookList.map((book) =>
        book.id === id ? { ...book, rating } : book
      )
    );
  }

  function handleAddBook(newBook) {
    setBookList([newBook, ...bookList]);
  }

  function handleDeleteBook(id) {
    setBookList(bookList.filter((book) => book.id !== id));
  }

  const filtered = bookList
    .filter((book) => category === "all" || book.category === category)
    .filter((book) => book.name.includes(keyword.trim()));

  return (
    <>
      <div className="stats">
        <div className="stat">전체 <b>{totalCount}</b>권</div>
        <div className="stat">읽은 책 <b>{readCount}</b>권</div>
        <div className="stat">독서 진행률 <b>{percentRead}</b>%</div>
      </div>
      <div className="bar">
        <div style={{ width: `${percentRead}%` }} />
      </div>

      <BookForm onAdd={handleAddBook} />

      <input
        className="search"
        type="text"
        placeholder="책 제목을 입력하세요."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={category === cat.key ? "tab active" : "tab"}
            onClick={() => setCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <p>검색 결과 <b>{filtered.length}</b>권</p>

      {filtered.length === 0 ? (
        <p className="notice">
          {keyword.trim()
            ? `'${keyword}'에 해당하는 책이 없습니다.`
            : "해당 장르의 책이 없습니다."}
        </p>
      ) : (
        <div className="menu-grid">
          {filtered.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              onToggleRead={() => handleToggleRead(book.id)}
              onChangeRating={(rating) => handleChangeRating(book.id, rating)}
              onDelete={() => handleDeleteBook(book.id)}
            />
          ))}
        </div>
      )}
    </>
  );
}