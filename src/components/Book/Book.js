import { Link } from "react-router-dom";
import { formatPrice } from "../../formatPrice";

const covers = ["plum", "ochre", "cedar", "pine"];

function Book({ book, inBag, onAdd }) {
  const cover = covers[Math.abs(Number(book.id)) % covers.length] || covers[0];
  const hasPrice = Number.isFinite(book.price);

  return (
    <article className="book-card">
      <div className={`cover-stage ${cover}`} aria-hidden="true">
        <div className="book-cover">
          <span className="cover-title">{book.title}</span>
          <span className="cover-ornament">✦</span>
          <span className="cover-author">{book.author}</span>
        </div>
        {book.coverUrl && (
          <img
            className="edition-cover"
            src={book.coverUrl}
            alt=""
            loading="lazy"
            onError={(event) => { event.currentTarget.hidden = true; }}
          />
        )}
      </div>
      <div className="book-details">
        <p className="book-category">{book.category || "Other"}</p>
        <h3>{book.title}</h3>
        <p className="author">{book.author || "Author unspecified"}</p>
        <div className="book-action">
          <span>{hasPrice ? formatPrice(book.price) : "Price pending"}</span>
          {inBag ? <Link className="button button-small" to="/checkout">View bag</Link> : (
            <button className="button button-small" disabled={!hasPrice} onClick={() => onAdd(book)} aria-label={hasPrice ? `Add ${book.title} to bag` : `${book.title} unavailable`}>
              {hasPrice ? "Add to bag" : "Unavailable"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default Book;
