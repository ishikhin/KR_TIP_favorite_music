import React, { useState } from 'react';

const SongForm = ({ onAddSong }) => {
    const [formData, setFormData] = useState({
        title: '',
        artist: '',
        url: ''
    });

    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Название обязательно';
        if (!formData.artist.trim()) newErrors.artist = 'Исполнитель обязателен';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onAddSong(formData);
        setFormData({ title: '', artist: '', url: '' });
        setErrors({});
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    return (
        <div className="song-form-card">
            <h2 className="form-title">Добавить новую песню</h2>
            <form onSubmit={handleSubmit} className="song-form">
                <div className="form-group">
                    <label htmlFor="title" className="form-label">
                        Название песни *
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className={`form-input ${errors.title ? 'error' : ''}`}
                        placeholder="Введите название песни"
                    />
                    {errors.title && <span className="error-message">{errors.title}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="artist" className="form-label">
                        Исполнитель *
                    </label>
                    <input
                        type="text"
                        id="artist"
                        name="artist"
                        value={formData.artist}
                        onChange={handleChange}
                        className={`form-input ${errors.artist ? 'error' : ''}`}
                        placeholder="Введите имя исполнителя"
                    />
                    {errors.artist && <span className="error-message">{errors.artist}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="url" className="form-label">
                        Ссылка на музыку
                    </label>
                    <input
                        type="url"
                        id="url"
                        name="url"
                        value={formData.url}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="https://example.com/song"
                    />
                </div>

                <button type="submit" className="submit-btn">
                    <img src="/icons/icon-plus.png" alt="Add" className="btn-icon" />
                    Добавить песню
                </button>
            </form>
        </div>
    );
};

export default SongForm;