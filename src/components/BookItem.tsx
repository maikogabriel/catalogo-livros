import type{ Book } from "../types/Book";
import api from "../services/api";

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onUpdate: (book: Book) => void;
}

export default function BookItem({
  book,
  onDelete,
  onUpdate,
}: BookItemProps) {
  async function handleDelete() {
    if (!book._id) return;

    try {
      await api.delete(`/${book._id}`);
      onDelete(book._id);
    } catch (error) {
      console.error("Erro ao remover livro", error);
    }
  }

  async function toggleStatus() {
  if (!book._id) return;

  const { _id, ...bookWithoutId } = book;

  const updatedBook: Omit<Book, "_id"> = {
    ...bookWithoutId,
    status: book.status === "Lido" ? "Não lido" : "Lido",
  };

  try {
    await api.put(`/${_id}`, updatedBook);
    onUpdate({ ...updatedBook, _id });
  } catch (error) {
    console.error("Erro ao atualizar status", error);
  }
}


  return (
  <div className="book">
    <div>
      <strong>{book.title}</strong>
      <p>{book.author}</p>

      <span
        className={`status ${
          book.status === "Lido" ? "status-lido" : "status-nao-lido"
        }`}
      >
        {book.status}
      </span>
    </div>

    <div className="actions">
      <button onClick={toggleStatus}>Status</button>
      <button onClick={handleDelete}>Remover</button>
    </div>
  </div>
);
}
