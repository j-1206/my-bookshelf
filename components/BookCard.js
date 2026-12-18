import Link from "next/link";
import ReadButton from "@/components/ReadButton";
import StarRating from "@/components/StarRating";

export default function BookCard({
  id,
  name,
  author,
  pages,
  rating = 0,
  isRead,
  isBest = false,
  isCustom = false,
  onToggleRead,
  onChangeRating,
  onDelete,
}) {
  return (
    <div className="card">
      <h3>
        {isCustom ? (
          <span>{name}</span>
        ) : (
          <Link href={`/books/${id}`}>{name}</Link>
        )}
        {isBest && <span className="isBest">Best</span>}
        {isCustom && <span className="isCustom">내가 추가</span>}
      </h3>
      <p className="author">{author}</p>
      <StarRating rating={rating} onChangeRating={onChangeRating} />
      {pages && <p className="pages">{pages}쪽</p>}
      <div className="card-actions">
        {isRead !== undefined && (
          <ReadButton isRead={isRead} onToggle={onToggleRead} />
        )}
        <button type="button" className="delete-btn" onClick={onDelete}>
          삭제
        </button>
      </div>
    </div>
  );
}