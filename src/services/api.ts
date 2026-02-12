import axios from "axios";
import type { Book } from "../types/Book";

const API_URL = "https://crudcrud.com/api/d3b2a78399f347f2a98bf95f05d5e2f1/books";

export const getBooks = async (): Promise<Book[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addBook = async (book: Book): Promise<Book> => {
  const response = await axios.post(API_URL, book);
  return response.data;
};

export const deleteBook = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const updateBook = async (id: string, book: Book): Promise<void> => {
  const { _id, ...bookWithoutId } = book;

  await axios.put(`${API_URL}/${id}`, bookWithoutId);
};

