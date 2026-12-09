import { Link } from "react-router-dom";
import { formatPrice } from "../../formatPrice";

function Checkout({ books, onRemove }) {
  return (
    <section className="inner-page">
      <Link className="back-link" to="/">← Browse books</Link>
      <h1>Your bag</h1>
      {books.length === 0 ? (
        <div className="empty"><p>Your bag is empty.</p><Link className="button" to="/">Explore the shelves</Link></div>
      ) : (
        <div className="panel">
          <ul className="record-list">
            {books.map((book) => (
              <li key={book.id}>
                <span><strong>{book.title}</strong><small>{book.author}</small></span>
                <strong>{formatPrice(book.price)}</strong>
                <button className="button button-small" onClick={() => onRemove(book.id)} aria-label={`Remove ${book.title} from bag`}>Remove</button>
              </li>
            ))}
          </ul>
          <div className="total"><span>Subtotal</span><strong>{formatPrice(books.reduce((sum, book) => sum + book.price, 0))}</strong></div>
          <p className="muted">Online payment is unavailable.</p>
        </div>
      )}
    </section>
  );
}

export default Checkout;
