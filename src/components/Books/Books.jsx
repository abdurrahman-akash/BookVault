import { useState } from "react"
import { BookCard } from "./Book-Card"
import { useEffect } from "react"

export const Books = () => {

    const [books, setBooks] = useState([])

    useEffect(() => {
        fetch('./booksData.json')
        .then(res => res.json())
        .then(data => setBooks(data))
    }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-center text-black mb-12">Books</h2>
        
        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {books.slice(0, 9).map(book => (
            <BookCard key={book.bookId} book={book} />
          ))}
        </div>
    </div>
  )
}
