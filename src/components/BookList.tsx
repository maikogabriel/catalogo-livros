import { useEffect, useState } from "react";
import type { Book } from "../types/Book";
import api from "../services/api";
import BookItem from "./BookItem";
import BookForm from "./BookForm";

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([]);

  // Carregar livros ao iniciar a aplicação
  useEffect(() => {
    async function loadBooks() {
      try {
        const response = await api.get<Book[]>("");
        setBooks(response.data);
      } catch (error) {
        console.error("Erro ao carregar livros", error);
      }
    }

    loadBooks();
  }, []);

  // Remover livro do estado
  function handleDelete(id: string) {
    setBooks((prev) => prev.filter((book) => book._id !== id));
  }

  // Atualizar status do livro no estado
  function handleUpdate(updatedBook: Book) {
    setBooks((prev) =>
      prev.map((book) =>
        book._id === updatedBook._id ? updatedBook : book
      )
    );
  }

  // Adicionar novo livro ao estado
  function handleAdd(book: Book) {
    setBooks((prev) => [...prev, book]);
  }

  return (
  <>
    <h2>Catálogo de Livros</h2>

    {books.length === 0 && (
      <p style={{ textAlign: "center", opacity: 0.7 }}>
        Nenhum livro cadastrado
      </p>
    )}

    {books.map((book) => (
      <BookItem
        key={book._id}
        book={book}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    ))}

    {/* 👇 ISSO TEM QUE EXISTIR */}
    <BookForm onBookAdded={handleAdd} />
  </>
)}
