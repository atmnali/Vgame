import type { Fleet, GameState } from '../types';
import { SHIP_COSTS } from '../game/rules';

interface ShipyardProps {
    gameState: GameState;
    onBuildFleet: (ship: keyof Fleet, amount: number) => void;
}

const SHIP_NAMES: Record<keyof Fleet, string> = {
    fighter: "Light Fighter",
    cruiser: "Heavy Cruiser",
    recycler: "Recycler"
};

export function ShipyardView({ gameState, onBuildFleet }: ShipyardProps) {
    const { resources, fleet, buildings } = gameState;

    if (buildings.shipyard === 0) {
        return (
            <div className="view-container">
                <h1>Shipyard</h1>
                <div className="error-message" style={{ textAlign: 'center', marginTop: '50px' }}>
                    <h2>Shipyard Required</h2>
                    <p>You must build a Shipyard in Facilities to construct ships.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="view-container">
            <h1>Shipyard</h1>
            <div className="buildings-grid">
                <div className="grid">
                    {(Object.keys(SHIP_NAMES) as Array<keyof Fleet>).map((key) => {
                        const cost = SHIP_COSTS[key];
                        const owned = fleet[key];
                        const canAfford = resources.metal >= cost.metal && resources.crystal >= cost.crystal;

                        return (
                            <div key={key} className="building-card">
                                <div className="building-info">
                                    <h3>{SHIP_NAMES[key]}</h3>
                                    <p className="level">Available: {owned}</p>
                                </div>
                                <div className="building-actions">
                                    <p className="cost">
                                        M: {cost.metal.toLocaleString()} | C: {cost.crystal.toLocaleString()}
                                    </p>
                                    <button
                                        disabled={!canAfford}
                                        onClick={() => onBuildFleet(key, 1)}
                                    >
                                        Build 1
                                    </button>
                                    <button
                                        disabled={!canAfford} // Simplified check, assumes cost*10 check logic eventually
                                        onClick={() => onBuildFleet(key, 1)} // Simplified for UI demo
                                    >
                                        Build
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
