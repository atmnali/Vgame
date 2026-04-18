import { useState, useEffect } from 'react';
import type { GameState, Buildings } from '../types';
import { getProduction, getConsumption, getBuildingCost, SHIP_COSTS } from '../game/rules';
import type { Fleet } from '../types';

const INITIAL_STATE: GameState = {
    planet_name: "Colony Prime",
    cycle: 1,
    resources: { metal: 1000, crystal: 1000, deuterium: 0, energy: 0 },
    buildings: {
        metal_mine: 0,
        crystal_mine: 0,
        deuterium_synthesizer: 0,
        solar_plant: 0,
        shipyard: 0,
        research_lab: 0,
    },
    fleet: { fighter: 0, cruiser: 0, recycler: 0 },
};

export function useGameEngine(username: string) {
    const storageKey = `vgame_state_${username}`;

    const [gameState, setGameState] = useState<GameState>(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            return saved ? JSON.parse(saved) : INITIAL_STATE;
        } catch (e) {
            console.error("Failed to load save", e);
            return INITIAL_STATE;
        }
    });

    // Auto-save whenever state changes
    useEffect(() => {
        if (username) {
            localStorage.setItem(storageKey, JSON.stringify(gameState));
        }
    }, [gameState, username, storageKey]);

    const processTurn = () => {
        setGameState(prev => {
            const { buildings } = prev;

            const e_prod = getProduction("solar_plant", buildings.solar_plant);
            const e_cons =
                getConsumption("metal_mine", buildings.metal_mine) +
                getConsumption("crystal_mine", buildings.crystal_mine) +
                getConsumption("deuterium_synthesizer", buildings.deuterium_synthesizer);

            let efficiency = 1.0;
            if (e_prod < e_cons) {
                efficiency = e_cons > 0 ? e_prod / e_cons : 0;
            }

            const m_prod = Math.floor(getProduction("metal_mine", buildings.metal_mine) * efficiency);
            const c_prod = Math.floor(getProduction("crystal_mine", buildings.crystal_mine) * efficiency);
            const d_prod = Math.floor(getProduction("deuterium_synthesizer", buildings.deuterium_synthesizer) * efficiency);

            return {
                ...prev,
                cycle: prev.cycle + 1,
                resources: {
                    metal: prev.resources.metal + m_prod,
                    crystal: prev.resources.crystal + c_prod,
                    deuterium: prev.resources.deuterium + d_prod,
                    energy: e_prod - e_cons
                }
            };
        });
    };

    const upgradeBuilding = (building: keyof Buildings) => {
        setGameState(prev => {
            const level = prev.buildings[building];
            const cost = getBuildingCost(building, level);

            if (prev.resources.metal >= cost.metal && prev.resources.crystal >= cost.crystal) {
                return {
                    ...prev,
                    resources: {
                        ...prev.resources,
                        metal: prev.resources.metal - cost.metal,
                        crystal: prev.resources.crystal - cost.crystal
                    },
                    buildings: {
                        ...prev.buildings,
                        [building]: level + 1
                    }
                };
            }
            return prev;
        });
    };

    const buildFleet = (ship: keyof Fleet, amount: number) => {
        setGameState(prev => {
            const cost = SHIP_COSTS[ship];
            const totalMetal = cost.metal * amount;
            const totalCrystal = cost.crystal * amount;

            if (prev.resources.metal >= totalMetal && prev.resources.crystal >= totalCrystal) {
                return {
                    ...prev,
                    resources: {
                        ...prev.resources,
                        metal: prev.resources.metal - totalMetal,
                        crystal: prev.resources.crystal - totalCrystal
                    },
                    fleet: {
                        ...prev.fleet,
                        [ship]: prev.fleet[ship] + amount
                    }
                };
            }
            return prev;
        });
    };

    return { gameState, processTurn, upgradeBuilding, buildFleet };
}
