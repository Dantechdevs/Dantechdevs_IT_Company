import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
    const [dark, setDark] = useState(() => {
        return localStorage.getItem('dantech_theme') === 'dark';
    });

    useEffect(() => {
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        localStorage.setItem('dantech_theme', dark ? 'dark' : 'light');
    }, [dark]);

    return (
        <button
            className="theme-toggle"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
        >
            {dark ? '🌙' : '☀️'}
        </button>
    );
}
