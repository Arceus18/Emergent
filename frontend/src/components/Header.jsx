import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { Input } from './ui/input';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black' : 'bg-gradient-to-b from-black to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center space-x-8">
          <h1 
            className="text-red-600 text-3xl font-bold cursor-pointer"
            onClick={() => navigate('/')}
          >
            NETFLIX
          </h1>
          <nav className="hidden md:flex space-x-6 text-white text-sm">
            <a href="/" className="hover:text-gray-300 transition-colors">Home</a>
            <a href="#" className="hover:text-gray-300 transition-colors">TV Shows</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Movies</a>
            <a href="#" className="hover:text-gray-300 transition-colors">New & Popular</a>
            <a href="#" className="hover:text-gray-300 transition-colors">My List</a>
          </nav>
        </div>

        <div className="flex items-center space-x-6">
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center">
              <Input 
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-black border-white text-white w-64"
                autoFocus
              />
              <button type="submit" className="hidden">Search</button>
            </form>
          ) : (
            <Search 
              className="text-white w-6 h-6 cursor-pointer hover:text-gray-300 transition-colors"
              onClick={() => setSearchOpen(true)}
            />
          )}
          <Bell className="text-white w-6 h-6 cursor-pointer hover:text-gray-300 transition-colors" />
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center">
              <span className="text-white text-sm font-bold">U</span>
            </div>
            <ChevronDown className="text-white w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;