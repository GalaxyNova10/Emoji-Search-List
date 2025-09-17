// src/App.js
import React, { useState } from 'react';
import { emojiList } from './emojiList'; // Import our local emoji data
import './App.css';

function App() {
  const [searchText, setSearchText] = useState('');
  const [displayedEmojis, setDisplayedEmojis] = useState([]);
  const [view, setView] = useState('searching');

  const handleSearch = (event) => {
    event.preventDefault();
    if (searchText.trim() === '') return;

    // Filter the imported list directly
    const filteredResults = emojiList.filter((emoji) =>
      emoji.keywords.toLowerCase().includes(searchText.toLowerCase())
    );
    
    setDisplayedEmojis(filteredResults);
    setView('results'); // Switch to the results view
  };

  // Resets the state to go back to the search screen
  const handleGoBack = () => {
    setView('searching');
    setSearchText('');
    setDisplayedEmojis([]);
  };

  return (
    <div className={`app-container ${view === 'searching' ? 'view-searching' : 'view-results'}`}>
      {view === 'searching' ? (
        // --- SEARCH VIEW UI ---
        <div className="search-view">
          <h1> Emoji Search App 🧐</h1>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              className="search-input"
              placeholder="Search for an emoji..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </form>
        </div>
      ) : (
        // --- RESULTS VIEW UI ---
        <div className="results-view">
          <div className="results-header">
            <button onClick={handleGoBack} className="back-button">
              ← Back
            </button>
            <h2>Results for "{searchText}"</h2>
          </div>

          <div className="emoji-grid">
            {displayedEmojis.length > 0 ? (
              displayedEmojis.map((emoji, index) => (
                <div key={index} className="emoji-item">
                  {emoji.symbol}
                </div>
              ))
            ) : (
              <p className="no-results">No emojis found.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;