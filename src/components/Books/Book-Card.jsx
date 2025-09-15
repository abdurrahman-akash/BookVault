import { Link } from "react-router-dom";

export const BookCard = ({ book }) => {
    const { bookId, bookName, author, category, rating, image, tags } = book;

  return (
    <Link to={`/book/${bookId}`}>
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Book Image */}
      <div className="bg-gray-100 p-6 flex justify-center items-center h-48">
        <img 
          src={image || "/api/placeholder/120/160"} 
          alt={bookName}
          className="h-32 w-auto object-contain"
        />
      </div>
      
      {/* Book Details */}
      <div className="p-4">
        {/* Tags */}
        <div className="flex gap-2 mb-3">
          {
            tags.map((tag, index) => (
              <button key={index} className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded border border-green-200">
                {tag}
              </button>
            ))
          }
        </div>
        
        {/* Title */}
        <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">
          {bookName}
        </h3>
        
        {/* Author */}
        <p className="text-sm text-gray-600 mb-3">
          By: {author}
        </p>
        
        {/* Category and Rating */}
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">
            {category}
          </span>
          <div className="flex items-center gap-1">
            <span className="text-sm font-bold text-gray-900">{rating}</span>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
    </Link>
    
  )
}
