import axios from 'axios';

const TMDB_API_KEY = 'c8dea14dc917687ac631a52620e4f7ad';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

export const fetchTrendingMovies = async () => {
  try {
    const response = await tmdbApi.get('/trending/all/week');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return [];
  }
};

export const fetchPopularMovies = async () => {
  try {
    const response = await tmdbApi.get('/movie/popular');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return [];
  }
};

export const fetchTopRatedMovies = async () => {
  try {
    const response = await tmdbApi.get('/movie/top_rated');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    return [];
  }
};

export const fetchNetflixOriginals = async () => {
  try {
    const response = await tmdbApi.get('/discover/tv', {
      params: {
        with_networks: 213,
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching Netflix originals:', error);
    return [];
  }
};

export const searchMovies = async (query) => {
  try {
    const response = await tmdbApi.get('/search/multi', {
      params: {
        query,
      },
    });
    return response.data.results.filter(item => item.poster_path);
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};

export const fetchMovieVideos = async (movieId, mediaType = 'movie') => {
  try {
    const response = await tmdbApi.get(`/${mediaType}/${movieId}/videos`);
    const videos = response.data.results;
    const trailer = videos.find(video => video.type === 'Trailer' && video.site === 'YouTube');
    return trailer ? trailer.key : null;
  } catch (error) {
    console.error('Error fetching movie videos:', error);
    return null;
  }
};

export const fetchMovieDetails = async (movieId, mediaType = 'movie') => {
  try {
    const response = await tmdbApi.get(`/${mediaType}/${movieId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};