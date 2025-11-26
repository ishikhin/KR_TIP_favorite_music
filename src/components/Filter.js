import React from 'react';

const Filter = ({ currentFilter, onFilterChange }) => {
    const filters = [
        { value: 'all', label: 'Все песни', icon: '/icons/icon-music.png' },
        { value: 'favorites', label: 'Избранные', icon: '/icons/icon-star.png' }
    ];

    return (
        <div className="filter-container">
            <span className="filter-label">Показать:</span>
            <div className="filter-buttons">
                {filters.map(filter => (
                    <button
                        key={filter.value}
                        onClick={() => onFilterChange(filter.value)}
                        className={`filter-btn ${currentFilter === filter.value ? 'active' : ''}`}
                    >
                        <img src={filter.icon} alt="" className="filter-icon" />
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Filter;