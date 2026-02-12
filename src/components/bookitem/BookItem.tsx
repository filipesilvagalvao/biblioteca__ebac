import type { Book } from "../../types/Book";
import styles from "./BookItem.module.css"
interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onToggleStatus: (book: Book) => void;
}

export const BookItem = ({ book, onDelete, onToggleStatus }: BookItemProps) => {
  return (
    <div className={styles.bookCard + " actions"}>
      <h3>{book.title}</h3>
      <p>Autor: {book.author}</p>
      <p className={`status ${book.status === "Lido" ? "lido" : "nao-lido"}`}>Status: {book.status}</p>

      <button
        className={styles.deleteBtn}
        onClick={() => book._id && onDelete(book._id)}>
        Remover
      </button>

      <button
        className={styles.toggleBtn}
        onClick={() => onToggleStatus(book)}>
        Alternar Status
      </button>
    </div>
  );
};
