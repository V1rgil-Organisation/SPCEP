import {useEffect, useState} from 'react';

import './ThemeToggle.css';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'spcep-theme';

function getInitialTheme(): Theme {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        window.localStorage.setItem(STORAGE_KEY, theme);
    }, [theme]);

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
            aria-label={`Activer le thème ${theme === 'light' ? 'sombre' : 'clair'}`}
            title={`Thème ${theme === 'light' ? 'clair' : 'sombre'}`}
        >
            <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
            <span>{theme === 'light' ? 'Mode sombre' : 'Mode clair'}</span>
        </button>
    );
}
