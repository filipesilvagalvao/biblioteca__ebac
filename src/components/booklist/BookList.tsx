import { useEffect, useState } from "react";
import type { Book } from "../../types/Book";
import { getBooks, addBook, deleteBook, updateBook } from "../../crudcrud/api";
import { BookItem } from "../bookitem/BookItem";
import { BookForm } from "../bookform/BookForm";
import styles from "./BookList.module.css"

export const BookList = () => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  const handleAdd = async (book: Book) => {
    const newBook = await addBook(book);
    setBooks((prev) => [...prev, newBook]);
  };

  const handleDelete = async (id: string) => {
    await deleteBook(id);
    setBooks((prev) => prev.filter((book) => book._id !== id));
  };

  const handleToggleStatus = async (book: Book) => {
    if (!book._id) return;

    const updatedBook: Book = {
      ...book,
      status: book.status === "Lido" ? "Não lido" : "Lido",
    };

    await updateBook(book._id, updatedBook);

    setBooks((prev) =>
      prev.map((b) => (b._id === book._id ? updatedBook : b))
    );
  };

  return (
    <div className={styles.container}>
      <h1>Catálogo de Livros</h1>
      <BookForm onAdd={handleAdd} />

      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      ))}
    </div>
  );
};
