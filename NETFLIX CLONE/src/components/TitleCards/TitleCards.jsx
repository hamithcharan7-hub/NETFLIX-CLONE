import React, { useEffect, useRef } from 'react';
import './TitleCards.css';
import cards_data from '../../assets/cards/Cards_data';
import { useNavigate } from 'react-router-dom';

const TitleCards = ({ title, category }) => {
  const cardsRef = useRef(null);
  const navigate = useNavigate();

  // Handle horizontal scrolling
  const handleWheel = (event) => {
    event.preventDefault();
    if (cardsRef.current) {
      cardsRef.current.scrollLeft += event.deltaY + event.deltaX;
    }
  };

  // Add & clean up event listener
  useEffect(() => {
    const refCurrent = cardsRef.current;
    if (refCurrent) {
      refCurrent.addEventListener('wheel', handleWheel, { passive: false });
    }

    // 🧹 Clean up to prevent memory leaks
    return () => {
      if (refCurrent) {
        refCurrent.removeEventListener('wheel', handleWheel);
      }
    };
  }, []);

  const handleCardClick = (card) => {
    // Navigate to player with card data
    navigate('/player', {
      state: {
        title: card.name,
        description: card.description || `Watch ${card.name} on Netflix`,
        videoUrl: card.videoUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        poster: card.image
      }
    });
  };

  return (
    <div className="title-cards">
      <h2>{title ? title : 'Popular on Netflix'}</h2>

      <div className="card-list" ref={cardsRef}>
        {cards_data.map((card, index) => (
          <div 
            className="card" 
            key={index}
            onClick={() => handleCardClick(card)}
          >
            <img src={card.image} alt={card.name || 'Movie Thumbnail'} />
            <p>{card.name}</p>
            <div className="card-overlay">
              <div className="play-icon">▶</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
