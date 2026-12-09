import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import BookList from "./components/BookList/BookList";
import FilterBook from "./components/FilterBook/FilterBook";
import Account from "./components/Account/Account";
import Checkout from "./components/Checkout/Checkout";
import { fetchBookMetadata } from "./openLibrary";

const demo = process.env.REACT_APP_DEMO === "true";
const endpoint = "http://localhost:8000/books";
const catalogUrl = demo ? `${process.env.PUBLIC_URL}/demo-catalog.json` : endpoint;
const bagKey = "book-shop-bag";

function readBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(bagKey));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function App() {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("loading");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All books");
  const [bag, setBag] = useState(readBag);
  const [notice, setNotice] = useState("");

  const loadBooks = useCallback(async (signal) => {
    setStatus("loading");
    try {
      const response = await axios.get(catalogUrl, { signal });
      const catalog = demo ? response.data.books : response.data;
      setBooks(catalog);
      setStatus("ready");

      try {
        const metadata = await fetchBookMetadata(catalog, signal);
        if (signal?.aborted) return;
        setBooks((previous) => previous.map((book) => {
          const work = metadata.get(book.openLibraryKey);
          return work ? {
            ...book,
            title: work.title || book.title,
            author: work.author || book.author,
            coverUrl: work.coverUrl
          } : book;
        }));
      } catch {
        // Keep the catalog usable when Open Library is unavailable.
      }
    } catch (error) {
      if (!axios.isCancel(error)) setStatus("error");
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    // Let Strict Mode clean up its first effect before starting the request.
    queueMicrotask(() => {
      if (!controller.signal.aborted) loadBooks(controller.signal);
    });
    return () => controller.abort();
  }, [loadBooks]);

  useEffect(() => {
    try {
      localStorage.setItem(bagKey, JSON.stringify(bag));
    } catch {
      // The bag remains usable for the current session.
    }
  }, [bag]);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(""), 3200);
    return () => clearTimeout(timeout);
  }, [notice]);

  async function addBook(book) {
    const response = await axios.post(endpoint, book);
    setBooks((previous) => [...previous, response.data]);
  }

  async function deleteBook(id) {
    await axios.delete(`${endpoint}/${id}`);
    setBooks((previous) => previous.filter((book) => book.id !== id));
    setBag((previous) => previous.filter((bookId) => bookId !== id));
    setCategory("All books");
  }

  function addToBag(book) {
    setBag((previous) => previous.includes(book.id) ? previous : [...previous, book.id]);
    setNotice(`${book.title} added to your bag.`);
  }

  function resetFilters() {
    setQuery("");
    setCategory("All books");
  }

  const categories = ["All books", ...new Set(books.map((book) => book.category || "Other"))];
  const search = query.trim().toLowerCase();
  const visibleBooks = books.filter((book) =>
    (category === "All books" || (book.category || "Other") === category) &&
    [book.title, book.author].some((value) => value?.toLowerCase().includes(search))
  );
  const bagBooks = books.filter((book) => bag.includes(book.id) && Number.isFinite(book.price));

  const catalogStatus = status === "loading"
    ? <p className="empty" role="status">Loading books…</p>
    : <div className="empty" role="status">
        <p>We couldn’t load the catalog.</p>
        <button className="button" onClick={() => loadBooks()}>Try again</button>
      </div>;

  return (
    <>
      <Navbar count={bagBooks.length} />
      <main className="container">
        <Routes>
          <Route path="/" element={
            <>
              <section className="hero" aria-labelledby="hero-title">
                <div className="hero-copy">
                  <p className="eyebrow">THE INDEPENDENT BOOKSHOP</p>
                  <h1 id="hero-title">A good book<br />changes <em>everything.</em></h1>
                  <p>Find a story to get lost in, an idea to hold onto, or a favorite to pass along.</p>
                  <button className="button button-light" onClick={() => document.getElementById("catalog-title").focus()}>Explore the shelves <span aria-hidden="true">↓</span></button>
                </div>
                <img src={`${process.env.PUBLIC_URL}/reading-room.jpg`} alt="An open book and olive sprig resting on a stack of clothbound books" />
              </section>

              <section id="catalog" className="catalog" aria-labelledby="catalog-title">
                <div className="section-heading">
                  <h2 id="catalog-title" tabIndex={-1}>Browse the shelves</h2>
                  <FilterBook query={query} onFilter={setQuery} />
                </div>
                <div className="catalog-toolbar">
                  <div className="filters" role="group" aria-label="Book categories">
                    {categories.map((name) => (
                      <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>
                    ))}
                  </div>
                  {status === "ready" && <span className="result-count" role="status">{visibleBooks.length} {visibleBooks.length === 1 ? "book" : "books"}</span>}
                </div>
                {status !== "ready" ? catalogStatus : visibleBooks.length ? (
                  <BookList books={visibleBooks} bag={bag} onAdd={addToBag} />
                ) : (
                  <div className="empty">
                    <p>{books.length ? "No books match your search." : "The shelves are empty."}</p>
                    {books.length ? <button className="button" onClick={resetFilters}>Clear filters</button> : <Link className="button" to="/account">Add a book</Link>}
                  </div>
                )}
              </section>
            </>
          } />
          <Route path="/account" element={status === "ready" ? <Account readOnly={demo} books={books} onAdd={addBook} onDelete={deleteBook} /> : catalogStatus} />
          <Route path="/checkout" element={status === "ready" ? <Checkout books={bagBooks} onRemove={(id) => setBag((previous) => previous.filter((bookId) => bookId !== id))} /> : catalogStatus} />
          <Route path="*" element={<div className="empty"><h1>Page not found</h1><Link className="button" to="/">Back to the bookshop</Link></div>} />
        </Routes>
      </main>
      <footer className="container footer">
        <Link to="/">Book Shop</Link>
        <a href="https://openlibrary.org/">Book data from Open Library</a>
        <Link to="/account">{demo ? "View catalog" : "Manage catalog"}</Link>
      </footer>
      <div className={notice ? "toast" : "sr-only"} role="status">{notice}</div>
    </>
  );
}

export default App;
