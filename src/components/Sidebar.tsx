

import { useLanguage } from '../contexts/LanguageContext';

interface SidebarProps {
    currentView: string;
    onNavigate: (view: string) => void;
    onLogout: () => void;
}

export function Sidebar({ currentView, onNavigate, onLogout }: SidebarProps) {
    const { t } = useLanguage();

    const menuItems = [
        { id: 'overview', label: t('menu.overview') },
        { id: 'resources', label: t('menu.resources') },
        { id: 'facilities', label: t('menu.facilities') },
        { id: 'shipyard', label: t('menu.shipyard') },
        { id: 'research', label: t('menu.research') },
        { id: 'galaxy', label: t('menu.galaxy') },
    ];

    return (
        <aside className="sidebar">
            <h2>Vgame</h2>
            <ul className="nav-links">
                {menuItems.map(item => (
                    <li key={item.id}>
                        <button
                            className={currentView === item.id ? 'active' : ''}
                            onClick={() => onNavigate(item.id)}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
                <li>
                    <button onClick={onLogout}>{t('menu.logout')}</button>
                </li>
                <li>
                    <button
                        className={currentView === 'settings' ? 'active' : ''}
                        onClick={() => onNavigate('settings')}
                    >
                        {t('menu.settings')}
                    </button>
                </li>
            </ul>
        </aside>
    );
}
