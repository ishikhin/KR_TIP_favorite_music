import React from 'react';
import SongItem from './SongItem';

const SongList = ({ songs, onDeleteSong, onToggleFavorite }) => {
    if (songs.length === 0) {
        return (
            <div className="empty-state">
                <img src="/icons/icon-music.png" alt="No songs" className="empty-icon" />
                <h3>Пока нет песен</h3>
                <p>Добавьте первую песню в вашу коллекцию!</p>
            </div>
        );
    }

    return (
        <div className="song-list">
            {songs.map(song => (
                <SongItem
                    key={song.id}
                    song={song}
                    onDelete={onDeleteSong}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </div>
    );
};

export default SongList;