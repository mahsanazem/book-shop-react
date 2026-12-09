import { useState } from "react";
import { Link } from "react-router-dom";
import AddBook from "../AddBook/AddBook";

function Account({ readOnly, books, onAdd, onDelete }) {
  const [pending, setPending] = useState(null);
  const [error, setError] = useState("");

  async function removeBook(book) {
    if (!window.confirm(`Remove “${book.title}” from the catalog?`)) return;
    setPending(book.id);
    setError("");
    try {
      await onDelete(book.id);
    } catch {
      setError(`Couldn’t remove “${book.title}”. Try again.`);
    } finally {
      setPending(null);
    }
  }

  return (
    <section className="inner-page">
      <Link className="back-link" to="/">← Browse books</Link>
      <h1>{readOnly ? "Catalog" : "Manage catalog"}</h1>
      {!readOnly && <AddBook onAdd={onAdd} />}
      <div className="panel">
        <h2>Books in the catalog</h2>
        {readOnly && <p className="muted">This demo uses a sample catalog.</p>}
        {error && <p role="alert">{error}</p>}
        {books.length === 0 ? <p className="muted">There are no books in the catalog.</p> : (
          <ul className="record-list">
            {books.map((book) => (
              <li key={book.id}>
                <span><strong>{book.title}</strong><small>{book.author}</small></span>
                {!readOnly && <button className="button button-small" onClick={() => removeBook(book)} disabled={pending !== null} aria-label={`Remove ${book.title} from catalog`}>{pending === book.id ? "Removing…" : "Remove"}</button>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Account;
