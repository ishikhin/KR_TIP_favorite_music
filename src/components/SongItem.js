import React from 'react';

const SongItem = ({ song, onDelete, onToggleFavorite }) => {
    const handleUrlClick = (e) => {
        if (!song.url) {
            e.preventDefault();
            alert('Ссылка на песню не указана');
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const getUrlDomain = (url) => {
        try {
            return new URL(url).hostname;
        } catch {
            return 'ссылка';
        }
    };

    return (
        <div className={`song-item ${song.favorite ? 'favorite' : ''}`}>
            <div className="song-content">
                <div className="song-info">
                    <div className="song-header">
                        <img src="/icons/icon-music.png" alt="Music" className="song-icon" />
                        <h3 className="song-title">{song.title}</h3>
                    </div>
                    <p className="song-artist">{song.artist}</p>

                    {song.url && (
                        <a
                            href={song.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="song-url"
                            onClick={handleUrlClick}
                        >
                            <img src="/icons/icon-wave-sound.png" alt="Listen" className="url-icon" />
                            Слушать на {getUrlDomain(song.url)}
                        </a>
                    )}

                    <span className="song-date">Добавлено: {formatDate(song.addedDate)}</span>
                </div>

                <div className="song-actions">
                    <button
                        onClick={() => onToggleFavorite(song.id)}
                        className={`favorite-btn ${song.favorite ? 'active' : ''}`}
                        aria-label={song.favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                        title={song.favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                    >
                        <img
                            src="/icons/icon-star.png"
                            alt="Favorite"
                            className={`star-icon ${song.favorite ? 'active' : ''}`}
                        />
                    </button>

                    <button
                        onClick={() => {
                            if (window.confirm('Удалить эту песню из списка?')) {
                                onDelete(song.id);
                            }
                        }}
                        className="delete-btn"
                        aria-label="Удалить песню"
                        title="Удалить песню"
                    >
                        <img src="/icons/icon-garbage.png" alt="Delete" className="delete-icon" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SongItem;