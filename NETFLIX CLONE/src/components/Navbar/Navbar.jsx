import React, { useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import search_icon from '../../assets/search_icon.svg';
import bell_icon from '../../assets/bell_icon.svg';
import profile_img from '../../assets/profile_img.png';
import caret_icon from '../../assets/caret_icon.svg';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Handle scroll effect
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real app, you'd implement search functionality
      console.log('Searching for:', searchQuery);
    }
  };

  const handleSignOut = () => {
    navigate('/login');
  };

  return (
    <div className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      {/* Left Section */}
      <div className="navbar-left">
        <img 
          src={logo} 
          alt="Netflix Logo" 
          className="logo" 
          onClick={() => navigate('/')}
        />
        <ul className="nav-links">
          <li onClick={() => navigate('/')}>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        {showSearch ? (
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search movies, TV shows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              autoFocus
            />
            <button type="submit" className="search-submit">Search</button>
            <button 
              type="button" 
              className="search-close"
              onClick={() => setShowSearch(false)}
            >
              ✕
            </button>
          </form>
        ) : (
          <img 
            src={search_icon} 
            alt="Search" 
            className="icon" 
            onClick={() => setShowSearch(true)}
          />
        )}
        <p>Children</p>
        <img src={bell_icon} alt="Notifications" className="icon" />

        <div className="navbar-profile">
          <img src={profile_img} alt="Profile" className="profile" />
          <img src={caret_icon} alt="Dropdown" className="caret" />
          <div className="dropdown">
            <p onClick={handleSignOut}>Sign out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
