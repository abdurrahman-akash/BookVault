import { useLoaderData, useParams } from "react-router-dom";

const BookDetail = () => {
  const { bookId } = useParams();
  const id = parseInt(bookId);

  const data = useLoaderData();

  const book = data.find(book => book.bookId === id);
  
  if (!book) {
    return <div>Book not found</div>;
  }

  const { bookName, author, image, review, category, tags, totalPages, publisher, yearOfPublishing, rating } = book;

  const handleMarkAsRead = () => {
    /**
     * 1. Understand what to store or save: => bookId
     * 2. Where to store: Database
     * 3. Array, List, Object
     * 4. Check: if the book is already in the readlist
     * 5. if not, then add the book to the readlist
     * 6. if yes, then alert the user that the book is already in the readlist
     * 7. Show a toast notification to the user that the book has been added to the readlist
     */
    
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 font-sans">
      <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Book Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="bg-gray-100 p-12 rounded-2xl">
              <img
                src={image}
                alt={bookName}
                className="w-80 h-96 object-contain"
              />
            </div>
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            {/* Title and Author */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                {bookName}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                By : {author}
              </p>
            </div>

            {/* Category */}
            <div className="inline-block bg-gray-200 px-4 py-2 rounded-lg">
              <span className="text-gray-700 font-medium">{category}</span>
            </div>

            {/* Summary */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Summary :</h3>
              <p className="text-gray-700 leading-relaxed">
                {review}
              </p>
            </div>

            {/* Tags */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Tag</h3>
              <div className="flex flex-wrap gap-3">
                {tags && tags.map((tag, index) => (
                  <span key={index} className="text-sm px-3 py-2 bg-green-100 text-green-600 rounded border border-green-200">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Book Information */}
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-600">Number of Pages:</span>
                  <p className="font-semibold text-gray-900">{totalPages}</p>
                </div>
                <div>
                  <span className="text-gray-600">Publisher:</span>
                  <p className="font-semibold text-gray-900">{publisher}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-600">Year of Publishing:</span>
                  <p className="font-semibold text-gray-900">{yearOfPublishing}</p>
                </div>
                <div>
                  <span className="text-gray-600">Rating:</span>
                  <p className="font-semibold text-gray-900">{rating}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <button onClick={handleMarkAsRead} className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors pointer">
                Mark as Read
              </button>
              <button className="px-6 py-3 bg-cyan-400 hover:bg-cyan-500 text-white rounded-lg font-semibold transition-colors">
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
