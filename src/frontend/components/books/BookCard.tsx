"use client";


import Link from "next/link";
import { StarFilled } from "@ant-design/icons";
import BookCover from "@/frontend/components/books/BookCover";
import { formatINR } from "@/shared/lib/money";
import { formatAuthorName } from "@/frontend/lib/format";
import type { Book } from "@/frontend/types";

export default function BookCard({
  book,
  priority = false,
}: {
  book: Book;
  priority?: boolean;
}) {
  const outOfStock = (book.stock ?? 0) <= 0;
  const author = formatAuthorName(book.authors?.[0]?.name);
  const rating = Number(book.rating ?? 0);
  const reviewCount = book.reviewCount ?? 0;
  const hasStruckPrice =
    book.originalPrice !== undefined &&
    book.originalPrice !== null &&
    book.price !== undefined &&
    book.price !== null &&
    book.originalPrice > book.price;

  return (
    <article className="book-card">
      <Link href={`/books/${book._id}`} className="book-cover-wrap">
        <BookCover src={book.coverImage} title={book.title} priority={priority} />

        {outOfStock ? <span className="out-of-stock-overlay">out of stock</span> : null}
      </Link>

      <div className="book-card-body">
        <Link href={`/books/${book._id}`}>
          <h2 className="book-card-title">{book.title}</h2>
        </Link>
        <p className="book-card-author">by {author}</p>

        <div className="book-card-rating">
          <span className="rating-badge">
            {rating.toFixed(1)}
            <StarFilled className="star" />
          </span>
          <span>({reviewCount})</span>
        </div>

        <div className="book-card-price">
          <span className="price-now">{formatINR(book.price)}</span>
          {hasStruckPrice ? (
            <span className="price-was">{formatINR(book.originalPrice)}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}



