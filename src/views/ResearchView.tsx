
import type { GameState } from '../types';

interface ResearchViewProps {
    gameState: GameState;
}

export function ResearchView({ }: ResearchViewProps) {
    const researches = [
        { name: 'Energy Technology', level: 0, cost: { metal: 0, crystal: 800, deuterium: 400 } },
        { name: 'Laser Technology', level: 0, cost: { metal: 200, crystal: 100, deuterium: 0 } },
        { name: 'Ion Technology', level: 0, cost: { metal: 1000, crystal: 300, deuterium: 100 } },
        { name: 'Hyperspace Technology', level: 0, cost: { metal: 4000, crystal: 2000, deuterium: 1000 } },
        { name: 'Plasma Technology', level: 0, cost: { metal: 2000, crystal: 4000, deuterium: 1000 } },
    ];

    return (
        <div className="view-container">
            <h1>Research Lab</h1>
            <div className="buildings-grid">
                <div className="grid">
                    {researches.map((tech) => (
                        <div key={tech.name} className="building-card">
                            <div className="building-info">
                                <h3>{tech.name}</h3>
                                <p className="level">Level {tech.level}</p>
                                <p className="desc">Enhances your empire's capabilities.</p>
                            </div>
                            <div className="building-actions">
                                <p className="cost">
                                    M: {tech.cost.metal.toLocaleString()} | C: {tech.cost.crystal.toLocaleString()} | D: {tech.cost.deuterium.toLocaleString()}
                                </p>
                                <button disabled>Research (Coming Soon)</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
