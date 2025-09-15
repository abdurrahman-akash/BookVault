import HeroImage from '../../assets/images/books.jpg';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div>
      <div className="hero bg-gray-50 min-h-auto py-16">
        <div className="hero-content flex-col lg:flex-row-reverse max-w-7xl mx-auto px-8 gap-16">
          <div className="flex-1 flex justify-center lg:justify-end">
            <img
              src={HeroImage}
              className="w-80 lg:w-96 h-auto object-cover"
              alt="Book"
            />
          </div>
          <div className="flex-1 text-center lg:text-left lg:pr-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-12 font-serif">
              Books to freshen up<br />
              your bookshelf
            </h1>
            <Link to="/listed-books" className="btn bg-green-500 hover:bg-green-600 text-white border-none px-10 py-4 text-lg font-semibold rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl">
              View The List
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
