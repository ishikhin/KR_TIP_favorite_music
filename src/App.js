import React, { useState, useEffect } from 'react';
import SongForm from './components/SongForm';
import SongList from './components/SongList';
import Filter from './components/Filter';
import './styles.css';

function App() {
    const [songs, setSongs] = useState([]);
    const [filter, setFilter] = useState('all');

    // Загрузка песен из localStorage при загрузке компонента
    useEffect(() => {
        try {
            const storedSongs = localStorage.getItem('favorite-songs');
            if (storedSongs) {
                setSongs(JSON.parse(storedSongs));
            }
        } catch (error) {
            console.error('Error loading songs from localStorage:', error);
        }
    }, []);

    // Сохранение песен в localStorage при изменении
    useEffect(() => {
        try {
            localStorage.setItem('favorite-songs', JSON.stringify(songs));
        } catch (error) {
            console.error('Error saving songs to localStorage:', error);
        }
    }, [songs]);

    const addSong = (song) => {
        const newSong = {
            id: Date.now().toString(),
            title: song.title,
            artist: song.artist,
            url: song.url,
            favorite: false,
            addedDate: new Date().toISOString()
        };
        setSongs([newSong, ...songs]);
    };

    const deleteSong = (id) => {
        setSongs(songs.filter(song => song.id !== id));
    };

    const toggleFavorite = (id) => {
        setSongs(songs.map(song =>
            song.id === id ? { ...song, favorite: !song.favorite } : song
        ));
    };

    const filteredSongs = songs.filter(song => {
        if (filter === 'favorites') return song.favorite;
        return true;
    });

    return (
        <div className="app">
            <header className="app-header">
                <div className="container">
                    <h1 className="app-title">
                        <img src="/icons/icon-music-begin.png" alt="Music" className="app-logo" />
                        Любимые Песни
                    </h1>
                </div>
            </header>

            <main className="app-main">
                <div className="container">
                    <div className="app-grid">
                        <div className="form-section">
                            <SongForm onAddSong={addSong} />
                        </div>

                        <div className="list-section">
                            <div className="list-header">
                                <Filter currentFilter={filter} onFilterChange={setFilter} />
                                <div className="songs-count">
                                    Всего: {songs.length} | Избранные: {songs.filter(s => s.favorite).length}
                                </div>
                            </div>
                            <SongList
                                songs={filteredSongs}
                                onDeleteSong={deleteSong}
                                onToggleFavorite={toggleFavorite}
                            />
                        </div>
                    </div>
                </div>
            </main>

            <footer className="app-footer">
                <div className="container">
                    <p>Favorite Music App 2025</p>
                </div>
            </footer>
        </div>
    );
}

export default App;