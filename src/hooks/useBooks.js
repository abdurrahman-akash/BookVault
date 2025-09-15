import { useState, useEffect } from 'react';
import {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
  searchBooks
} from '../utils/bookDatabase';
import { showToast } from '../utils/toast';

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all books
  const fetchBooks = async (filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await getAllBooks(filters);
      
      if (result.success) {
        setBooks(result.data);
      } else {
        setError(result.error);
        showToast(result.message, 'error');
      }
    } catch (err) {
      setError(err.message);
      showToast('Failed to fetch books', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Add a new book
  const handleAddBook = async (bookData) => {
    setLoading(true);
    
    try {
      const result = await addBook(bookData);
      
      if (result.success) {
        setBooks(prevBooks => [...prevBooks, result.data]);
        showToast(result.message, 'success');
        return result;
      } else {
        showToast(result.message, 'error');
        return result;
      }
    } catch (err) {
      showToast('Failed to add book', 'error');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Update a book
  const handleUpdateBook = async (bookId, updateData) => {
    setLoading(true);
    
    try {
      const result = await updateBook(bookId, updateData);
      
      if (result.success) {
        setBooks(prevBooks => 
          prevBooks.map(book => 
            book.bookId === bookId ? result.data : book
          )
        );
        showToast(result.message, 'success');
        return result;
      } else {
        showToast(result.message, 'error');
        return result;
      }
    } catch (err) {
      showToast('Failed to update book', 'error');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Delete a book
  const handleDeleteBook = async (bookId) => {
    setLoading(true);
    
    try {
      const result = await deleteBook(bookId);
      
      if (result.success) {
        setBooks(prevBooks => prevBooks.filter(book => book.bookId !== bookId));
        showToast(result.message, 'success');
        return result;
      } else {
        showToast(result.message, 'error');
        return result;
      }
    } catch (err) {
      showToast('Failed to delete book', 'error');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Search books
  const handleSearchBooks = async (searchTerm) => {
    setLoading(true);
    
    try {
      const result = await searchBooks(searchTerm);
      
      if (result.success) {
        setBooks(result.data);
        return result;
      } else {
        showToast(result.message, 'error');
        return result;
      }
    } catch (err) {
      showToast('Search failed', 'error');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Load books on hook initialization
  useEffect(() => {
    fetchBooks();
  }, []);

  return {
    books,
    loading,
    error,
    fetchBooks,
    addBook: handleAddBook,
    updateBook: handleUpdateBook,
    deleteBook: handleDeleteBook,
    searchBooks: handleSearchBooks,
  };
};

// Hook for single book operations
export const useBook = (bookId) => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBook = async () => {
    if (!bookId) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await getBookById(bookId);
      
      if (result.success) {
        setBook(result.data);
      } else {
        setError(result.error);
        showToast(result.message, 'error');
      }
    } catch (err) {
      setError(err.message);
      showToast('Failed to fetch book', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBook();
  }, [bookId]);

  return {
    book,
    loading,
    error,
    refetch: fetchBook,
  };
};