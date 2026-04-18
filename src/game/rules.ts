import type { Buildings } from "../types";

export const BASE_COSTS: Record<keyof Buildings, { metal: number; crystal: number }> = {
    metal_mine: { metal: 60, crystal: 15 },
    crystal_mine: { metal: 48, crystal: 24 },
    deuterium_synthesizer: { metal: 225, crystal: 75 },
    solar_plant: { metal: 75, crystal: 30 },
    shipyard: { metal: 400, crystal: 200 },
    research_lab: { metal: 200, crystal: 400 },
};

export const SHIP_COSTS = {
    fighter: { metal: 1000, crystal: 500 },
    cruiser: { metal: 5000, crystal: 2000 },
    recycler: { metal: 2000, crystal: 1000 },
};

export function getProduction(building: keyof Buildings, level: number): number {
    const multiplier = level * Math.pow(1.1, level);
    // Base production for all planets (even at level 0)
    const base_metal = 30;
    const base_crystal = 15;

    switch (building) {
        case "metal_mine": return base_metal + Math.floor(100 * multiplier); // Was 30
        case "crystal_mine": return base_crystal + Math.floor(80 * multiplier); // Was 20
        case "deuterium_synthesizer": return Math.floor(50 * multiplier); // Was 10
        // Base Energy logic handled in hook or here? 
        // Let's make solar plant return base + prod so it's consistent 
        // OR better: use variable
        case "solar_plant": return 200 + Math.floor(100 * multiplier); // 200 Base Energy!
        default: return 0;
    }
}

export function getConsumption(building: keyof Buildings, level: number): number {
    if (level === 0) return 0;
    const multiplier = level * Math.pow(1.1, level);
    switch (building) {
        case "metal_mine": return Math.floor(10 * multiplier);
        case "crystal_mine": return Math.floor(10 * multiplier);
        case "deuterium_synthesizer": return Math.floor(20 * multiplier);
        default: return 0;
    }
}

export function getBuildingCost(building: keyof Buildings, level: number) {
    const base = BASE_COSTS[building];
    const factor = Math.pow(1.5, level);
    return {
        metal: Math.floor(base.metal * factor),
        crystal: Math.floor(base.crystal * factor),
    };
}
