import React, { useState, useEffect } from 'react';
import { X, Play, Plus, ThumbsUp } from 'lucide-react';
import { Button } from './ui/button';
import { fetchMovieVideos, fetchMovieDetails } from '../services/tmdb';

const MovieModal = ({ movie, onClose, onPlayClick }) => {
  const [details, setDetails] = useState(null);
  const [videoKey, setVideoKey] = useState(null);

  useEffect(() => {
    if (movie) {
      loadDetails();
    }
  }, [movie]);

  const loadDetails = async () => {
    const mediaType = movie.media_type || (movie.first_air_date ? 'tv' : 'movie');
    const [movieDetails, video] = await Promise.all([
      fetchMovieDetails(movie.id, mediaType),
      fetchMovieVideos(movie.id, mediaType)
    ]);
    setDetails(movieDetails);
    setVideoKey(video);
  };

  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="relative bg-zinc-900 rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
        >
          <X className="text-white w-6 h-6" />
        </button>

        <div className="relative">
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path}`}
            alt={movie.title || movie.name}
            className="w-full h-96 object-cover rounded-t-lg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
          
          <div className="absolute bottom-8 left-8 right-8">
            <h2 className="text-white text-4xl font-bold mb-4">
              {movie.title || movie.name || movie.original_name}
            </h2>
            
            <div className="flex space-x-3">
              <Button 
                className="bg-white text-black hover:bg-gray-200 px-6 py-2 text-lg font-semibold flex items-center space-x-2"
                onClick={() => videoKey && onPlayClick(videoKey)}
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Play</span>
              </Button>
              <button className="bg-zinc-800/80 hover:bg-zinc-700 rounded-full p-3 transition-colors">
                <Plus className="text-white w-5 h-5" />
              </button>
              <button className="bg-zinc-800/80 hover:bg-zinc-700 rounded-full p-3 transition-colors">
                <ThumbsUp className="text-white w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-4 mb-4 text-sm">
                {details?.vote_average && (
                  <span className="text-green-500 font-semibold">
                    {Math.round(details.vote_average * 10)}% Match
                  </span>
                )}
                {(movie.release_date || movie.first_air_date) && (
                  <span className="text-gray-400">
                    {new Date(movie.release_date || movie.first_air_date).getFullYear()}
                  </span>
                )}
                {details?.runtime && (
                  <span className="text-gray-400">{details.runtime} min</span>
                )}
                {details?.number_of_seasons && (
                  <span className="text-gray-400">
                    {details.number_of_seasons} Season{details.number_of_seasons > 1 ? 's' : ''}
                  </span>
                )}
              </div>
              
              <p className="text-white text-lg mb-4">{movie.overview}</p>
            </div>

            <div className="text-sm">
              {details?.genres && details.genres.length > 0 && (
                <div className="mb-4">
                  <span className="text-gray-500">Genres: </span>
                  <span className="text-white">
                    {details.genres.map(g => g.name).join(', ')}
                  </span>
                </div>
              )}
              
              {details?.vote_average && (
                <div className="mb-4">
                  <span className="text-gray-500">Rating: </span>
                  <span className="text-white">{details.vote_average.toFixed(1)}/10</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;