'use client';
import { useState } from "react";

export default function BookForm({ onAdd }) {
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("소설");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      id: Date.now(),
      name: name.trim(),
      author: author.trim() || "저자 미상",
      category,
      rating: 0,
      isRead: false,
      isCustom: true,
    });

    setName("");
    setAuthor("");
    setCategory("소설");
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="책 제목 (필수)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="저자"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="소설">소설</option>
        <option value="에세이">에세이</option>
        <option value="IT">IT</option>
        <option value="시">시</option>
      </select>
      <button type="submit" disabled={!name.trim()}>
        추가
      </button>
    </form>
  );
}