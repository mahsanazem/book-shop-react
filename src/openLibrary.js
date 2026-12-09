import axios from "axios";

const searchEndpoint = "https://openlibrary.org/search.json";

export async function fetchBookMetadata(books, signal) {
  const keys = [...new Set(books.map((book) => book.openLibraryKey))]
    .filter((key) => /^\/works\/OL\d+W$/.test(key));
  if (!keys.length) return new Map();

  const { data } = await axios.get(searchEndpoint, {
    signal,
    timeout: 5000,
    params: {
      q: `key:(${keys.map((key) => `"${key}"`).join(" OR ")})`,
      fields: "key,title,author_name,cover_i",
      limit: keys.length
    }
  });

  return new Map(data.docs.map((work) => [
    work.key,
    {
      title: work.title,
      author: work.author_name?.join(", "),
      coverUrl: work.cover_i ? `https://covers.openlibrary.org/b/id/${work.cover_i}-M.jpg?default=false` : undefined
    }
  ]));
}
