import type { User } from '../services/auth';
import { useLanguage } from '../contexts/LanguageContext';
import { audioManager } from '../game/SoundManager';
import { useState } from 'react';

interface SettingsViewProps {
    user: User;
}

export function SettingsView({ user }: SettingsViewProps) {
    const { language, setLanguage, t } = useLanguage();
    const [isMuted, setIsMuted] = useState(audioManager.muted);

    const handleReset = () => {
        if (confirm('Are you sure you want to reset all game data? This cannot be undone.')) {
            localStorage.removeItem(`vgame_state_${user.username}`);
            window.location.reload();
        }
    };

    const toggleSound = () => {
        const muted = audioManager.toggleMute();
        setIsMuted(muted);
    };

    const testSound = () => {
        audioManager.playSuccess();
    };

    return (
        <div className="view-container">
            <h1>{t('settings.title')}</h1>

            <div className="building-card" style={{ padding: '20px', height: 'auto', marginBottom: '20px' }}>
                <h3>Audio Systems</h3>
                <div style={{ display: 'flex', gap: '15px', marginTop: '15px', alignItems: 'center' }}>
                    <button onClick={toggleSound}>
                        {isMuted ? 'Unmute Audio' : 'Mute Audio'}
                    </button>
                    {!isMuted && (
                        <button onClick={testSound} style={{ backgroundColor: '#3b82f6' }}>
                            Test System
                        </button>
                    )}
                </div>
                <p style={{ fontSize: '0.8rem', color: '#8492a6', marginTop: '10px' }}>
                    Procedural audio engine: 50Hz Alpha-Drone
                </p>
            </div>

            <div className="building-card" style={{ padding: '20px', height: 'auto', marginBottom: '20px' }}>
                <h3>{t('settings.language')}</h3>
                <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                    <button
                        onClick={() => { setLanguage('en'); audioManager.playClick(); }}
                        disabled={language === 'en'}
                        style={{ opacity: language === 'en' ? 0.5 : 1 }}
                    >
                        English
                    </button>
                    <button
                        onClick={() => setLanguage('es')}
                        disabled={language === 'es'}
                        style={{ opacity: language === 'es' ? 0.5 : 1 }}
                    >
                        Español
                    </button>
                    <button
                        onClick={() => setLanguage('de')}
                        disabled={language === 'de'}
                        style={{ opacity: language === 'de' ? 0.5 : 1 }}
                    >
                        Deutsch
                    </button>
                </div>
            </div>

            <div className="building-card" style={{ padding: '20px', height: 'auto' }}>
                <h3>{t('settings.reset')}</h3>
                <p style={{ color: '#8492a6', marginBottom: '20px' }}>
                    {t('settings.reset_desc')}
                </p>
                <button
                    style={{ backgroundColor: '#ef4444' }}
                    onClick={handleReset}
                >
                    {t('settings.reset_btn')}
                </button>
            </div>
        </div>
    );
}
