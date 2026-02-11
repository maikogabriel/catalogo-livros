import { useState } from "react";
import type { Book } from "../types/Book";
import api from "../services/api";

interface BookFormProps {
  onBookAdded: (book: Book) => void;
}

export default function BookForm({ onBookAdded }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const newBook: Book = { title, author, status };

    try {
      const response = await api.post<Book>("", newBook);
      onBookAdded(response.data);

      setTitle("");
      setAuthor("");
      setStatus("Não lido");
    } catch (error) {
      console.error("Erro ao adicionar livro", error);
    }
  }

  return (
  <form className="form" onSubmit={handleSubmit}>
    <input
      placeholder="Título"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />

    <input
      placeholder="Autor"
      value={author}
      onChange={(e) => setAuthor(e.target.value)}
      required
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
}
