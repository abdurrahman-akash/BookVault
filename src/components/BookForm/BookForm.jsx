import { useEffect } from 'react';
import { useFormValidation } from '../../hooks/useFormValidation';
// import { useBooks } from '../../hooks/useBooks';

const BookForm = ({ book = null, onSuccess, onCancel }) => {
  // const { addBook, updateBook } = useBooks(); // Uncomment when useBooks hook is available

  // Mock functions for now
  const addBook = async (bookData) => {
    console.log('Adding book:', bookData);
    return { success: true, data: bookData };
  };

  const updateBook = async (bookId, bookData) => {
    console.log('Updating book:', bookId, bookData);
    return { success: true, data: bookData };
  };

  // Custom validation schema for book form
  const bookFormSchema = {
    bookName: [
      'required',
      { type: 'length', options: { min: 1, max: 200 } }
    ],
    author: [
      'required',
      { type: 'name', options: { minLength: 2, maxLength: 100 } }
    ],
    category: [
      'required'
    ],
    totalPages: [
      { type: 'numeric', options: { min: 1, max: 10000, integer: true } }
    ],
    rating: [
      { type: 'numeric', options: { min: 0, max: 5 } }
    ],
    yearOfPublishing: [
      { type: 'numeric', options: { min: 1000, max: new Date().getFullYear(), integer: true } }
    ],
    image: [
      'url'
    ]
  };

  const {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit: handleFormSubmit,
    setFormDataValues
  } = useFormValidation(
    {
      bookName: '',
      author: '',
      image: '',
      review: '',
      totalPages: '',
      rating: '',
      category: '',
      tags: '',
      publisher: '',
      yearOfPublishing: ''
    },
    bookFormSchema
  );

  // Pre-fill form if editing existing book
  useEffect(() => {
    if (book) {
      setFormDataValues({
        bookName: book.bookName || '',
        author: book.author || '',
        image: book.image || '',
        review: book.review || '',
        totalPages: book.totalPages || '',
        rating: book.rating || '',
        category: book.category || '',
        tags: book.tags ? book.tags.join(', ') : '',
        publisher: book.publisher || '',
        yearOfPublishing: book.yearOfPublishing || ''
      });
    }
  }, [book, setFormDataValues]);

  // Handle form submission
  const handleSubmit = handleFormSubmit(async (data) => {
    // Prepare data for submission
    const bookData = {
      ...data,
      totalPages: data.totalPages ? parseInt(data.totalPages) : null,
      rating: data.rating ? parseFloat(data.rating) : null,
      yearOfPublishing: data.yearOfPublishing ? parseInt(data.yearOfPublishing) : null,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : []
    };

    let result;
    if (book) {
      // Update existing book
      result = await updateBook(book.bookId, bookData);
    } else {
      // Add new book
      result = await addBook(bookData);
    }

    if (result && result.success) {
      onSuccess && onSuccess(result.data);
    }
  });

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {book ? 'Edit Book' : 'Add New Book'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Book Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Book Name *
            </label>
            <input
              type="text"
              name="bookName"
              value={formData.bookName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-3 py-2 border text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                errors.bookName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter book name"
            />
            {errors.bookName && <p className="text-red-500 text-sm mt-1">{errors.bookName}</p>}
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Author *
            </label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-3 py-2 border text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                errors.author ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter author name"
            />
            {errors.author && <p className="text-red-500 text-sm mt-1">{errors.author}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-3 py-2 border text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                errors.category ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select category</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Science Fiction">Science Fiction</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Mystery">Mystery</option>
              <option value="Romance">Romance</option>
              <option value="Thriller">Thriller</option>
              <option value="Biography">Biography</option>
              <option value="History">History</option>
              <option value="Classic">Classic</option>
            </select>
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
          </div>

          {/* Publisher */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Publisher
            </label>
            <input
              type="text"
              name="publisher"
              value={formData.publisher}
              onChange={handleChange}
              className="w-full px-3 py-2 border text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter publisher name"
            />
          </div>

          {/* Total Pages */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Total Pages
            </label>
            <input
              type="number"
              name="totalPages"
              value={formData.totalPages}
              onChange={handleChange}
              className={`w-full px-3 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                errors.totalPages ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter total pages"
              min="1"
            />
            {errors.totalPages && <p className="text-red-500 text-sm mt-1">{errors.totalPages}</p>}
          </div>

          {/* Year of Publishing */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year of Publishing
            </label>
            <input
              type="number"
              name="yearOfPublishing"
              value={formData.yearOfPublishing}
              onChange={handleChange}
              className={`w-full px-3 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                errors.yearOfPublishing ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter publication year"
              min="1000"
              max={new Date().getFullYear()}
            />
            {errors.yearOfPublishing && <p className="text-red-500 text-sm mt-1">{errors.yearOfPublishing}</p>}
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label>
            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className={`w-full px-3 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                errors.rating ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter rating (0-5)"
              min="0"
              max="5"
              step="0.1"
            />
            {errors.rating && <p className="text-red-500 text-sm mt-1">{errors.rating}</p>}
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full px-3 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter image URL"
            />
          </div>

          {/* Tags */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              className="w-full px-3 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter tags separated by commas (e.g., Classic, Romance, Drama)"
            />
            <p className="text-sm text-gray-500 mt-1">Separate multiple tags with commas</p>
          </div>

          {/* Review */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Review/Description
            </label>
            <textarea
              name="review"
              value={formData.review}
              onChange={handleChange}
              rows="4"
              className="w-full px-3 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter book review or description"
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2  border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : (book ? 'Update Book' : 'Add Book')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookForm;