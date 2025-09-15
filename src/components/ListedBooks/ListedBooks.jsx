import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ListedBooks = () => {
  const [activeTab, setActiveTab] = useState("read");
  const [books, setBooks] = useState([]);
  const [sortBy, setSortBy] = useState("rating");

  useEffect(() => {
    // Fetch books from booksData.json
    fetch('/booksData.json')
      .then(res => res.json())
      .then(data => {
        // Add type property to books for demo purposes
        // In a real app, you would get this from localStorage or user data
        const booksWithType = data.map(book => ({
          ...book,
          type: book.bookId % 2 === 0 ? "wishlist" : "read" // Demo: even IDs go to wishlist, odd to read
        }));
        setBooks(booksWithType);
      })
      .catch(error => {
        console.error('Error fetching books:', error);
        setBooks([]);
      });
  }, []);

  const filteredBooks = books.filter(book => 
    activeTab === "read" ? book.type === "read" : book.type === "wishlist"
  );

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "pages") return b.totalPages - a.totalPages;
    if (sortBy === "year") return b.yearOfPublishing - a.yearOfPublishing;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-white min-h-screen">
      {/* Header with centered title and background */}
      <div className="bg-gray-100 rounded-lg py-6 mb-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">Books</h1>
        
        {/* Sort Dropdown - centered */}
        <div className="flex justify-center">
          <div className="dropdown dropdown-bottom">
            <div tabIndex={0} role="button" className="btn btn-success text-white px-6 rounded-lg">
              Sort by
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <ul tabIndex={0} className="dropdown-content menu bg-gray-100 text-black rounded-lg z-[1] w-48 p-2 shadow-lg border">
              <li><a onClick={() => setSortBy("rating")} className="hover:bg-gray-200 rounded px-3 py-2">Rating</a></li>
              <li><a onClick={() => setSortBy("pages")} className="hover:bg-gray-200 rounded px-3 py-2">Number of pages</a></li>
              <li><a onClick={() => setSortBy("year")} className="hover:bg-gray-200 rounded px-3 py-2">Publish year</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-8">
        <button 
          className={`px-6 py-3 font-medium text-lg border-b-2 transition-colors ${
            activeTab === "read" 
              ? "border-green-500 text-green-600" 
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("read")}
        >
          Read Books
        </button>
        <button 
          className={`px-6 py-3 font-medium text-lg border-b-2 transition-colors ${
            activeTab === "wishlist" 
              ? "border-green-500 text-green-600" 
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("wishlist")}
        >
          Wishlist Books
        </button>
      </div>

      {/* Books List */}
      <div className="space-y-4">
        {sortedBooks.map((book) => (
          <div key={book.bookId} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex gap-6">
              {/* Book Image */}
              <div className="flex-shrink-0">
                <div className="w-24 h-32 bg-gray-100 rounded-lg flex items-center justify-center p-3">
                  <img 
                    src={book.image} 
                    alt={book.bookName}
                    className="w-full h-full object-contain rounded"
                  />
                </div>
              </div>
              
              {/* Book Details */}
              <div className="flex-1 space-y-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {book.bookName}
                  </h2>
                  <p className="text-gray-600">By: {book.author}</p>
                </div>
                
                {/* Tags and Year */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-700">Tag:</span>
                    {book.tags?.map((tag, index) => (
                      <span key={index} className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full border border-green-200">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Year of Publishing: {book.yearOfPublishing}</span>
                  </div>
                </div>
                
                {/* Publisher and Pages */}
                <div className="flex flex-wrap items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>Publisher: {book.publisher}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Page: {book.totalPages}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button className="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg font-medium hover:bg-blue-100 transition-colors">
                    Category: {book.category}
                  </button>
                  <button className="px-4 py-2 bg-yellow-50 text-yellow-600 border border-yellow-200 rounded-lg font-medium hover:bg-yellow-100 transition-colors">
                    Rating: {"⭐".repeat(Math.floor(book.rating))}
                  </button>
                  <button className="px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors">
                    <Link to={`/book/${book.bookId}`}>
                      View Details
                    </Link>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {sortedBooks.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No books found</h3>
            <p className="text-gray-500">
              No books available in {activeTab === "read" ? "Read Books" : "Wishlist"}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListedBooks;
