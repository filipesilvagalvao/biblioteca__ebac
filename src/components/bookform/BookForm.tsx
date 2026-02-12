import { useState, type SyntheticEvent} from "react";
import type { Book } from "../../types/Book";
import styles from "./BookForm.module.css"

interface BookFormProps {
  onAdd: (book: Book) => void;
}

export const BookForm = ({ onAdd }: BookFormProps) => {
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

  const handleSubmit = (e:SyntheticEvent) => {
    e.preventDefault();

    if (!title || !author) return;

    onAdd({ title, author, status });

    setTitle("");
    setAuthor("");
    setStatus("Não lido");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }} className={styles.form}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value as "Lido" | "Não lido")
        }
      >
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>

      <button type="submit">Adicionar</button>
    </form>
  );
};
