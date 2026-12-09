import { useState } from "react";

function AddBook({ onAdd }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const title = fields.get("title").trim();
    if (!title) {
      setMessage("Enter a book title.");
      return;
    }

    const price = fields.get("price");
    setPending(true);
    setMessage("");
    try {
      await onAdd({
        title,
        author: fields.get("author").trim(),
        category: fields.get("category").trim() || "Other",
        ...(price === "" ? {} : { price: Number(price) })
      });
      form.reset();
      setMessage(`${title} was added to the catalog.`);
    } catch {
      setMessage("Couldn’t add the book. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="panel add-form" onSubmit={submit}>
      <h2>Add a book</h2>
      <div className="form-grid">
        <label>Title <input name="title" required maxLength={120} /></label>
        <label>Author <input name="author" maxLength={100} /></label>
        <label>Category <input name="category" maxLength={40} /></label>
        <label>Price (USD) <input name="price" type="number" min="0" step="0.01" /></label>
      </div>
      <button className="button" disabled={pending}>{pending ? "Adding…" : "Add book"}</button>
      {message && <p className="form-message" role="status">{message}</p>}
    </form>
  );
}

export default AddBook;
