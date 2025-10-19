import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import MovieModal from '../components/MovieModal';
import VideoModal from '../components/VideoModal';
import { searchMovies } from '../services/tmdb';
import { Search as SearchIcon } from 'lucide-react';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [videoKey, setVideoKey] = useState(null);

  useEffect(() => {
    if (query) {
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (searchQuery) => {
    setLoading(true);
    try {
      const movies = await searchMovies(searchQuery);
      setResults(movies);
    } catch (error) {
      console.error('Search error:', error);
    }
    setLoading(false);
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handlePlayClick = (videoKey) => {
    setVideoKey(videoKey);
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="pt-24 px-8">
        {loading ? (
          <div className="text-white text-center py-20">
            <div className="text-xl">Searching...</div>
          </div>
        ) : results.length > 0 ? (
          <>
            <h2 className="text-white text-2xl mb-6">Search results for "{query}"</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {results.map((movie) => (
                <div 
                  key={movie.id}
                  className="cursor-pointer transform transition-transform duration-300 hover:scale-105"
                  onClick={() => handleMovieClick(movie)}
                >
                  <img 
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title || movie.name}
                    className="w-full rounded-md"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
                    }}
                  />
                </div>
              ))}
            </div>
          </>
        ) : query ? (
          <div className="text-white text-center py-20">
            <SearchIcon className="mx-auto mb-4 w-16 h-16 text-gray-600" />
            <p className="text-xl">No results found for "{query}"</p>
          </div>
        ) : (
          <div className="text-white text-center py-20">
            <SearchIcon className="mx-auto mb-4 w-16 h-16 text-gray-600" />
            <p className="text-xl">Search for movies and TV shows</p>
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)}
          onPlayClick={handlePlayClick}
        />
      )}

      {videoKey && (
        <VideoModal 
          videoKey={videoKey} 
          onClose={() => setVideoKey(null)}
        />
      )}
    </div>
  );
};

export default Search;