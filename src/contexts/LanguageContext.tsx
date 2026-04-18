import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'en' | 'es' | 'de';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const TRANSLATIONS: Record<Language, Record<string, string>> = {
    en: {
        'menu.overview': 'Overview',
        'menu.resources': 'Resources',
        'menu.facilities': 'Facilities',
        'menu.shipyard': 'Shipyard',
        'menu.research': 'Research',
        'menu.galaxy': 'Galaxy',
        'menu.settings': 'Settings',
        'menu.logout': 'Logout',
        'settings.title': 'Settings',
        'settings.language': 'Language',
        'settings.reset': 'Game Data',
        'settings.reset_btn': 'Reset Data (Fix Stuck Game)',
        'settings.reset_desc': 'If your game state is corrupted or you want to start over, you can reset your progress here.',
    },
    es: {
        'menu.overview': 'Visión General',
        'menu.resources': 'Recursos',
        'menu.facilities': 'Instalaciones',
        'menu.shipyard': 'Hangar',
        'menu.research': 'Investigación',
        'menu.galaxy': 'Galaxia',
        'menu.settings': 'Ajustes',
        'menu.logout': 'Cerrar Sesión',
        'settings.title': 'Ajustes',
        'settings.language': 'Idioma',
        'settings.reset': 'Datos del Juego',
        'settings.reset_btn': 'Reiniciar Datos (Arreglar Juego)',
        'settings.reset_desc': 'Si tu juego está corrupto o quieres empezar de nuevo, puedes reiniciar tu progreso aquí.',
    },
    de: {
        'menu.overview': 'Übersicht',
        'menu.resources': 'Versorgung',
        'menu.facilities': 'Anlagen',
        'menu.shipyard': 'Schiffswerft',
        'menu.research': 'Forschung',
        'menu.galaxy': 'Galaxie',
        'menu.settings': 'Einstellungen',
        'menu.logout': 'Abmelden',
        'settings.title': 'Einstellungen',
        'settings.language': 'Sprache',
        'settings.reset': 'Spieldaten',
        'settings.reset_btn': 'Daten zurücksetzen (Fix)',
        'settings.reset_desc': 'Wenn dein Spielstand fehlerhaft ist, kannst du hier von vorne beginnen.',
    }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>(() => {
        return (localStorage.getItem('vgame_language') as Language) || 'en';
    });

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('vgame_language', lang);
    };

    const t = (key: string) => {
        return TRANSLATIONS[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
