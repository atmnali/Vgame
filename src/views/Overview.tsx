
import type { GameState } from '../types';

interface OverviewProps {
    gameState: GameState;
}

export function Overview({ gameState }: OverviewProps) {
    return (
        <div className="view-container">
            <h1>Overview</h1>
            <div className="planet-card">
                <div className="planet-header">
                    <h2>{gameState.planet_name}</h2>
                    <span>[1:1:1]</span>
                </div>
                <div className="planet-details">
                    <p><strong>Diameter:</strong> 12,800 km</p>
                    <p><strong>Temperature:</strong> approx. 12°C to 45°C</p>
                    <p><strong>Position:</strong> 1</p>
                    <p><strong>Points:</strong> {gameState.cycle * 10}</p>
                </div>
            </div>
        </div>
    );
}
