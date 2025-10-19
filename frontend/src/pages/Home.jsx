import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import MovieModal from '../components/MovieModal';
import VideoModal from '../components/VideoModal';
import { fetchTrendingMovies, fetchPopularMovies, fetchTopRatedMovies, fetchNetflixOriginals } from '../services/tmdb';

const Home = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [netflixOriginals, setNetflixOriginals] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [videoKey, setVideoKey] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      const [trending, popular, topRated, originals] = await Promise.all([
        fetchTrendingMovies(),
        fetchPopularMovies(),
        fetchTopRatedMovies(),
        fetchNetflixOriginals()
      ]);
      
      setTrendingMovies(trending);
      setPopularMovies(popular);
      setTopRatedMovies(topRated);
      setNetflixOriginals(originals);
      setLoading(false);
    } catch (error) {
      console.error('Error loading content:', error);
      setLoading(false);
    }
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handlePlayClick = (videoKey) => {
    setVideoKey(videoKey);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-red-600 text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <HeroBanner movie={netflixOriginals[0]} onPlayClick={handlePlayClick} />
      
      <div className="relative z-10 -mt-32">
        <ContentRow 
          title="Netflix Originals" 
          movies={netflixOriginals} 
          onMovieClick={handleMovieClick}
          large
        />
        <ContentRow 
          title="Trending Now" 
          movies={trendingMovies} 
          onMovieClick={handleMovieClick}
        />
        <ContentRow 
          title="Popular on Netflix" 
          movies={popularMovies} 
          onMovieClick={handleMovieClick}
        />
        <ContentRow 
          title="Top Rated" 
          movies={topRatedMovies} 
          onMovieClick={handleMovieClick}
        />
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

export default Home;