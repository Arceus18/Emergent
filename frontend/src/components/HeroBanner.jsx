import React, { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { Button } from './ui/button';
import { fetchMovieVideos } from '../services/tmdb';

const HeroBanner = ({ movie, onPlayClick }) => {
  const [videoKey, setVideoKey] = useState(null);

  useEffect(() => {
    if (movie) {
      loadVideo();
    }
  }, [movie]);

  const loadVideo = async () => {
    const key = await fetchMovieVideos(movie.id, movie.media_type || 'tv');
    setVideoKey(key);
  };

  if (!movie) return null;

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  };

  return (
    <div 
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      
      <div className="relative h-full flex flex-col justify-center px-8 md:px-16 max-w-2xl">
        <h1 className="text-white text-4xl md:text-6xl font-bold mb-4">
          {movie.title || movie.name || movie.original_name}
        </h1>
        
        <p className="text-white text-lg md:text-xl mb-6 leading-relaxed">
          {truncate(movie.overview, 200)}
        </p>

        <div className="flex space-x-4">
          <Button 
            className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg font-semibold flex items-center space-x-2"
            onClick={() => videoKey && onPlayClick(videoKey)}
          >
            <Play className="w-6 h-6 fill-current" />
            <span>Play</span>
          </Button>
          <Button 
            className="bg-gray-500/70 text-white hover:bg-gray-500/50 px-8 py-6 text-lg font-semibold flex items-center space-x-2"
          >
            <Info className="w-6 h-6" />
            <span>More Info</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;