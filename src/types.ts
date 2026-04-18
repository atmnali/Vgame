export type Resources = {
    metal: number;
    crystal: number;
    deuterium: number;
    energy: number;
};

export type Buildings = {
    metal_mine: number;
    crystal_mine: number;
    deuterium_synthesizer: number;
    solar_plant: number;
    shipyard: number;
    research_lab: number;
};

export type Fleet = {
    fighter: number;
    cruiser: number;
    recycler: number;
};

export type GameState = {
    planet_name: string;
    cycle: number;
    resources: Resources;
    buildings: Buildings;
    fleet: Fleet;
};
