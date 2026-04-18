import { useState } from 'react';
import { useGameEngine } from '../hooks/useGame';
import { Sidebar } from './Sidebar';
import { TopResourceBar } from './TopResourceBar';
import { Overview } from '../views/Overview';
import { BuildingView } from '../views/BuildingView';
import { ShipyardView } from '../views/ShipyardView';
import { ResearchView } from '../views/ResearchView';
import { GalaxyView } from '../views/GalaxyView';
import { SettingsView } from '../views/SettingsView';
import { audioManager } from '../game/SoundManager';
import type { User } from '../services/auth';

interface GameLayoutProps {
    user: User;
    onLogout: () => void;
}

export function GameLayout({ user, onLogout }: GameLayoutProps) {
    const [currentView, setCurrentView] = useState('overview');
    const { gameState, processTurn, upgradeBuilding, buildFleet } = useGameEngine(user.username);

    // Play ambience on first valid interaction if possible (user must click first)
    const handleNavigate = (view: string) => {
        audioManager.playClick();
        // Start ambience on first interaction (any navigation)
        audioManager.startAmbience();
        setCurrentView(view);
    };

    const handleTurn = () => {
        processTurn();
        audioManager.playSuccess();
    };

    // View Router
    const renderView = () => {
        switch (currentView) {
            case 'overview':
                return <Overview gameState={gameState} />;
            case 'resources':
                return <BuildingView category="resources" gameState={gameState} onUpgrade={upgradeBuilding} />;
            case 'facilities':
                return <BuildingView category="facilities" gameState={gameState} onUpgrade={upgradeBuilding} />;
            case 'shipyard':
                return <ShipyardView gameState={gameState} onBuildFleet={buildFleet} />;
            case 'research':
                return <ResearchView gameState={gameState} />;
            case 'galaxy':
                return <GalaxyView />;
            case 'settings':
                return <SettingsView user={user} />;
            default:
                return <Overview gameState={gameState} />;
        }
    };

    return (
        <div className="game-layout">
            <Sidebar
                currentView={currentView}
                onNavigate={handleNavigate}
                onLogout={onLogout}
            />
            <div className="main-area">
                <TopResourceBar resources={gameState.resources} cycle={gameState.cycle} />
                <div className="content-view">
                    {renderView()}

                    <div style={{ marginTop: '50px', borderTop: '1px solid #333', paddingTop: '20px' }}>
                        <button className="next-turn-btn" onClick={handleTurn}>Next Cycle</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
