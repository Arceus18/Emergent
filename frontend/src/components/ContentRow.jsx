import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ContentRow = ({ title, movies, onMovieClick, large = false }) => {
  const rowRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = direction === 'left' ? -800 : 800;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      
      setTimeout(() => {
        checkScroll();
      }, 300);
    }
  };

  const checkScroll = () => {
    if (rowRef.current) {
      setShowLeft(rowRef.current.scrollLeft > 0);
      setShowRight(
        rowRef.current.scrollLeft < rowRef.current.scrollWidth - rowRef.current.clientWidth - 10
      );
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="px-8 mb-8 group">
      <h2 className="text-white text-xl md:text-2xl font-semibold mb-4">{title}</h2>
      
      <div className="relative">
        {showLeft && (
          <button
            onClick={() => handleScroll('left')}
            className="absolute left-0 top-0 bottom-0 z-20 w-12 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft className="text-white w-8 h-8" />
          </button>
        )}
        
        <div 
          ref={rowRef}
          className="flex space-x-2 overflow-x-scroll scrollbar-hide"
          onScroll={checkScroll}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className={`flex-shrink-0 cursor-pointer transform transition-transform duration-300 hover:scale-110 hover:z-10 ${
                large ? 'w-60' : 'w-44'
              }`}
              onClick={() => onMovieClick(movie)}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${large ? movie.poster_path : movie.backdrop_path || movie.poster_path}`}
                alt={movie.title || movie.name}
                className="w-full rounded-md"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
                }}
              />
            </div>
          ))}
        </div>

        {showRight && (
          <button
            onClick={() => handleScroll('right')}
            className="absolute right-0 top-0 bottom-0 z-20 w-12 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight className="text-white w-8 h-8" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ContentRow;