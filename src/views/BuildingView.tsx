
import type { Buildings, GameState } from '../types';
import { getBuildingCost } from '../game/rules';

interface BuildingViewProps {
    category: 'resources' | 'facilities';
    gameState: GameState;
    onUpgrade: (building: keyof Buildings) => void;
}

const BUILDING_NAMES: Record<keyof Buildings, string> = {
    metal_mine: "Metal Mine",
    crystal_mine: "Crystal Mine",
    deuterium_synthesizer: "Deuterium Synthesizer",
    solar_plant: "Solar Plant",
    shipyard: "Shipyard",
    research_lab: "Research Lab",
};

export function BuildingView({ category, gameState, onUpgrade }: BuildingViewProps) {
    const { resources, buildings } = gameState;

    // Filter buildings based on category
    const visibleBuildings: (keyof Buildings)[] = category === 'resources'
        ? ['metal_mine', 'crystal_mine', 'deuterium_synthesizer', 'solar_plant']
        : ['shipyard', 'research_lab'];

    return (
        <div className="view-container">
            <h1>{category === 'resources' ? 'Resources' : 'Facilities'}</h1>
            <div className="buildings-grid">
                <div className="grid">
                    {visibleBuildings.map((key) => {
                        const level = buildings[key];
                        const cost = getBuildingCost(key, level);
                        const canAfford = resources.metal >= cost.metal && resources.crystal >= cost.crystal;

                        return (
                            <div key={key} className="building-card">
                                <div className="building-info">
                                    <h3>{BUILDING_NAMES[key]}</h3>
                                    <p className="level">Level {level}</p>
                                </div>
                                <div className="building-actions">
                                    <p className="cost">
                                        M: {cost.metal.toLocaleString()} | C: {cost.crystal.toLocaleString()}
                                    </p>
                                    <button
                                        disabled={!canAfford}
                                        onClick={() => onUpgrade(key)}
                                    >
                                        {level === 0 ? 'Build' : 'Upgrade'}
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
