import Book from "../Book/Book";

function BookList({ books, bag, onAdd }) {
  return (
    <div className="book-grid">
      {books.map((book) => <Book key={book.id} book={book} inBag={bag.includes(book.id)} onAdd={onAdd} />)}
    </div>
  );
}

export default BookList;
